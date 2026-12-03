import { projectNavigation, pageHref, sectionHref } from './navigation.js'

export function PageIntro({ label, title, children }) {
  return <header className="page-intro wrap">
    {label && <p className="page-label">{label}</p>}
    <h1 tabIndex={-1}>{title}</h1>
    <p className="page-intro-copy">{children}</p>
  </header>
}

export function ProjectSectionIntro({ page, section, children }) {
  const { sections, label } = projectNavigation.find((item) => item.page === page)
  const title = sections.find(([id]) => id === section)?.[1] || label
  return <>
    <PageIntro label={label} title={title}>{children}</PageIntro>
    <nav className="section-navigation wrap" aria-label={'Pàgines de ' + label}>
      <ul role="list">{sections.map(([id, name]) =>
        <li key={id}><a href={sectionHref(page, id)} aria-current={section === id ? 'page' : undefined}>{name}</a></li>
      )}</ul>
    </nav>
  </>
}

export function ProjectBreadcrumbs({ page }) {
  const item = projectNavigation.find((entry) => entry.page === page)
  return <nav className="project-breadcrumbs" aria-label="Ubicació">
    <ol role="list">
      <li><a href={pageHref('casos')}>Projectes</a></li>
      <li>{page === 'projecte'
        ? <span aria-current="page">Ceràmica Riu Sec</span>
        : <a href={pageHref('projecte')}>Resum de Ceràmica Riu Sec</a>}</li>
      {page !== 'projecte' && <li><span aria-current="page">{item.label}</span></li>}
    </ol>
  </nav>
}

const projectSequence = projectNavigation.flatMap(({ page, label, href, sections }) =>
  sections.length
    ? sections.map(([id, title]) => ({ page, section: id, title, href: sectionHref(page, id) }))
    : [{ page, section: '', title: label, href }]
)

export function ProjectPager({ page, section }) {
  const index = projectSequence.findIndex((item) => item.page === page && item.section === section)
  const previous = projectSequence[index - 1]
  const next = projectSequence[index + 1]
  return <nav className="project-pager wrap" aria-label="Continuar pel projecte">
    <a href={previous?.href || pageHref('casos')}><small>{previous ? 'Anterior' : 'Tornar a'}</small><strong>{previous?.title || 'Projectes'}</strong></a>
    <a href={next?.href || pageHref('projecte')}><small>{next ? 'Següent' : 'Tornar a'}</small><strong>{next?.title || 'Resum del projecte'}</strong></a>
  </nav>
}

export function ProjectOverview() {
  const clientLogo = <img
    className="project-logo"
    src={import.meta.env.BASE_URL + 'images/ceramica-riu-sec-logo.png'}
    alt="Ceràmica Riu Sec"
    width="2172"
    height="724"
  />

  return <>
    <div className="case-opening">
      <ProjectBreadcrumbs page="projecte" />
      <header className="page-intro case-intro">
        <div>
          <p className="page-label">Indústria ceràmica · Onda</p>
          <h1 tabIndex={-1}>{clientLogo}</h1>
          <p className="page-intro-copy">Fabricant de taulells amb 64 persones. El projecte analitza com coordinar l’aprovisionament de matèries primeres.</p>
        </div>
        <figure className="case-intro-visual">
          <img className="case-intro-image" src={import.meta.env.BASE_URL + 'images/ceramica-illustrativa.png'} alt="" width="1672" height="941" fetchPriority="high" />
        </figure>
      </header>
      <section className="case-brief">
        <article><h2>El repte</h2><p>Els correus i fulls separats dificulten conéixer l’estoc real i provoquen compres urgents i avisos tardans.</p></article>
        <article><h2>L’objectiu</h2><p>Tindre el material a temps i compartir la informació entre producció, compres, magatzem i qualitat.</p></article>
        <article id="abast"><h2>L’abast</h2><p>De la necessitat de producció al registre del material acceptat. La fabricació i el pagament queden fora.</p></article>
      </section>
    </div>
    <section id="apartats" className="section-space wrap">
      <h2 id="project-index-title">Explora el projecte</h2>
      <nav className="project-index" aria-labelledby="project-index-title">
        {projectNavigation.slice(1).map(({ page, label, description, sections }) => <section key={page}>
          <h3>{label}</h3>
          <p>{description}</p>
          <ul role="list">
            {sections.map(([id, name]) => <li key={id}><a href={sectionHref(page, id)}>{name}<span aria-hidden="true">→</span></a></li>)}
            {page === 'seleccio' && <li><a href={sectionHref(page, 'avaluacio-fitxers')}>Matrius i RFP<span aria-hidden="true">→</span></a></li>}
          </ul>
        </section>)}
      </nav>
    </section>
  </>
}
