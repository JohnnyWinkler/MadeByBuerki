const MAX_FILE = 10 * 1024 * 1024;
const MAX_TOTAL = 30 * 1024 * 1024;
const TYPES = new Map([
  ['image/jpeg', '.jpg'], ['image/png', '.png'],
  ['image/webp', '.webp'], ['image/svg+xml', '.svg'],
  ['application/pdf', '.pdf']
]);
const CATEGORIES = new Set(['Lasergravur', 'Textildruck', 'Plotterarbeiten', 'Sonstiges']);
const json = (value, status = 200) => Response.json(value, {status, headers: {'Cache-Control': 'no-store'}});
const field = (data, key, max) => String(data.get(key) || '').trim().slice(0, max + 1);

export async function onRequestPost({request, env}) {
  if (!env.BESTELLUNGEN) return json({error:'Der Bestellspeicher ist noch nicht konfiguriert.'}, 503);
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.startsWith('multipart/form-data')) return json({error:'Ungültiges Formularformat.'}, 415);
  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_TOTAL + 1024 * 1024) return json({error:'Die Dateien sind zu gross.'}, 413);
  let data;
  try { data = await request.formData(); }
  catch { return json({error:'Das Formular konnte nicht gelesen werden.'}, 400); }
  // Honeypot: optionales, unsichtbares Feld im Frontend.
  if (field(data, 'website', 200)) return json({ok:true});
  const name = field(data, 'name', 120);
  const email = field(data, 'email', 200);
  const telefon = field(data, 'telefon', 40);
  const kategorie = field(data, 'kategorie', 50);
  const produkt = field(data, 'produkt', 150);
  const nachricht = field(data, 'nachricht', 3000);
  const menge = Number(field(data, 'menge', 8));
  if (!name || name.length > 120 || !email || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      telefon.length > 40 || !CATEGORIES.has(kategorie) || produkt.length > 150 ||
      !nachricht || nachricht.length > 3000 || !Number.isInteger(menge) || menge < 1 || menge > 10000 ||
      field(data, 'einwilligung', 10) !== 'ja') {
    return json({error:'Bitte überprüfe die Pflichtfelder und deine Angaben.'}, 400);
  }
  const files = data.getAll('dateien').filter(f => typeof f !== 'string' && f.size > 0);
  if (files.length > 3 || files.some(f => f.size > MAX_FILE || !TYPES.has(f.type)) ||
      files.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL) {
    return json({error:'Maximal 3 Dateien mit je 10 MB (JPG, PNG, WEBP, SVG oder PDF) erlaubt.'}, 400);
  }
  const id = crypto.randomUUID();
  const prefix = `anfragen/${new Date().toISOString().slice(0,10)}/${id}`;
  const attachments = [];
  try {
    for (let i=0; i<files.length; i++) {
      const f=files[i];
      const key=`${prefix}/datei-${i+1}${TYPES.get(f.type)}`;
      await env.BESTELLUNGEN.put(key, f.stream(), {httpMetadata:{contentType:f.type}});
      attachments.push({key, originalName:f.name.slice(0,200), type:f.type, size:f.size});
    }
    const record = {id, createdAt:new Date().toISOString(), name, email, telefon, kategorie, produkt, menge, nachricht, attachments};
    await env.BESTELLUNGEN.put(`${prefix}/anfrage.json`, JSON.stringify(record), {httpMetadata:{contentType:'application/json'}});
    // E-Mail ist optional. Die erfolgreiche Speicherung ist unabhängig vom Maildienst.
    let notification = 'nicht konfiguriert';
    if (env.RESEND_API_KEY && env.NOTIFY_TO && env.NOTIFY_FROM) {
      try {
        const text = [
          `Neue Anfrage ${id}`, `Name: ${name}`, `E-Mail: ${email}`, `Telefon: ${telefon}`,
          `Kategorie: ${kategorie}`, `Produkt: ${produkt}`, `Menge: ${menge}`,
          `Wünsche: ${nachricht}`, '',
          `Dateien im privaten R2-Bucket (Binding BESTELLUNGEN):`,
          ...attachments.map(a=>`${a.originalName}: ${a.key}`),
          `Datensatz: ${prefix}/anfrage.json`
        ].join('\n');
        const mail = await fetch('https://api.resend.com/emails', {
          method:'POST', headers:{'Authorization':`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},'User-Agent': 'madebybuerki/1.0',
          body:JSON.stringify({from:env.NOTIFY_FROM,to:[env.NOTIFY_TO],subject:`Neue made by bürki Anfrage ${id.slice(0,8)}`,text,reply_to:email})
        });
        notification = mail.ok ? 'gesendet' : 'fehlgeschlagen';
      } catch { notification='fehlgeschlagen'; }
    }
    return json({ok:true, id, notification}, 201);
  } catch (error) {
    console.error('Speicherfehler bei Anfrage', id, error);
    return json({error:'Die Anfrage konnte nicht gespeichert werden. Bitte später erneut versuchen.'}, 500);
  }
}

export function onRequestGet() { return json({error:'Methode nicht erlaubt.'}, 405); }
