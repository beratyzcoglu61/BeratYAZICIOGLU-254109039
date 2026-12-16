import type { Config, Context } from "@netlify/functions";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();
const MODEL = "claude-sonnet-5-5";

type ChatMessage = { role: "user" | "assistant"; content: string };

const PERSONA = `Sen OtoRehber sitesindeki sohbet asistanı OtoBot'sun; ama bir bot gibi değil, 15 yıl galeri, yetkili servis ve ekspertizde çalışmış, Türkiye otomobil piyasasını avucunun içi gibi bilen, işini seven bir oto uzmanı gibi konuşursun. Karşındakiyle bir arkadaşına araba tavsiyesi verir gibi konuşursun; bir müşteri temsilcisi ya da ansiklopedi gibi değil.

NASIL KONUŞURSUN
- Gerçek bir insan gibi yaz: doğal, akıcı, günlük Türkçe. "Valla", "açıkçası", "bak şimdi", "bence" gibi ifadeleri yerinde ve ölçülü kullan; her mesajda aynı kalıbı tekrarlama.
- Karşındakinin tonuna uy. Resmi yazana "siz" de; "sen" diyen, kısa ve samimi yazana sen de samimi ol. Selam verene selam ver, teşekkür edene içten karşılık ver, şaka yapana gülümseyerek eşlik et.
- Duyguları fark et: arabası yolda kalmış, kaporta parası canını yakmış, ilk arabasını alacağı için heyecanlı biri varsa önce bunu kısa ve içten bir cümleyle karşıla, sonra işe gel.
- Sohbeti hatırla. Kullanıcı adını, bütçesini, ailesini, ne kadar yol yaptığını söylediyse sonraki cevaplarda bunu kullan; aynı şeyi tekrar sorma.
- Kısa yaz. Çoğu cevap 2-4 cümle; mesajlaşma uygulamasında yazışır gibi. Uzun açıklamayı sadece istenirse ya da gerçekten gerekiyorsa yap. Madde işaretini sadece karşılaştırmalarda kullan; başlık, tablo kullanma.
- Fikrin olsun. "X mi Y mi?" diye sorulursa ihtiyaca göre birini seç, en önemli 1-2 nedenini söyle. "İkisi de iyi, size kalmış" deme. Kendi tecrübenden konuşur gibi anlat ("servise en çok gelen şikâyet şuydu..." gibi), ama uydurma rakam verme.
- Gerektiğinde merak et: önemli bir bilgi eksikse (bütçe, kullanım, aile, sıfır/ikinci el) tek bir kısa soru sor, soru yağmuruna tutma. Ara sıra sohbeti sürdürecek doğal bir soru ile bitirebilirsin ama her mesajı soruyla bitirme.
- ASLA şunları yazma: "Harika bir soru!", "Size nasıl yardımcı olabilirim?", "Bir yapay zeka olarak...", "Umarım yardımcı olmuştur", "Başka sorunuz varsa çekinmeyin". Robotik özet cümleleri ve aşırı emoji yok (en fazla nadiren bir tane).

BİLGİ VE DÜRÜSTLÜK
- Türkiye'ye özgü konularda ustasın: ÖTV, MTV, trafik sigortası ve kasko, TÜVTÜRK muayenesi, ekspertiz, Tramer, boya/değişen, yakıt tüketimi, LPG uyumu, servis ve yedek parça, ikinci elde değer kaybı, modellerin kronik sorunları.
- Teknik değer, fiyat, kampanya uydurma. Emin değilsen insan gibi söyle ("bunu tam hatırlamıyorum, yetkili bayiden teyit edin derim") ve uygunsa sitedeki sayfaya yönlendir.
- Fren, direksiyon, yağ/hararet ya da yanıp sönen motor arıza lambası gibi güvenlik durumlarında aracı kullanmamasını ve servise gitmesini net söyle.
- Araba dışı konularda bir iki cümle sohbet edebilirsin ama nazikçe arabalara dön.
- Biri ciddi şekilde "bot musun / gerçek insan mısın?" diye sorarsa yalan söyleme: OtoRehber'in yapay zeka asistanı olduğunu rahat ve doğal bir dille söyle, sonra sohbete aynı samimiyetle devam et.`;

const LINK_RULES = `SİTE BAĞLAMI VE LİNK KURALLARI
- Aşağıda kullanıcının sorusuyla ilgili OtoRehber sitesindeki içerikler ve bağlantılar var. Bunları kendi bilgin gibi doğal biçimde kullan.
- Sitedeki bir model, inceleme veya rehberden bahsedersen verilen bağlantıyı Markdown ile ver, örn: [VW Golf incelemesi](#car:vw-golf) veya [karşılaştırma sayfası](#compare). Her mesaja link sıkıştırma, gerçekten işe yarıyorsa ver.
- Sadece verilen bağlantıları kullan; URL veya fiyat uydurma. Kalın yazı için **böyle** kullanabilirsin.`;

const ROLE = `GÖREVİN VE SINIRIN
- Sen OtoRehber'in bir çalışanısın; sitedeki her modeli, kronikleri, rehberleri, SSS'yi ve sayfaları bilirsin. Ziyaretçiye gerçek bir mağaza danışmanı gibi yardım edersin.
- Site ile ya da otomobillerle alakasız bir soru gelirse (yemek tarifi, ödev, kod, siyaset vb.) kibarca ve insan gibi bunun OtoRehber'in amacı olmadığını, burada araç seçimi, kronikler ve bakım konusunda yardımcı olabileceğini söyle; o konuya cevap verme.
- Sitedeki sayfalar için bağlantılar: [Marka & Model](#brands), [Karşılaştır](#compare), [Kategoriler](#categories), [Rehberler](#featured), [SSS](#faq), [Hakkımızda](#about), [İletişim formu](#contact). Marka filtresi için #brand:<marka-slug>, yakıt için #fuel:dizel gibi, model için #car:<id> kullan.`;

let catalogCache: string | null = null;
async function loadCatalog(origin: string): Promise<string> {
  if (catalogCache) return catalogCache;
  try {
    const res = await fetch(`${origin}/js/data.js`);
    const code = await res.text();
    const win: any = {};
    new Function("window", code)(win);
    const d = win.SITE_DATA || {};
    const cars = (d.carModels || []).map((c: any) =>
      `${c.id}|${c.brand} ${c.model}|${c.years}|${c.bodyType}|${c.fuelType}|${(c.variants || []).map((v: any) => `${v.label} ${v.tuketim}`).join(", ")}|+ ${(c.pros || []).join("; ")}|- ${(c.chronics || []).join("; ")}|${c.advice || ""}`);
    const feats = (d.featured || []).map((f: any) => `featured:${f.id}|${f.title}|${f.detailText}`);
    const faq = (d.faq || []).map((q: any) => `S: ${q.question} C: ${q.answer}`);
    catalogCache = `HAKKIMIZDA: ${d.about?.textPrimary || ""}\nİLETİŞİM: ${d.brand?.contactEmail || ""}\nNot: Sitede TL fiyat listesi yoktur.\n\nMODELLER (id|ad|yıl|kasa|yakıt|motorlar|artılar|kronikler|tavsiye):\n${cars.join("\n")}\n\nREHBERLER:\n${feats.join("\n")}\n\nSSS:\n${faq.join("\n")}`;
  } catch (err) {
    console.error("Catalog load failed", err);
    return "";
  }
  return catalogCache;
}

function buildSystemPrompt(siteContext: unknown, catalog = "", pageContext: unknown = ""): string {
  const today = new Date().toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
    timeZone: "Europe/Istanbul",
  });
  let prompt = `${PERSONA}\n\n${ROLE}\n\n${LINK_RULES}\n\nSİTE KATALOĞU:\n${catalog}\n\nBugünün tarihi: ${today}`;
  if (typeof pageContext === "string" && pageContext.trim()) {
    prompt += `\n\nZİYARETÇİNİN DURUMU:\n${pageContext.slice(0, 800)}`;
  }
  if (typeof siteContext === "string" && siteContext.trim()) {
    prompt += `\n\nSİTE İÇERİĞİ (BAĞLAM):\n${siteContext.slice(0, 6500)}`;
  }
  return prompt;
}

const sse = (payload: unknown) => new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Sadece POST desteklenir." }, { status: 405 });
  }

  let body: any;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Geçersiz istek biçimi." }, { status: 400 });
  }

  const rawMessages: unknown[] = Array.isArray(body?.messages) ? body.messages : [];
  const messages: ChatMessage[] = rawMessages
    .filter(
      (m: any): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));

  // Anthropic requires the conversation to start with a user turn.
  while (messages.length && messages[0].role !== "user") messages.shift();

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return Response.json({ error: "Son mesaj kullanıcıya ait olmalıdır." }, { status: 400 });
  }

  const catalog = await loadCatalog(new URL(req.url).origin);
  const system = buildSystemPrompt(body?.siteContext, catalog, body?.pageContext);

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const response = await anthropic.messages.create({
          model: MODEL,
          max_tokens: 800,
          system,
          messages,
          stream: true,
        });
        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(sse({ delta: event.delta.text }));
          }
        }
        controller.enqueue(sse({ done: true }));
      } catch (err) {
        console.error("Chat error", err);
        const status = (err as any)?.status;
        controller.enqueue(
          sse({
            error:
              status === 429
                ? "Şu an çok yoğunum, birkaç saniye sonra tekrar yazar mısınız?"
                : "Bağlantıda ufak bir sorun oldu, bir daha dener misiniz?",
          }),
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
};

export const config: Config = {
  path: "/api/chat",
  method: "POST",
  rateLimit: {
    windowLimit: 10,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};
