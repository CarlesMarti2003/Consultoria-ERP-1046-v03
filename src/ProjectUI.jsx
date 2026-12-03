import { projectNavigation, jumpHref, pageHref, sectionHref } from './navigation.js'

const casePhoto = { file: 'ceramica-illustrativa.png', width: 1672, height: 941 }
const sectionPhotos = {
  abast: 'inventari-materies',
  activitats: 'activitats-magatzem',
  diagnostic: 'diagnostic-compres',
  'model-actual': 'flux-actual',
  canvis: 'millores-proces',
  recorregut: 'recorregut-proposat',
  'model-proposat': 'flux-proposat',
  histories: 'histories-usuaris',
  dades: 'dades-lots',
  'tasques-erp': 'tasques-erp',
  comparativa: 'comparativa-erp',
  gap: 'analisi-gap',
  parametritzacio: 'parametritzacio-pilot',
}

function Opening({ photo, children }) {
  return <div className="page-cover" data-photo={photo ? 'true' : undefined}>
    {photo && <img className="cover-photo" src={import.meta.env.BASE_URL + 'images/' + photo.file} alt="" width={photo.width} height={photo.height} fetchPriority="high" />}
    <div className="wrap cover-content">{children}</div>
  </div>
}

function OpeningIndex({ title, links, marker = '↓' }) {
  return <nav className="opening-index" aria-labelledby="opening-index-title">
    <h2 id="opening-index-title">{title}</h2>
    <ul role="list">
      {links.map(([href, name]) => <li key={href}><a href={href}>{name}<span aria-hidden="true">{marker}</span></a></li>)}
    </ul>
  </nav>
}

export function PageIntro({ page, section, label, title, items, indexTitle = 'Tria un apartat', image, children }) {
  const photo = image ? { file: 'portades/' + image + '.webp', width: 1440, height: 960 } : null
  const header = <header className="page-intro">
    <div>
      {label && <p className="page-label">{label}</p>}
      <h1 tabIndex={-1}>{title}</h1>
      <p className="page-intro-copy">{children}</p>
    </div>
  </header>

  if (!items) return <div className="wrap">{header}</div>

  const index = <OpeningIndex title={indexTitle} links={items.map(([id, name]) => [jumpHref(page, id, section), name])} />
  const cover = <Opening photo={photo}>
    {section && <ProjectBreadcrumbs page={page} />}
    {header}
    {!section && index}
  </Opening>

  if (!section) return cover

  return <>
    <div className="project-opening">
      {cover}
      <ProjectSectionNavigation page={page} section={section} />
    </div>
    <div className="wrap section-jump-links">{index}</div>
  </>
}

function ProjectSectionNavigation({ page, section }) {
  const { sections } = projectNavigation.find((item) => item.page === page)
  return <nav className="section-navigation" aria-labelledby="section-navigation-title">
    <div className="wrap">
      <h2 id="section-navigation-title">Índex de l’apartat</h2>
      <ul role="list">{sections.map(([id, name]) =>
        <li key={id}><a href={sectionHref(page, id)} aria-current={section === id ? 'page' : undefined}>{name}</a></li>
      )}</ul>
    </div>
  </nav>
}

export function ProjectSectionIntro({ page, section, items, indexTitle = 'En esta pàgina', children }) {
  const { sections, label } = projectNavigation.find((item) => item.page === page)
  const title = sections.find(([id]) => id === section)?.[1] || label
  return <PageIntro page={page} section={section} label={label} title={title} image={sectionPhotos[section]} items={items || [[section, title]]} indexTitle={indexTitle}>{children}</PageIntro>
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
    <Opening photo={casePhoto}>
      <ProjectBreadcrumbs page="projecte" />
      <header className="page-intro case-intro">
        <div>
          <p className="page-label">Indústria ceràmica - Onda</p>
          <h1 tabIndex={-1}>{clientLogo}</h1>
          <p className="page-intro-copy">Fabricant de taulells amb 64 persones. El projecte analitza com coordinar l’aprovisionament de matèries primeres.</p>
        </div>
      </header>
      <section className="case-brief">
        <article><h2>El repte</h2><p>Els correus i fulls separats dificulten conéixer l’estoc real i provoquen compres urgents i avisos tardans.</p></article>
        <article><h2>L’objectiu</h2><p>Tindre el material a temps i compartir la informació entre producció, compres, magatzem i qualitat.</p></article>
        <article id="abast"><h2>L’abast</h2><p>De la necessitat de producció al registre del material acceptat. La fabricació i el pagament queden fora.</p></article>
      </section>
      <OpeningIndex title="Apartats del projecte" marker="→" links={projectNavigation.slice(1).map(({ page, label, sections }) => [sectionHref(page, sections[0][0]), label])} />
    </Opening>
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
