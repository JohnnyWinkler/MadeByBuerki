import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Personalisiertes Holzschild",
    category: "Lasergravur",
    image: "/images/holz.jpg",
  },
  {
    id: 2,
    name: "Individuelles T-Shirt",
    category: "Textildruck",
    image: "/images/tshirt.jpg",
  },
  {
    id: 3,
    name: "Dekorativer Schriftzug",
    category: "Plotterarbeiten",
    image: "/images/schriftzug.jpg",
  },
  {
    id: 4,
    name: "Graviertes Geschenk",
    category: "Lasergravur",
    image: "/images/geschenk.jpg",
  },
  {
    id: 5,
    name: "Personalisierter Hoodie",
    category: "Textildruck",
    image: "/images/hoodie.jpg",
  },
  {
    id: 6,
    name: "Individueller Aufkleber",
    category: "Plotterarbeiten",
    image: "/images/sticker.jpg",
  },
];

const categories = [
  "Alle",
  "Lasergravur",
  "Textildruck",
  "Plotterarbeiten",
];

function App() {
  const [activeCategory, setActiveCategory] = useState("Alle");

  const filteredProducts = products.filter(
    (product) =>
      activeCategory === "Alle" ||
      product.category === activeCategory
  );

  return (
    <div className="website">
      <header className="header">
        <a href="#start" className="logo">
          made by <span>bürki.</span>
        </a>

        <nav aria-label="Hauptnavigation">
          <a href="#leistungen">Leistungen</a>
          <a href="#galerie">Galerie</a>
          <a href="#ueber-mich">Über mich</a>
          <a href="#kontakt" className="nav-contact">
            Kontakt
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="start">
          <div className="hero-content">
            <span className="eyebrow">KREATIV. PERSÖNLICH. EINZIGARTIG.</span>

            <h1>
              Kleine Details.
              <br />
              <em>Grosse Freude.</em>
            </h1>

            <p>
              Individuelle Lasergravuren, liebevolle Plotterarbeiten
              und personalisierte Textilien.
              Mit Kreativität gestaltet und für dich gemacht.
            </p>

            <div className="hero-actions">
              <a href="#galerie" className="button primary">
                Arbeiten entdecken
              </a>
              <a href="#kontakt" className="button secondary">
                Anfrage stellen
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="/images/hero.jpg"
              alt="Kreativ gestaltete und personalisierte Produkte"
            />
            <div className="hero-badge">
              Mit Liebe
              <br />
              gemacht ♡
            </div>
          </div>
        </section>

        <section className="services section" id="leistungen">
          <div className="section-heading">
            <span className="eyebrow">WAS ICH ANBIETE</span>
            <h2>Ideen werden zu Unikaten.</h2>
            <p>
              Ob persönliches Geschenk, individuelle Dekoration
              oder einzigartiges Kleidungsstück:
              Gemeinsam machen wir deine Idee besonders.
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card">
              <div className="service-icon">✦</div>
              <h3>Lasergravuren</h3>
              <p>
                Persönliche Gravuren für Geschenke,
                Dekorationen und besondere Erinnerungsstücke.
              </p>
            </article>

            <article className="service-card">
              <div className="service-icon">✂</div>
              <h3>Plotterarbeiten</h3>
              <p>
                Individuelle Schriftzüge, Aufkleber und
                kreative Designs für verschiedenste Anlässe.
              </p>
            </article>

            <article className="service-card">
              <div className="service-icon">♡</div>
              <h3>Textildruck</h3>
              <p>
                Personalisierte T-Shirts, Hoodies und
                weitere Textilien mit deinem Wunschmotiv.
              </p>
            </article>
          </div>
        </section>

        <section className="gallery section" id="galerie">
          <div className="section-heading">
            <span className="eyebrow">MEINE ARBEITEN</span>
            <h2>Mit Liebe gemacht.</h2>
            <p>
              Entdecke kreative Ideen und individuelle Produkte.
            </p>
          </div>

          <div className="gallery-filters" aria-label="Produktkategorien">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="ueber-mich">
          <div className="about-image">
            <img
              src="/images/atelier.jpg"
              alt="Einblick in die kreative Werkstatt"
              loading="lazy"
            />
          </div>

          <div className="about-content">
            <span className="eyebrow">DIE PERSON DAHINTER</span>
            <h2>
              Hallo, ich bin <em>Karin.</em>
            </h2>

            <p>
              Schön, dass du hier bist!
              Ich bin Karin Bürki und gestalte individuelle
              Produkte mit viel Kreativität und Liebe zum Detail.
            </p>

            <p>
              Ob eine persönliche Geschenkidee oder ein
              individuelles Design: Ich freue mich darauf,
              deine Wünsche kreativ umzusetzen.
            </p>

            <a href="#kontakt" className="button primary">
              Kontaktiere mich
            </a>
          </div>
        </section>

        <section className="contact section" id="kontakt">
          <span className="eyebrow">DEINE IDEE IST GEFRAGT</span>

          <h2>
            Lass uns etwas
            <br />
            <em>Besonderes gestalten.</em>
          </h2>

          <p>
            Du hast eine Idee oder möchtest ein Produkt
            personalisieren lassen? Ich freue mich auf deine Anfrage.
          </p>

          <a
            href="mailto:kontakt@madebybuerki.ch"
            className="button contact-button"
          >
            E-Mail schreiben
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          made by <span>bürki.</span>
        </div>

        <p>Mit Liebe gestaltet. Für dich gemacht.</p>

        <small>
          © {new Date().getFullYear()} made by bürki
        </small>
      </footer>
    </div>
  );
}

export default App;