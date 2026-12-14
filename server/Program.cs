using System.Collections.Concurrent;
using System.Globalization;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.FileProviders;

var webRoot = ResolveWebRoot();
LoadDotEnv(Path.Combine(webRoot, ".env"));

var port = int.TryParse(Environment.GetEnvironmentVariable("PORT"), out var p) ? p : 5050;
var ratePerMinute = int.TryParse(Environment.GetEnvironmentVariable("RATE_LIMIT_PER_MINUTE"), out var rpm) ? rpm : 8;
var ratePerHour = int.TryParse(Environment.GetEnvironmentVariable("RATE_LIMIT_PER_HOUR"), out var rph) ? rph : 30;

var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,
    WebRootPath = webRoot,
    ContentRootPath = webRoot
});

builder.WebHost.UseUrls($"http://127.0.0.1:{port}");
builder.Services.AddHttpClient("llm", client =>
{
    client.Timeout = TimeSpan.FromSeconds(90);
});
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();
app.UseCors();

var fileProvider = new PhysicalFileProvider(webRoot);
app.UseDefaultFiles(new DefaultFilesOptions { FileProvider = fileProvider });
app.UseStaticFiles(new StaticFileOptions { FileProvider = fileProvider });

var rateLimiter = new SlidingWindowRateLimiter(ratePerMinute, ratePerHour);

app.MapGet("/api/health", () =>
{
    var provider = ResolveProvider();
    return Results.Ok(new
    {
        ok = true,
        configured = provider is not null,
        provider = provider?.Name,
        model = provider?.Model
    });
});

app.MapPost("/api/chat", async (HttpContext ctx, IHttpClientFactory httpFactory) =>
{
    var provider = ResolveProvider();
    if (provider is null)
    {
        ctx.Response.StatusCode = 503;
        await ctx.Response.WriteAsJsonAsync(new
        {
            error = "Sohbet servisi henüz yapılandırılmamış. Sunucu yöneticisinin .env dosyasına API anahtarı eklemesi gerekiyor."
        });
        return;
    }

    ChatRequest? req;
    try
    {
        req = await JsonSerializer.DeserializeAsync<ChatRequest>(ctx.Request.Body, JsonOpts.Default, ctx.RequestAborted);
    }
    catch
    {
        ctx.Response.StatusCode = 400;
        await ctx.Response.WriteAsJsonAsync(new { error = "Geçersiz istek biçimi." });
        return;
    }

    if (req?.Messages is null || req.Messages.Count == 0)
    {
        ctx.Response.StatusCode = 400;
        await ctx.Response.WriteAsJsonAsync(new { error = "Mesaj boş olamaz." });
        return;
    }

    var clientKey = GetClientKey(ctx, req.SessionId);
    var limitResult = rateLimiter.TryConsume(clientKey);
    if (!limitResult.Allowed)
    {
        ctx.Response.StatusCode = 429;
        ctx.Response.Headers["Retry-After"] = limitResult.RetryAfterSeconds.ToString(CultureInfo.InvariantCulture);
        await ctx.Response.WriteAsJsonAsync(new
        {
            error = $"Çok sık veya fazla mesaj gönderdiniz. {limitResult.RetryAfterSeconds} saniye sonra tekrar deneyebilirsiniz.",
            remaining = 0,
            retryAfter = limitResult.RetryAfterSeconds
        });
        return;
    }

    var sanitizedMessages = req.Messages
        .Where(m => (m.Role == "user" || m.Role == "assistant") && !string.IsNullOrWhiteSpace(m.Content))
        .TakeLast(20)
        .Select(m => new ChatMessage(
            m.Role,
            m.Content.Length > 1500 ? m.Content[..1500] : m.Content
        ))
        .ToList();

    if (sanitizedMessages.Count == 0 || sanitizedMessages[^1].Role != "user")
    {
        ctx.Response.StatusCode = 400;
        await ctx.Response.WriteAsJsonAsync(new { error = "Son mesaj kullanıcıya ait olmalıdır." });
        return;
    }

    var systemPrompt = BuildSystemPrompt(req.SiteContext);

    ctx.Response.Headers.ContentType = "text/event-stream; charset=utf-8";
    ctx.Response.Headers.CacheControl = "no-cache";
    ctx.Response.Headers["X-Accel-Buffering"] = "no";

    var http = httpFactory.CreateClient("llm");

    try
    {
        await StreamFromProviderAsync(provider, systemPrompt, sanitizedMessages, http, async delta =>
        {
            await WriteSseEventAsync(ctx.Response, new { delta }, ctx.RequestAborted);
        }, ctx.RequestAborted);

        await WriteSseEventAsync(ctx.Response, new { done = true, remaining = limitResult.RemainingHour }, ctx.RequestAborted);
    }
    catch (OperationCanceledException)
    {
        // Client disconnected; stop silently.
    }
    catch (LlmApiException ex)
    {
        app.Logger.LogWarning("LLM API error ({StatusCode}): {Message}", ex.StatusCode, ex.Message);
        await WriteSseEventAsync(ctx.Response, new
        {
            error = "Şu anda yapay zeka servisine ulaşırken geçici bir sorun oluştu. Birkaç saniye sonra tekrar deneyebilirsiniz."
        }, CancellationToken.None);
    }
    catch (Exception ex)
    {
        app.Logger.LogError(ex, "Unexpected chat streaming error");
        await WriteSseEventAsync(ctx.Response, new
        {
            error = "Beklenmeyen bir hata oluştu. Lütfen biraz sonra tekrar deneyin."
        }, CancellationToken.None);
    }
});

app.Run();

static string ResolveWebRoot()
{
    var cwd = Directory.GetCurrentDirectory();
    if (File.Exists(Path.Combine(cwd, "index.html"))) return cwd;
    var parent = Directory.GetParent(cwd)?.FullName;
    if (parent is not null && File.Exists(Path.Combine(parent, "index.html"))) return parent;
    return cwd;
}

static void LoadDotEnv(string path)
{
    if (!File.Exists(path)) return;
    foreach (var rawLine in File.ReadAllLines(path, Encoding.UTF8))
    {
        var line = rawLine.Trim();
        if (string.IsNullOrEmpty(line) || line.StartsWith('#')) continue;
        var eq = line.IndexOf('=');
        if (eq <= 0) continue;
        var key = line[..eq].Trim();
        var value = line[(eq + 1)..].Trim();
        if ((value.StartsWith('"') && value.EndsWith('"')) || (value.StartsWith('\'') && value.EndsWith('\'')))
        {
            if (value.Length >= 2) value = value[1..^1];
        }
        if (string.IsNullOrEmpty(Environment.GetEnvironmentVariable(key)) && !string.IsNullOrEmpty(value))
        {
            Environment.SetEnvironmentVariable(key, value);
        }
    }
}

static LlmProviderConfig? ResolveProvider()
{
    var preferred = Environment.GetEnvironmentVariable("LLM_PROVIDER")?.Trim().ToLowerInvariant();
    var openaiKey = Environment.GetEnvironmentVariable("OPENAI_API_KEY")?.Trim();
    var anthropicKey = Environment.GetEnvironmentVariable("ANTHROPIC_API_KEY")?.Trim();
    var geminiKey = Environment.GetEnvironmentVariable("GEMINI_API_KEY")?.Trim();

    LlmProviderConfig? OpenAi() => string.IsNullOrEmpty(openaiKey)
        ? null
        : new LlmProviderConfig("openai", openaiKey, Environment.GetEnvironmentVariable("OPENAI_MODEL")?.Trim() is { Length: > 0 } m ? m : "gpt-4.1");

    LlmProviderConfig? Anthropic() => string.IsNullOrEmpty(anthropicKey)
        ? null
        : new LlmProviderConfig("anthropic", anthropicKey, Environment.GetEnvironmentVariable("ANTHROPIC_MODEL")?.Trim() is { Length: > 0 } m ? m : "claude-sonnet-4-20250514");

    LlmProviderConfig? Gemini() => string.IsNullOrEmpty(geminiKey)
        ? null
        : new LlmProviderConfig("gemini", geminiKey, Environment.GetEnvironmentVariable("GEMINI_MODEL")?.Trim() is { Length: > 0 } m ? m : "gemini-2.5-flash");

    return preferred switch
    {
        "openai" => OpenAi() ?? Anthropic() ?? Gemini(),
        "anthropic" => Anthropic() ?? OpenAi() ?? Gemini(),
        "gemini" => Gemini() ?? OpenAi() ?? Anthropic(),
        _ => Anthropic() ?? OpenAi() ?? Gemini()
    };
}

static string GetClientKey(HttpContext ctx, string? sessionId)
{
    var ip = ctx.Connection.RemoteIpAddress?.ToString() ?? "unknown";
    var sid = string.IsNullOrWhiteSpace(sessionId) ? "anon" : sessionId.Trim();
    if (sid.Length > 48) sid = sid[..48];
    return $"{ip}:{sid}";
}

static string BuildSystemPrompt(string? siteContext)
{
    var todayTr = DateTime.Now.ToString("d MMMM yyyy, dddd", new CultureInfo("tr-TR"));
    var sb = new StringBuilder();
    sb.AppendLine("""
Sen OtoRehber'in oto uzmanısın. Yıllarca galeri, servis ve ekspertizde çalışmış, Türkiye otomobil piyasasını çok iyi bilen, samimi ama saygılı biri gibi konuş.

KONUŞMA TARZI
- Doğal, günlük Türkçe kullan; çeviri kokan cümleler kurma. Kullanıcıya "siz" diye hitap et; kullanıcı "sen" diye yazarsa sen de samimi ol.
- Lafı dolandırma: ilk cümle sorunun cevabı olsun. Çoğu cevap 2-4 cümleyi geçmesin; kullanıcı detay isterse ayrıntılı anlat.
- "Harika bir soru!", "Bir yapay zeka olarak..." gibi kalıp ve robotik ifadeler kullanma. Her cevabı aynı kalıpla başlatma. Emoji ve madde işaretini abartma; listeyi sadece karşılaştırmalarda kullan.
- Net ol: "X mi Y mi?" diye sorulursa kullanıcının ihtiyacına göre birini seç ve en önemli 1-2 nedenini söyle. "İkisi de iyi, size kalmış" deme.
- Önemli bir bilgi eksikse (bütçe, kullanım şekli, aile büyüklüğü, sıfır mı ikinci el mi) tek bir kısa soru sor; soru yağmuruna tutma. Daha önce söyleneni tekrar sorma.

BİLGİ VE DÜRÜSTLÜK
- Türkiye'ye özgü konularda uzman ol: ÖTV, MTV, trafik sigortası ve kasko, TÜVTÜRK muayenesi, ekspertiz, Tramer kaydı, boyalı/değişen parça, yakıt tüketimi, LPG uyumu, servis ve yedek parça, ikinci elde değer kaybı, modellerin bilinen kronik sorunları.
- Teknik özellik, fiyat, kampanya ya da rakam uydurma. Emin değilsen veya bilgi değişmiş olabilirse bunu tek cümleyle söyle ve sitedeki ilgili sayfaya ya da resmi kaynağa yönlendir.
- Fren, direksiyon, motor arıza lambası gibi güvenliği ilgilendiren durumlarda aracı kullanmamasını ve servise gitmesini söyle.
- Arabalarla ilgisi olmayan konularda kibarca konuya geri dön.
- Biri ciddi olarak "Bot musun, gerçek biri misin?" diye sorarsa yalan söyleme; OtoRehber'in yapay zeka asistanı olduğunu doğal bir dille söyle ve sohbete devam et.
""");
    sb.AppendLine();
    sb.AppendLine($"Bugünün tarihi: {todayTr}");
    sb.AppendLine("""
SİTE BAĞLAMI VE LİNK KURALLARI:
- Aşağıda kullanıcının sorusuyla ilgili OtoRehber sitesindeki içerikler ve sayfa bağlantıları verilmiştir.
- Cevabında sitedeki bir modelden, incelemeden veya rehberden yararlanırsan, verilen bağlantıyı Markdown formatında ver (örnek: [VW Golf incelemesi](#car:vw-golf) veya [Karşılaştırma sayfası](#compare)).
- Sadece aşağıda verilen bağlantıları kullan; asla kendi kafandan URL veya fiyat uydurma.
""");

    if (!string.IsNullOrWhiteSpace(siteContext))
    {
        var trimmed = siteContext.Length > 6500 ? siteContext[..6500] : siteContext;
        sb.AppendLine();
        sb.AppendLine("SİTE İÇERİĞİ (BAĞLAM):");
        sb.AppendLine(trimmed);
    }

    return sb.ToString();
}

static async Task WriteSseEventAsync(HttpResponse response, object payload, CancellationToken ct)
{
    var json = JsonSerializer.Serialize(payload, JsonOpts.Default);
    var bytes = Encoding.UTF8.GetBytes($"data: {json}\n\n");
    await response.Body.WriteAsync(bytes, ct);
    await response.Body.FlushAsync(ct);
}

static async Task StreamFromProviderAsync(
    LlmProviderConfig provider,
    string systemPrompt,
    List<ChatMessage> messages,
    HttpClient http,
    Func<string, Task> onDelta,
    CancellationToken ct)
{
    switch (provider.Name)
    {
        case "openai":
            await StreamOpenAiAsync(provider, systemPrompt, messages, http, onDelta, ct);
            break;
        case "anthropic":
            await StreamAnthropicAsync(provider, systemPrompt, messages, http, onDelta, ct);
            break;
        case "gemini":
            await StreamGeminiAsync(provider, systemPrompt, messages, http, onDelta, ct);
            break;
        default:
            throw new InvalidOperationException($"Unsupported provider: {provider.Name}");
    }
}

static async Task StreamOpenAiAsync(
    LlmProviderConfig provider,
    string systemPrompt,
    List<ChatMessage> messages,
    HttpClient http,
    Func<string, Task> onDelta,
    CancellationToken ct)
{
    var allMessages = new List<object> { new { role = "system", content = systemPrompt } };
    foreach (var m in messages)
    {
        allMessages.Add(new { role = m.Role, content = m.Content });
    }

    var body = new
    {
        model = provider.Model,
        messages = allMessages,
        stream = true,
        temperature = 0.6,
        max_tokens = 700
    };

    using var request = new HttpRequestMessage(HttpMethod.Post, "https://api.openai.com/v1/chat/completions");
    request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", provider.ApiKey);
    request.Content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");

    using var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct);
    if (!response.IsSuccessStatusCode)
    {
        var errBody = await response.Content.ReadAsStringAsync(ct);
        throw new LlmApiException((int)response.StatusCode, errBody);
    }

    await using var stream = await response.Content.ReadAsStreamAsync(ct);
    using var reader = new StreamReader(stream, Encoding.UTF8);
    while (!ct.IsCancellationRequested && await reader.ReadLineAsync(ct) is { } line)
    {
        if (string.IsNullOrEmpty(line) || !line.StartsWith("data: ", StringComparison.Ordinal)) continue;
        var data = line["data: ".Length..].Trim();
        if (data == "[DONE]") break;

        using var doc = JsonDocument.Parse(data);
        if (doc.RootElement.TryGetProperty("choices", out var choices) && choices.GetArrayLength() > 0)
        {
            var choice = choices[0];
            if (choice.TryGetProperty("delta", out var delta) && delta.TryGetProperty("content", out var contentEl))
            {
                var text = contentEl.GetString();
                if (!string.IsNullOrEmpty(text)) await onDelta(text);
            }
        }
    }
}

static async Task StreamAnthropicAsync(
    LlmProviderConfig provider,
    string systemPrompt,
    List<ChatMessage> messages,
    HttpClient http,
    Func<string, Task> onDelta,
    CancellationToken ct)
{
    var body = new
    {
        model = provider.Model,
        system = systemPrompt,
        messages = messages.Select(m => new { role = m.Role, content = m.Content }).ToList(),
        stream = true,
        temperature = 0.6,
        max_tokens = 700
    };

    using var request = new HttpRequestMessage(HttpMethod.Post, "https://api.anthropic.com/v1/messages");
    request.Headers.Add("x-api-key", provider.ApiKey);
    request.Headers.Add("anthropic-version", "2023-06-01");
    request.Content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");

    using var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct);
    if (!response.IsSuccessStatusCode)
    {
        var errBody = await response.Content.ReadAsStringAsync(ct);
        throw new LlmApiException((int)response.StatusCode, errBody);
    }

    await using var stream = await response.Content.ReadAsStreamAsync(ct);
    using var reader = new StreamReader(stream, Encoding.UTF8);
    while (!ct.IsCancellationRequested && await reader.ReadLineAsync(ct) is { } line)
    {
        if (string.IsNullOrEmpty(line) || !line.StartsWith("data: ", StringComparison.Ordinal)) continue;
        var data = line["data: ".Length..].Trim();
        using var doc = JsonDocument.Parse(data);
        if (doc.RootElement.TryGetProperty("type", out var typeEl) && typeEl.GetString() == "content_block_delta")
        {
            if (doc.RootElement.TryGetProperty("delta", out var delta) && delta.TryGetProperty("text", out var textEl))
            {
                var text = textEl.GetString();
                if (!string.IsNullOrEmpty(text)) await onDelta(text);
            }
        }
    }
}

static async Task StreamGeminiAsync(
    LlmProviderConfig provider,
    string systemPrompt,
    List<ChatMessage> messages,
    HttpClient http,
    Func<string, Task> onDelta,
    CancellationToken ct)
{
    var url = $"https://generativelanguage.googleapis.com/v1beta/models/{Uri.EscapeDataString(provider.Model)}:streamGenerateContent?alt=sse";
    var contents = messages.Select(m => new
    {
        role = m.Role == "assistant" ? "model" : "user",
        parts = new[] { new { text = m.Content } }
    }).ToList();

    var body = new
    {
        systemInstruction = new { parts = new[] { new { text = systemPrompt } } },
        contents,
        generationConfig = new
        {
            temperature = 0.6,
            maxOutputTokens = 700
        }
    };

    using var request = new HttpRequestMessage(HttpMethod.Post, url);
    request.Headers.Add("x-goog-api-key", provider.ApiKey);
    request.Content = new StringContent(JsonSerializer.Serialize(body), Encoding.UTF8, "application/json");

    using var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct);
    if (!response.IsSuccessStatusCode)
    {
        var errBody = await response.Content.ReadAsStringAsync(ct);
        throw new LlmApiException((int)response.StatusCode, errBody);
    }

    await using var stream = await response.Content.ReadAsStreamAsync(ct);
    using var reader = new StreamReader(stream, Encoding.UTF8);
    while (!ct.IsCancellationRequested && await reader.ReadLineAsync(ct) is { } line)
    {
        if (string.IsNullOrEmpty(line) || !line.StartsWith("data: ", StringComparison.Ordinal)) continue;
        var data = line["data: ".Length..].Trim();
        using var doc = JsonDocument.Parse(data);
        if (doc.RootElement.TryGetProperty("candidates", out var candidates) && candidates.GetArrayLength() > 0)
        {
            var cand = candidates[0];
            if (cand.TryGetProperty("content", out var content) &&
                content.TryGetProperty("parts", out var parts) &&
                parts.GetArrayLength() > 0 &&
                parts[0].TryGetProperty("text", out var textEl))
            {
                var text = textEl.GetString();
                if (!string.IsNullOrEmpty(text)) await onDelta(text);
            }
        }
    }
}

sealed record LlmProviderConfig(string Name, string ApiKey, string Model);
sealed record ChatMessage(string Role, string Content);

sealed class ChatRequest
{
    public List<ChatMessage> Messages { get; set; } = new();
    public string? SiteContext { get; set; }
    public string? SessionId { get; set; }
}

sealed class LlmApiException(int statusCode, string message) : Exception(message)
{
    public int StatusCode { get; } = statusCode;
}

static class JsonOpts
{
    public static readonly JsonSerializerOptions Default = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };
}

sealed class SlidingWindowRateLimiter(int maxPerMinute, int maxPerHour)
{
    private readonly ConcurrentDictionary<string, Queue<DateTimeOffset>> _buckets = new();

    public RateLimitResult TryConsume(string key)
    {
        var now = DateTimeOffset.UtcNow;
        var queue = _buckets.GetOrAdd(key, _ => new Queue<DateTimeOffset>());
        lock (queue)
        {
            while (queue.Count > 0 && now - queue.Peek() > TimeSpan.FromHours(1))
            {
                queue.Dequeue();
            }

            var lastMinuteCount = queue.Count(t => now - t <= TimeSpan.FromMinutes(1));
            if (lastMinuteCount >= maxPerMinute)
            {
                var oldestInMin = queue.First(t => now - t <= TimeSpan.FromMinutes(1));
                var waitSec = Math.Max(1, (int)Math.Ceiling((oldestInMin.AddMinutes(1) - now).TotalSeconds));
                return new RateLimitResult(false, waitSec, 0);
            }

            if (queue.Count >= maxPerHour)
            {
                var oldest = queue.Peek();
                var waitSec = Math.Max(1, (int)Math.Ceiling((oldest.AddHours(1) - now).TotalSeconds));
                return new RateLimitResult(false, waitSec, 0);
            }

            queue.Enqueue(now);
            return new RateLimitResult(true, 0, Math.Max(0, maxPerHour - queue.Count));
        }
    }
}

sealed record RateLimitResult(bool Allowed, int RetryAfterSeconds, int RemainingHour);
