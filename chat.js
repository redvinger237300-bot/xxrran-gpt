export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method tidak diizinkan.' });
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(500).json({ error: 'OPENAI_API_KEY belum dipasang di Environment Variables.' });
  try {
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const safeMessages = messages.slice(-20).filter(m => ['user', 'assistant'].includes(m.role) && typeof m.content === 'string').map(m => ({ role: m.role, content: m.content.slice(0, 12000) }));
    if (!safeMessages.length) return res.status(400).json({ error: 'Pesan masih kosong.' });
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-6', instructions: 'Kamu adalah Xrann GPT, asisten AI yang ramah, jelas, dan membantu. Jawab dalam bahasa yang digunakan pengguna.', input: safeMessages.map(m => ({ role: m.role, content: [{ type: 'input_text', text: m.content }] })) })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || 'OpenAI API mengalami kesalahan.' });
    const reply = data.output?.flatMap(item => item.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('\n') || 'Maaf, belum ada jawaban.';
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: 'Server error: ' + error.message });
  }
}
