// node server-contatti/prova.mjs
import assert from 'node:assert/strict'
import worker from './worker.js'
const buono = { nome: 'Anna', email: 'anna@example.com', messaggio: 'Ciao\ncome va?' }
const chiama = async (dati, { origin = 'https://amurana-rgb.github.io', libero = true, rotto = false, metodo = 'POST' } = {}) => {
  const spedite = []
  const env = { DESTINATARIO: 'segreto@example.org', LIMITE: { limit: async () => ({ success: libero }) },
    POSTA: { send: async (m) => { if (rotto) throw Error('segreto@example.org non verificato'); spedite.push(m) } } }
  const r = await worker.fetch(new Request('https://x.test/', { method: metodo, headers: { origin }, body: metodo === 'POST' ? (typeof dati === 'string' ? dati : JSON.stringify(dati)) : undefined }), env)
  assert.equal(await r.text(), '') // nessuna risposta può contenere l'indirizzo
  return [r.status, spedite]
}
let [s, m] = await chiama(buono)
assert.equal(s, 204); assert.equal(m.length, 1); assert.equal(m[0].to, 'segreto@example.org'); assert.equal(m[0].replyTo, buono.email); assert.match(m[0].text, /come va\?/)
for (const [dati, opz, atteso] of [
  [{ ...buono, sito: 'http://spam' }, {}, 204], [buono, { origin: 'https://altro.test' }, 403], [buono, { libero: false }, 429], [buono, { rotto: true }, 502], [buono, { metodo: 'GET' }, 405],
  ['non json', {}, 400], [null, {}, 400], [{ ...buono, nome: '' }, {}, 400], [{ ...buono, messaggio: 'x'.repeat(5001) }, {}, 400], [{ ...buono, messaggio: 5 }, {}, 400],
  [{ ...buono, email: 'a@b' }, {}, 400], [{ ...buono, email: 'a@b.it\nBcc: c@d.it' }, {}, 400], [{ ...buono, email: 'a@b.it,c@d.it' }, {}, 400]
]) { [s, m] = await chiama(dati, opz); assert.equal(s, atteso, JSON.stringify([dati, opz]).slice(0, 90)); assert.equal(m.length, 0) }
console.log('ok')
