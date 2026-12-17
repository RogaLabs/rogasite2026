const assuntos = new Set(['Projeto de escopo fechado', 'Times dedicados', 'IA', 'Consultoria', 'Outro'])
const destino = 'contato@rogalabs.com'

module.exports = async function contato(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const fail = code => res.status(code).json({ ok: false })
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return fail(405)
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415)
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403)
  if (Number(req.headers['content-length']) > 32768) return fail(413)

  const data = req.body
  const field = key => typeof data?.[key] === 'string' ? data[key].trim() : ''
  const nome = field('nome'), email = field('email'), empresa = field('empresa')
  const mensagem = field('mensagem'), assunto = field('assunto')
  if (field('website') || !assuntos.has(assunto) || !nome || nome.length > 120 ||
      !mensagem || mensagem.length > 5000 || empresa.length > 160 ||
      /[\r\n\0]/.test(nome + empresa + email) || email.length > 254 ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return fail(400)

  const key = process.env.RESEND_API_KEY
  if (!key) return fail(503)
  const text = ['Nome: ' + nome, 'E-mail: ' + email, empresa && 'Empresa: ' + empresa,
    'Assunto: ' + assunto].filter(Boolean).join('\n') + '\n\n' + mensagem
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Roga Labs <site@rogalabs.com>',
        to: [destino], reply_to: email, subject: '[Site] ' + assunto + ' · ' + nome, text
      })
    })
    if (!response.ok || !(await response.json()).id) return fail(502)
    return res.status(200).json({ ok: true })
  } catch {
    return fail(502)
  }
}
