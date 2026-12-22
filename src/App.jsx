import { useState } from 'react';
import './App.css';

const products = [
  {id:1,name:'Personalisiertes Holzschild',category:'Lasergravur',image:'/images/holz.jpg'},
  {id:2,name:'Individuelles T-Shirt',category:'Textildruck',image:'/images/tshirt.jpg'},
  {id:3,name:'Dekorativer Schriftzug',category:'Plotterarbeiten',image:'/images/schriftzug.jpg'},
  {id:4,name:'Graviertes Geschenk',category:'Lasergravur',image:'/images/geschenk.jpg'},
  {id:5,name:'Personalisierter Hoodie',category:'Textildruck',image:'/images/hoodie.jpg'},
  {id:6,name:'Individueller Aufkleber',category:'Plotterarbeiten',image:'/images/sticker.jpg'},
];
const categories=['Alle','Lasergravur','Textildruck','Plotterarbeiten'];
const allowed=['image/jpeg','image/png','image/webp','application/pdf','image/svg+xml'];
const maxBytes=10*1024*1024;
function App(){
  const [activeCategory,setActiveCategory]=useState('Alle');
  const [selectedProduct,setSelectedProduct]=useState('');
  const [category,setCategory]=useState('Lasergravur');
  const [files,setFiles]=useState([]);
  const [error,setError]=useState('');
  const [status,setStatus]=useState('');
  const [sending,setSending]=useState(false);
  const filteredProducts=products.filter(p=>activeCategory==='Alle'||p.category===activeCategory);
  function chooseProduct(product){setSelectedProduct(product.name);setCategory(product.category);document.getElementById('bestellen')?.scrollIntoView({behavior:'smooth'});}
  function onFiles(e){const chosen=Array.from(e.target.files||[]);if(chosen.length>3||chosen.some(f=>!allowed.includes(f.type)||f.size>maxBytes)){setError('Bitte höchstens 3 Dateien (JPG, PNG, WEBP, SVG oder PDF) mit je maximal 10 MB auswählen.');setFiles([]);e.target.value='';return;}setFiles(chosen);setError('');}
  async function submit(e){e.preventDefault();setError('');setStatus('');const form=e.currentTarget;if(!form.reportValidity())return;
    // Kein Scheinversand: erst nach Einrichtung des Cloudflare-Endpunkts wird tatsächlich versendet.
    setSending(true);
    try{const data=new FormData(form);data.delete('dateien');files.forEach(file=>data.append('dateien',file));
      const response=await fetch('/api/bestellung',{method:'POST',body:data});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.error||'Der Versand ist noch nicht eingerichtet oder momentan nicht verfügbar.');
      setStatus('Deine Anfrage wurde übermittelt. Vielen Dank!');form.reset();setFiles([]);setSelectedProduct('');
    }catch(err){setError(err.message||'Die Anfrage konnte nicht gesendet werden.');}finally{setSending(false);}}
  return <div className="website">
    <header className="header"><a href="#start" className="logo">made by <span>bürki.</span></a><nav aria-label="Hauptnavigation"><a href="#leistungen">Leistungen</a><a href="#galerie">Galerie</a><a href="#ueber-mich">Über mich</a><a href="#bestellen" className="nav-contact">Anfragen</a></nav></header>
    <main>
      <section className="hero" id="start"><div className="hero-content"><span className="eyebrow">KREATIV. PERSÖNLICH. EINZIGARTIG.</span><h1>Kleine Details.<br/><em>Grosse Freude.</em></h1><p>Individuelle Lasergravuren, liebevolle Plotterarbeiten und personalisierte Textilien. Mit Kreativität gestaltet und für dich gemacht.</p><div className="hero-actions"><a href="#galerie" className="button primary">Arbeiten entdecken</a><a href="#bestellen" className="button secondary">Anfrage stellen</a></div></div><div className="hero-visual"><img src="/images/hero.jpg" alt="Kreativ gestaltete Produkte"/><div className="hero-badge">Mit Liebe<br/>gemacht ♡</div></div></section>
      <section className="services section" id="leistungen"><div className="section-heading"><span className="eyebrow">WAS ICH ANBIETE</span><h2>Ideen werden zu Unikaten.</h2><p>Ob persönliches Geschenk, individuelle Dekoration oder einzigartiges Kleidungsstück: Gemeinsam machen wir deine Idee besonders.</p></div><div className="service-grid">{[['✦','Lasergravuren','Persönliche Gravuren für Geschenke, Dekorationen und besondere Erinnerungsstücke.'],['✂','Plotterarbeiten','Individuelle Schriftzüge, Aufkleber und kreative Designs.'],['♡','Textildruck','Personalisierte T-Shirts, Hoodies und weitere Textilien.']].map(([icon,title,text])=><article className="service-card" key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="gallery section" id="galerie"><div className="section-heading"><span className="eyebrow">MEINE ARBEITEN</span><h2>Mit Liebe gemacht.</h2><p>Entdecke kreative Ideen und individuelle Produkte.</p></div><div className="gallery-filters" aria-label="Produktkategorien">{categories.map(c=><button key={c} type="button" className={activeCategory===c?'active':''} onClick={()=>setActiveCategory(c)} aria-pressed={activeCategory===c}>{c}</button>)}</div><div className="product-grid">{filteredProducts.map(product=><article className="product-card" key={product.id}><div className="product-image"><img src={product.image} alt={product.name} loading="lazy"/></div><div className="product-info"><span>{product.category}</span><h3>{product.name}</h3><button className="product-action" type="button" onClick={()=>chooseProduct(product)}>Produkt anfragen →</button></div></article>)}</div></section>
      <section className="about section" id="ueber-mich"><div className="about-image"><img src="/images/atelier.jpg" alt="Einblick in die kreative Werkstatt" loading="lazy"/></div><div className="about-content"><span className="eyebrow">DIE PERSON DAHINTER</span><h2>Hallo, ich bin <em>Karin.</em></h2><p>Schön, dass du hier bist! Ich bin Karin Bürki und gestalte individuelle Produkte mit viel Kreativität und Liebe zum Detail.</p><p>Ob persönliche Geschenkidee oder individuelles Design: Ich freue mich darauf, deine Wünsche kreativ umzusetzen.</p><a href="#bestellen" className="button primary">Kontaktiere mich</a></div></section>
      <section className="order section" id="bestellen"><div className="section-heading"><span className="eyebrow">DEINE IDEE ZÄHLT</span><h2>Deine persönliche Anfrage.</h2><p>Erzähl mir von deiner Idee und lade auf Wunsch eine Vorlage hoch. Die Anfrage ist unverbindlich.</p></div><form className="order-form" onSubmit={submit} encType="multipart/form-data"><div className="form-grid"><label>Vor- und Nachname *<input name="name" required maxLength="120" autoComplete="name" placeholder="Dein Name"/></label><label>E-Mail-Adresse *<input name="email" type="email" required maxLength="200" autoComplete="email" placeholder="name@beispiel.ch"/></label><label>Telefon (optional)<input name="telefon" type="tel" maxLength="40" autoComplete="tel" placeholder="+41 ..."/></label><label>Produktart *<select name="kategorie" value={category} onChange={e=>setCategory(e.target.value)} required>{[...categories.slice(1),'Sonstiges'].map(c=><option key={c}>{c}</option>)}</select></label><label>Gewünschtes Produkt<input name="produkt" value={selectedProduct} onChange={e=>setSelectedProduct(e.target.value)} maxLength="150" placeholder="z. B. graviertes Holzschild"/></label><label>Stückzahl *<input name="menge" type="number" min="1" max="10000" defaultValue="1" required/></label></div><label>Wünsche und Details *<textarea name="nachricht" required maxLength="3000" rows="5" placeholder="Material, Grösse, Farbe, gewünschter Text, Terminwunsch ..."/></label><label className="upload-label">Vorlagen hochladen (optional)<input name="dateien" type="file" multiple accept=".jpg,.jpeg,.png,.webp,.svg,.pdf" onChange={onFiles}/><small>Maximal 3 Dateien, je 10 MB. JPG, PNG, WEBP, SVG oder PDF.</small></label>{files.length>0&&<ul className="file-list">{files.map((f,i)=><li key={i}>{f.name} ({(f.size/1024/1024).toFixed(1)} MB)</li>)}</ul>}<label className="consent"><input name="einwilligung" type="checkbox" required value="ja"/><span>Ich bin damit einverstanden, dass meine Angaben und Dateien zur Bearbeitung dieser Anfrage verwendet werden. *</span></label><p className="form-note">Dies ist eine unverbindliche Anfrage, noch keine kostenpflichtige Bestellung.</p>{error&&<p className="form-message error" role="alert">{error}</p>}{status&&<p className="form-message success" role="status">{status}</p>}<button type="submit" className="button primary submit-button" disabled={sending}>{sending?'Wird gesendet ...':'Unverbindliche Anfrage senden'}</button></form></section>
      <section className="contact section" id="kontakt"><span className="eyebrow">NOCH FRAGEN?</span><h2>Lass uns etwas<br/><em>Besonderes gestalten.</em></h2><p>Du möchtest zuerst etwas besprechen? Schreib mir gerne eine E-Mail.</p><a href="mailto:kontakt@madebybuerki.ch" className="button contact-button">E-Mail schreiben</a></section>
    </main><footer className="footer"><div className="footer-brand">made by <span>bürki.</span></div><p>Mit Liebe gestaltet. Für dich gemacht.</p><small>© {new Date().getFullYear()} made by bürki</small></footer>
  </div>;
}
export default App;
