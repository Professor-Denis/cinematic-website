import { useEffect } from 'react'
import { ContactForm } from './components/ContactForm'
import { Reveal } from './components/Reveal'
import { SiteHeader } from './components/SiteHeader'
import { ValleyJourney } from './components/ValleyJourney'
import { site } from './config/site'
import { copy, scenes } from './content/de'
import { useActiveScene } from './hooks/useActiveScene'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useScrollProgress } from './hooks/useScrollProgress'

const sceneIds = scenes.map((scene) => scene.id)

export default function App() {
  const activeScene = useActiveScene(sceneIds)
  const progress = useScrollProgress()
  const reducedMotion = usePrefersReducedMotion()
  useEffect(() => {
    document.title = `${site.name} — ${site.tagline}`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', site.description)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion)
  }, [reducedMotion])

  return (
    <>
      <a className="skip-link" href="#inhalt">
        {copy.skip}
      </a>

      <ValleyJourney reducedMotion={reducedMotion} />

      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <SiteHeader activeScene={activeScene} />

      <div className="grain" aria-hidden="true" />

      <main id="inhalt">
        <section className="scene scene-hero" id="auftakt" aria-labelledby="hero-title">
          <div className="hero-frame scene-panel">
            <p className="kicker">{copy.heroKicker}</p>
            <h1 id="hero-title">{copy.heroTitle}</h1>
            <p className="hero-lead">{copy.heroLead}</p>
            <p className="hero-body">{copy.heroBody}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#kontakt">
                {copy.heroPrimary}
              </a>
              <a className="btn btn-ghost" href="#leistung">
                {copy.heroSecondary}
              </a>
            </div>
          </div>
        </section>

        <section className="scene" id="haltung" aria-labelledby="stance-title">
          <div className="scene-ridge" aria-hidden="true" />
          <Reveal className="scene-inner scene-panel">
            <p className="kicker">
              <span>02</span> {copy.stanceKicker}
            </p>
            <h2 id="stance-title">{copy.stanceTitle}</h2>
            <p className="lede">{copy.stanceBody}</p>
            <ul className="stance-list">
              {copy.stancePoints.map((point) => (
                <li key={point.title}>
                  <img className="motif-icon" src={point.icon} alt="" width={48} height={48} />
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section className="scene scene-leistung" id="leistung" aria-labelledby="service-title">
          <div className="scene-ridge" aria-hidden="true" />
          <Reveal className="scene-inner scene-panel">
            <p className="kicker">
              <span>03</span> {copy.serviceKicker}
            </p>
            <h2 id="service-title">{copy.serviceTitle}</h2>
            <p className="lede">{copy.serviceIntro}</p>
            <div className="service-grid">
              {copy.services.map((service) => (
                <article key={service.title} className="panel">
                  <img className="motif-icon" src={service.icon} alt="" width={48} height={48} />
                  <p className="panel-index">{service.index}</p>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="scene" id="ablauf" aria-labelledby="process-title">
          <div className="scene-ridge" aria-hidden="true" />
          <Reveal className="scene-inner scene-panel">
            <p className="kicker">
              <span>04</span> {copy.processKicker}
            </p>
            <h2 id="process-title">{copy.processTitle}</h2>
            <p className="lede">{copy.processIntro}</p>
            <ol className="process-list">
              {copy.steps.map((step) => (
                <li key={step.title}>
                  <p className="panel-index">{step.index}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section className="scene scene-proof" id="beispiele" aria-labelledby="proof-title">
          <div className="scene-ridge" aria-hidden="true" />
          <Reveal className="scene-inner scene-panel">
            <p className="kicker">
              <span>05</span> {copy.proofKicker}
            </p>
            <h2 id="proof-title">{copy.proofTitle}</h2>
            <p className="lede">{copy.proofIntro}</p>
            <div className="proof-list">
              {copy.proofs.map((proof) => (
                <article key={proof.title} className="proof-card">
                  <header>
                    <p className="badge">{copy.proofBadge}</p>
                    <p className="panel-index">{proof.index}</p>
                    <h3>{proof.title}</h3>
                  </header>
                  <dl>
                    <div>
                      <dt>{proof.cut}</dt>
                      <dd>{proof.cutText}</dd>
                    </div>
                    <div>
                      <dt>{proof.build}</dt>
                      <dd>{proof.buildText}</dd>
                    </div>
                    <div>
                      <dt>{proof.stay}</dt>
                      <dd>{proof.stayText}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="scene scene-contact" id="kontakt" aria-labelledby="contact-title">
          <div className="scene-ridge" aria-hidden="true" />
          <Reveal className="scene-inner scene-panel contact-layout">
            <div>
              <p className="kicker">
                <span>06</span> {copy.contactKicker}
              </p>
              <h2 id="contact-title">{copy.contactTitle}</h2>
              <p className="lede">{copy.contactBody}</p>
              {site.contactEmail ? (
                <p className="contact-direct">
                  <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
                </p>
              ) : null}
              {site.location ? <p className="contact-direct">{site.location}</p> : null}
            </div>
            <ContactForm />
          </Reveal>
          <footer className="site-footer scene-panel">
            <p>{copy.footerRights}</p>
            <p>{copy.footerNote}</p>
          </footer>
          <div className="scene-coda" aria-hidden="true" />
        </section>
      </main>
    </>
  )
}
