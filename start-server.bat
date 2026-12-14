@echo off
cd /d "%~dp0"
echo OtoRehber sunucusu baslatiliyor (http://localhost:5050)...
dotnet run --project server
pause
