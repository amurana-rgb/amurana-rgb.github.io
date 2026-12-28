// Modulo di contatto del sito (Cloudflare Worker): spedisce il messaggio alla casella dell'autore e non conserva niente.
// L'indirizzo NON sta qui, perché questa cartella è pubblica: è il segreto DESTINATARIO.
// La cartella usa il profilo "personale" di wrangler (npx wrangler@4 auth activate personale server-contatti).
//   npx wrangler@4 --cwd server-contatti secret put DESTINATARIO   (l'indirizzo va prima verificato su Cloudflare, Email Routing)
//   npx wrangler@4 --cwd server-contatti deploy
const SITO = 'https://amurana-rgb.github.io'
const intestazioni = { 'access-control-allow-origin': SITO, 'access-control-allow-headers': 'content-type', 'cache-control': 'no-store' }
const esito = (codice) => new Response(null, { status: codice, headers: intestazioni })

export default {
  async fetch(richiesta, env) {
    if (richiesta.method === 'OPTIONS') return esito(204)
    if (richiesta.method !== 'POST') return esito(405)
    if (richiesta.headers.get('origin') !== SITO) return esito(403)
    if (!(await env.LIMITE.limit({ key: richiesta.headers.get('cf-connecting-ip') ?? '' })).success) return esito(429)
    if (Number(richiesta.headers.get('content-length') ?? 0) > 30_000) return esito(413)
    const dati = await richiesta.json().catch(() => null)
    const campo = (nome) => (typeof dati?.[nome] === 'string' ? dati[nome].trim() : '')
    // shortcut: contro i bot solo campo trappola e limite per IP; se arriva spam, aggiungere Cloudflare Turnstile
    if (campo('sito')) return esito(204)
    const nome = campo('nome'), email = campo('email'), messaggio = campo('messaggio')
    if (!nome || nome.length > 100 || !messaggio || messaggio.length > 5000) return esito(400)
    if (email.length > 200 || !/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:]+$/.test(email)) return esito(400)
    try {
      await env.POSTA.send({
        to: env.DESTINATARIO,
        from: { email: 'contatti@imasoftware.workers.dev', name: 'Modulo del sito IMASoft' },
        replyTo: email,
        subject: 'Nuovo messaggio dal sito IMASoft',
        text: `Nome: ${nome}\nEmail (dichiarata, non verificata): ${email}\n\n${messaggio}\n\n--\nAttenzione: se rispondi, chi ha scritto vedrà il tuo indirizzo.`
      })
    } catch {
      return esito(502) // mai il testo dell'errore: potrebbe contenere l'indirizzo
    }
    return esito(204)
  }
}
