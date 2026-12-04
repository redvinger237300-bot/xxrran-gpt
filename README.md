# Xrann GPT

Website chat AI berbasis OpenAI Responses API. API key disimpan di server, bukan di browser.

## Deploy ke Vercel
1. Upload folder project ini ke repository GitHub.
2. Import repository di https://vercel.com/ lalu deploy.
3. Buka Project Settings > Environment Variables.
4. Tambahkan `OPENAI_API_KEY` dengan API key OpenAI milikmu.
5. Tambahkan `OPENAI_MODEL` dengan nama model API yang tersedia di akunmu (default project: `gpt-6`).
6. Redeploy project.

## Jalankan lokal
Butuh Node.js dan akun Vercel CLI.
```bash
npm install
npx vercel dev
```
Set environment variables `OPENAI_API_KEY` dan opsional `OPENAI_MODEL` sebelum menjalankan.

Catatan: penggunaan API ditagihkan terpisah sesuai harga dan limit akun OpenAI. Jangan pernah menaruh API key di `index.html` atau membagikannya ke publik.
