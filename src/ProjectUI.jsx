import { projectNavigation, pageHref, sectionHref } from './navigation.js'
import { departments } from './content.js'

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
    <section id="apartats" className="section-space wrap">
      <h2 id="project-index-title">Explora el projecte</h2>
      <nav className="project-index" aria-labelledby="project-index-title">
        <section>
          <h3>El client</h3>
          <p>Qui és Ceràmica Riu Sec, com s’organitza i com hem treballat.</p>
          <ul role="list">
            <li><a href={sectionHref('projecte', 'client')}>El client i el punt de partida<span aria-hidden="true">↓</span></a></li>
            <li><a href={sectionHref('projecte', 'metode-projecte')}>Solució i resultats esperats<span aria-hidden="true">↓</span></a></li>
          </ul>
        </section>
        {projectNavigation.slice(1).map(({ page, label, description, sections }) => <section key={page}>
          <h3>{label}</h3>
          <p>{description}</p>
          <ul role="list">
            {sections.map(([id, name]) => <li key={id}><a href={sectionHref(page, id)}>{name}<span aria-hidden="true">→</span></a></li>)}
          </ul>
        </section>)}
      </nav>
    </section>
    <section id="client" className="section-space wrap completion-content" aria-labelledby="client-title">
      <div>
        <h2 id="client-title">El client i el punt de partida</h2>
        <p>Ceràmica Riu Sec és una empresa d’Onda dedicada a la fabricació de taulells per a distribuïdors i empreses de construcció.</p>
        <p>A mesura que ha augmentat el volum de comandes, l’empresa ha ampliat la capacitat de producció i d’emmagatzematge. En canvi, la gestió de les compres i de les existències continua depenent de fulls de càlcul i correus electrònics.</p>
        <p>Actualment, compta amb una plantilla de 64 treballadors, una planta de fabricació i un magatzem propi.</p>
        <p>La seua missió és fabricar taulells de qualitat i complir els terminis de lliurament. Vol créixer mantenint el control de l’estoc i planificant la fabricació segons la demanda.</p>
        <p>La comptabilitat es porta amb un programa separat. L’empresa encara no disposa d’un ERP que integre Producció, Compres, Magatzem i Qualitat.</p>
      </div>
      <div>
        <h2>Organització de Ceràmica Riu Sec</h2>
        <p>Producció, compres, magatzem i qualitat intervenen directament en l’aprovisionament.</p>
        <div className="org-chart">
          <div className="org-management">
            <h3>{departments[0].name} <span>{departments[0].people} persones</span></h3>
            <p>{departments[0].task}</p>
          </div>
          <ul className="org-areas" role="list" aria-label="Departaments coordinats per Direcció">{departments.slice(1).map(({ name, people, task }) => <li key={name}>
            <h3>{name}</h3><p>{task}</p><span>{people} persones</span>
          </li>)}</ul>
        </div>
      </div>
    </section>
    <section id="metode-projecte" className="section-space wrap completion-content" aria-labelledby="solucio-title">
      <div><h2 id="solucio-title">Solució i resultats esperats</h2><p>Proposem un pilot amb Odoo per compartir necessitats, existències, compres i qualitat. Esperem reduir les compres urgents, els registres duplicats i els errors de disponibilitat. El pilot haurà de comprovar estes millores.</p><a className="text-link" href={sectionHref('resultats', 'conclusions')}>Llegir les conclusions i les limitacions</a></div>
      <div><h2>Com hem treballat</h2><p>Primer hem estudiat com es gestionen les compres de matèries primeres i hem representat el procés amb BPMN. Això ens ha permés identificar els problemes de coordinació entre els departaments.</p>
        <p>Amb les millores proposades, hem comparat Odoo i Business Central per determinar quina solució s’adapta millor a Ceràmica Riu Sec i quines modificacions caldria fer abans d’implantar-la.</p></div>
    </section>
  </>
}

