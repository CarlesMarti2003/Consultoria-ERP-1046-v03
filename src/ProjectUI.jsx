import { projectNavigation, pageHref, sectionHref } from './navigation.js'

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

export function PageIntro({ page, section, label, title, image, children }) {
  const photo = image ? { file: 'portades/' + image + '.webp', width: 1440, height: 960 } : null
  const header = <header className="page-intro">
    <div>
      {label && <p className="page-label">{label}</p>}
      <h1 tabIndex={-1}>{title}</h1>
      <p className="page-intro-copy">{children}</p>
    </div>
  </header>

  if (!page) return <div className="wrap">{header}</div>

  const cover = <Opening photo={photo}>
    {section && <ProjectBreadcrumbs page={page} />}
    {header}
  </Opening>

  if (!section) return cover

  return <>
    {cover}
    <ProjectSectionNavigation page={page} section={section} />
  </>
}

function ProjectSectionNavigation({ page, section }) {
  const { label, sections } = projectNavigation.find((item) => item.page === page)
  return <nav id="project-section-start" className="section-navigation" aria-labelledby="section-navigation-title">
    <div className="wrap">
      <h2 id="section-navigation-title">Índex del projecte</h2>
      <ul className="section-navigation-groups" role="list" aria-label="Blocs del projecte">
        {projectNavigation.slice(1).map((group) => <li key={group.page}>
          <a href={sectionHref(group.page, group.sections[0][0])} aria-current={page === group.page ? 'true' : undefined}>{group.label}</a>
        </li>)}
      </ul>
      <ul className="section-navigation-pages" role="list" aria-label={'Pàgines de ' + label}>{sections.map(([id, name]) =>
        <li key={id}><a href={sectionHref(page, id)} aria-current={section === id ? 'page' : undefined}>{name}</a></li>
      )}</ul>
    </div>
  </nav>
}

export function ProjectSectionIntro({ page, section, children }) {
  const { sections, label } = projectNavigation.find((item) => item.page === page)
  const title = sections.find(([id]) => id === section)?.[1] || label
  return <PageIntro page={page} section={section} label={label} title={title} image={sectionPhotos[section]}>{children}</PageIntro>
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
    </Opening>
    <section className="section-space wrap completion-content" aria-labelledby="metode-projecte">
      <div><h2 id="metode-projecte">Com hem treballat</h2><p>Hem seguit una aproximació BPR: descriure el procés actual i modelar l’AS-IS, diagnosticar els problemes, proposar el TO-BE i traduir-lo en requisits. Després hem comparat dues ofertes ERP simulades amb els mateixos criteris, analitzat el GAP i preparat la configuració i les proves del pilot.</p></div>
      <div><h2>Solució i resultats esperats</h2><p>Proposem un pilot amb Odoo per compartir necessitats, existències, compres i qualitat. Esperem reduir urgències, evitar còpies de dades i impedir l’ús de lots pendents o rebutjats. Són resultats previstos: encara no s’ha implantat el sistema ni s’han mesurat millores operatives.</p><a className="text-link" href={sectionHref('resultats', 'conclusions')}>Llegir les conclusions i les limitacions</a></div>
    </section>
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

