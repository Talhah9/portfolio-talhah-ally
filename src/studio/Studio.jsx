import { useEffect, useRef, useState } from 'react'
import { contact, courts, deroule, etapes, films, liens, offres, questions } from './contenu.js'

const euros = (n) => `${String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0')}\u00a0€`
const temps = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const mail = (sujet, corps = '') =>
  `mailto:${contact.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps || 'Bonjour Talhah,\n\nMon entreprise :\nCe que je veux montrer :\nPour quand :\n\nMerci !')}`
const ext = { target: '_blank', rel: 'noreferrer' }

// Le titre s'allume mot par mot, comme les sous-titres des vidéos.
const MOTS = ['Une', 'minute', 'pour', 'donner', 'envie.']

function Table() {
  const [t, setT] = useState(0)
  const main = useRef(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id, avant = performance.now(), val = 0
    const boucle = (n) => {
      if (!main.current && !document.hidden) {
        val = (val + (n - avant) / 1000 * 4) % 60
        setT(val)
      }
      avant = n
      id = requestAnimationFrame(boucle)
    }
    id = requestAnimationFrame(boucle)
    return () => cancelAnimationFrame(id)
  }, [])
  const actif = deroule.findIndex((c) => t >= c.de && t < c.a)
  const c = deroule[actif === -1 ? 0 : actif]
  return (
    <div className="table">
      <div className="table__haut">
        <div className="ecran">
          {deroule.map((x) => <img key={x.nom} src={`/studio/${x.img}.webp`} alt="" className={x === c ? 'est-la' : ''} />)}
        </div>
        <p className="table__texte"><b>{c.nom}</b>{c.texte}</p>
      </div>
      <div className="piste">
        {deroule.map((x, i) => (
          <button type="button" key={x.nom} className={`plan ${x === c ? 'est-la' : ''}`} style={{ flexGrow: x.a - x.de }}
            onClick={() => { main.current = true; setT(x.de + .01) }} aria-pressed={i === actif}>
            <span>{x.nom}</span>
          </button>
        ))}
        <i className="tete" style={{ left: `${t / 60 * 100}%` }} aria-hidden="true" />
      </div>
      <div className="regle" aria-hidden="true">{[0, 15, 30, 45, 60].map((s) => <span key={s}>{temps(s)}</span>)}</div>
    </div>
  )
}

function Carte({ v, haute }) {
  const dedans = (
    <>
      <img src={`/studio/${v.img}.webp`} alt="" loading="lazy" width={haute ? 640 : 900} height={haute ? 1138 : 506} />
      <span className="carte__nom">{v.titre}</span>
      <span className="carte__info">{v.genre}{v.vues ? `, ${v.vues} vues` : ''}</span>
    </>
  )
  const cls = `carte ${haute ? 'carte--haute' : ''}`
  return v.href ? <a className={cls} href={v.href} {...ext}>{dedans}</a> : <div className={cls}>{dedans}</div>
}

function Abonnement() {
  const [engage, setEngage] = useState(true)
  return (
    <div className="abo">
      <div>
        <h3>L’abonnement</h3>
        <p>Une vidéo par mois autour de vos produits ou de votre plateforme, jusqu’à une minute. Vous restez visible sans y penser.</p>
        <ul>
          <li>Un sujet choisi ensemble chaque mois</li>
          <li>Montage, textes animés, musique et voix off</li>
          <li>Format vertical, prêt à publier</li>
        </ul>
      </div>
      <div className="abo__prix">
        <div className="choix" role="radiogroup" aria-label="Type d’abonnement">
          <button type="button" role="radio" aria-checked={engage} onClick={() => setEngage(true)}>Engagement 6 mois</button>
          <button type="button" role="radio" aria-checked={!engage} onClick={() => setEngage(false)}>Sans engagement</button>
        </div>
        <p className="prix" aria-live="polite">{engage ? '149 €' : '199 €'}<small>par mois, TTC</small></p>
        <a className="bouton" href={mail(`Abonnement vidéo, ${engage ? '149 € avec engagement' : '199 € sans engagement'}`)}>Demander l’abonnement</a>
      </div>
    </div>
  )
}

export default function Studio() {
  return (
    <>
      <a className="saut" href="#realisations">Aller aux réalisations</a>
      <header className="barre">
        <div className="boite">
          <a className="nom" href="#haut">Talhah Ally<span>studio vidéo</span></a>
          <nav aria-label="Navigation principale">
            <a href="#realisations">Réalisations</a>
            <a href="#prix">Prix</a>
            <a href="/applis">Applis et sites</a>
          </nav>
          <a className="bouton bouton--petit" href="#contact">Me contacter</a>
        </div>
      </header>

      <main id="haut">
        <section className="boite tete-page">
          <div>
            <h1 aria-label={MOTS.join(' ')}>{MOTS.map((m, i) => <span key={m} aria-hidden="true" style={{ '--i': i }}>{m} </span>)}</h1>
            <p className="chapo">J’écris, je monte et je sonorise des vidéos courtes pour les marques, les commerces et les lieux. Sans tournage, à prix fixe, avec une seule personne du début à la fin.</p>
            <p className="actions">
              <a className="bouton" href="#prix">Voir les prix</a>
              <a className="lien" href="#realisations">Voir mes vidéos</a>
            </p>
          </div>
          <Table />
        </section>

        <section id="realisations" className="boite bloc">
          <h2>Mes vidéos</h2>
          <p className="intro">Je les fais chaque jour pour Nout Péi, le média que j’ai créé sur La Réunion. Plus de 10 millions de vues en un mois, et près de 55 000 abonnés.</p>
          <div className="courts">{courts.map((v) => <Carte key={v.img} v={v} haute />)}</div>
          <div className="films">{films.map((v) => <Carte key={v.img} v={v} />)}</div>
          <p className="note">Vues de chaque vidéo relevées sur YouTube le 14 décembre 2026. Les 10 millions de vues : Facebook, Instagram et TikTok, du 8 novembre au 7 décembre 2026.</p>
        </section>

        <section id="prix" className="clair">
          <div className="boite bloc">
            <h2>Les prix</h2>
            <p className="intro">Le prix affiché est le prix payé, TTC. Je vous le confirme par écrit avant de commencer.</p>
            <div className="offres">
              {offres.map((o) => (
                <article key={o.id} className={o.phare ? 'offre offre--phare' : 'offre'}>
                  <h3>{o.nom}</h3>
                  <p className="prix">{euros(o.prix)}</p>
                  <p className="duree">{o.duree}</p>
                  <p>{o.pour}</p>
                  <ul>{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <a className="bouton" href={mail(`${o.nom}, ${euros(o.prix)}`)}>Choisir cette offre</a>
                </article>
              ))}
            </div>
            <Abonnement />
          </div>
        </section>

        <section className="boite bloc">
          <h2>Comment ça se passe</h2>
          <ol className="etapes">{etapes.map(([n, t]) => <li key={n}><h3>{n}</h3><p>{t}</p></li>)}</ol>
        </section>

        <section className="boite bloc moi">
          <img src="/uploads/portrait.webp" alt="Portrait de Talhah Ally" loading="lazy" />
          <div>
            <h2>Qui je suis</h2>
            <p>Je suis Talhah, Réunionnais. J’ai créé Nout Péi, une appli et un média qui racontent mon île. Pour la faire connaître, j’ai appris à fabriquer des vidéos courtes qui expliquent vite et bien. Je fais maintenant la même chose pour vous.</p>
            <div className="liens">
              <div><h3>Mes vidéos</h3><a href={liens.youtube} {...ext}>YouTube</a><a href={liens.instagram} {...ext}>Instagram</a><a href={liens.tiktok} {...ext}>TikTok</a><a href={liens.facebook} {...ext}>Facebook</a></div>
              <div><h3>Nout Péi</h3><a href={liens.site} {...ext}>Le site</a><a href={liens.iphone} {...ext}>L’appli sur iPhone</a><a href={liens.android} {...ext}>L’appli sur Android</a></div>
              <div><h3>Et aussi</h3><a href="/applis">Mes applis et mes sites</a><a href={liens.linkedin} {...ext}>LinkedIn</a></div>
            </div>
          </div>
        </section>

        <section className="boite bloc">
          <h2>Vos questions</h2>
          <div className="faq">{questions.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}</div>
        </section>

        <section id="contact" className="boite bloc contact">
          <h2>Parlez-moi de votre produit</h2>
          <p className="intro">Un message suffit : ce que vous vendez, à qui, et pour quand. Je vous réponds avec une idée de vidéo.</p>
          <p className="actions">
            <a className="bouton" href={mail('Un projet de vidéo')}>M’écrire</a>
            <a className="lien" href={`tel:${contact.telHref}`}>{contact.tel}</a>
          </p>
          <p className="note">{contact.email}</p>
        </section>
      </main>

      <footer className="boite pied"><span>© {new Date().getFullYear()} Talhah Ally</span><a href="/applis">Applis et sites</a><a href="/mentions">Mentions légales</a></footer>
    </>
  )
}
