import { ProjectSectionIntro } from './ProjectUI.jsx'
import { sectionHref } from './navigation.js'
import { costTotals, fit, parameters, pilot, result, resultRows, scenario, sources, vendors } from './selectionContent.js'

const score = value => value === null ? 'Pendent' : new Intl.NumberFormat('ca', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
const euros = value => new Intl.NumberFormat('ca', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
const files = [
  ['RFP d’Odoo', 'Resposta simulada de l’empresa implantadora', [['RFP-Odoo.docx?v=9c5fee27ee87', 'Word'], ['RFP-Odoo.pdf?v=2a7c0fe3d958', 'PDF']]],
  ['RFP de Business Central', 'Resposta simulada de l’empresa implantadora', [['RFP-Business-Central.docx', 'Word'], ['RFP-Business-Central.pdf?v=e81fa8d62ceb', 'PDF']]],
  ['Matriu d’avaluació ERP', 'Valoracions, pesos i justificacions per criteri', [['Matriu-avaluacio-ERP.xlsx', 'Excel']]],
  ['Matriu simplificada de criteris generals', 'Tres criteris per bloc amb pesos i valoracions', [['Matriu-simplificada-ERP.xlsx', 'Excel']]],
]

export function SelectionPage({ section }) {
  const odooCost = costTotals(vendors.odoo.costs).tco
  const bcCost = costTotals(vendors.bc.costs).tco
  const items = section === 'comparativa'
    ? [['comparativa', 'Resultats de la comparativa'], ['tria-odoo', 'Per què triem Odoo'], ['valoracio', 'Valoració per criteri'], ['avaluacio-fitxers', 'Matrius i RFP']]
    : section === 'gap'
      ? [['informe-gap', 'Informe GAP'], ...fit.map(({ id, label }) => [id.toLowerCase(), label])]
      : [...parameters.map(([label], index) => ['parametre-' + (index + 1), label]), ['pilot', 'Proves del pilot']]

  return <>
    <ProjectSectionIntro page="seleccio" section={section} items={items}>
      Recomanem un pilot amb Odoo per gestionar les compres, l’estoc i la qualitat en el mateix sistema.
    </ProjectSectionIntro>
    {section === 'comparativa' && <section id="comparativa" className="section-space wrap">
      <div className="section-heading-row">
        <p>Comparació de les ofertes simulades per a l’aprovisionament de matèries primeres, amb {scenario.users} usuaris i un horitzó de {scenario.years} anys.</p>
        <a className="text-link selection-shortcut" href={sectionHref('seleccio', 'avaluacio-fitxers')}>Descarregar les matrius i les RFP</a>
      </div>
      <dl className="selection-result">
        <div><dt>Odoo</dt><dd>{score(result.odoo)} <span>/ 5</span></dd><dd>{euros(odooCost)} a tres anys</dd></div>
        <div><dt>Business Central</dt><dd>{score(result.bc)} <span>/ 5</span></dd><dd>{euros(bcCost)} a tres anys</dd></div>
      </dl>
      <div id="tria-odoo" className="selection-evaluation selection-rationale">
        <h2>Per què triem Odoo</h2>
        <p>Per al pilot triem Odoo 19 Enterprise Custom en Odoo.sh. El cost a tres anys és {euros(bcCost - odooCost)} inferior i queda dins del límit simulat de {euros(scenario.cap)} sense IVA. Business Central supera el límit en {euros(bcCost - scenario.cap)}.</p>
        <p>Compres pot contrastar les línies de diverses ofertes en una sola vista. La recepció en tres passos permet separar l’entrada, la inspecció i l’estoc disponible. Són dos punts que responen al procés proposat per a Ceràmica Riu Sec.</p>
      </div>
      <p className="selection-note">La nota pondera els criteris que es poden valorar amb les RFP. Abans de contractar cal acreditar l’empresa implantadora i el suport local, i provar la migració, la connexió comptable, el rendiment i l’accessibilitat.</p>
      <div id="valoracio" className="selection-evaluation">
        <h2>Valoració per criteri</h2>
        <div className="table-scroll" tabIndex="0" role="region" aria-label="Puntuacions dels ERP per criteri">
          <table className="selection-table">
            <thead><tr><th scope="col">Criteri</th><th scope="col">Pes</th><th scope="col">Odoo</th><th scope="col">Business Central</th></tr></thead>
            <tbody>{resultRows.map(([label,weight,a,b]) => <tr key={label}><th scope="row">{label}</th><td>{weight}</td><td>{score(a)}</td><td>{score(b)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <div id="avaluacio-fitxers" className="selection-evaluation">
        <h2>Matrius i RFP</h2>
        <ul className="download-list" role="list">{files.map(([title,description,links]) =>
          <li key={title}><div><h3>{title}</h3><p>{description}</p></div>
            <div className="selection-downloads">
              {links.map(([file,format]) => <a key={file} className="text-link" href={import.meta.env.BASE_URL + 'seleccio-erp/' + file} download aria-label={`Descarregar ${title} en format ${format}`}>{format}</a>)}
            </div>
          </li>
        )}</ul>
      </div>
    </section>}
    {section === 'gap' && <section id="gap" className="section-space wrap">
      <div className="section-heading-row">
        <p>Els tres desenvolupaments previstos són l’històric del pla, l’avís per ordre afectada i la còpia dels criteris de qualitat aplicats a cada lot. La resta es pot provar amb configuració o canvis en la manera de treballar.</p>
      </div>
      <a id="informe-gap" className="text-link next-link" href={import.meta.env.BASE_URL + 'seleccio-erp/Informe-GAP-Ceramica-Riu-Sec.pdf'} download>
        Descarregar l’informe GAP de Ceràmica Riu Sec (PDF)
      </a>
      <ul className="gap-list" role="list">{fit.map(({ id, label, data, odoo, adaptation, resolution, test }) =>
        <li key={id} id={id.toLowerCase()}>
          <div className="gap-heading">
            <p>{id} · {adaptation}</p>
            <h2>{label}</h2>
          </div>
          <div className="gap-content">
            <dl className="selection-fields">
              <div><dt>Cobertura d’Odoo</dt><dd>{odoo[1]}</dd></div>
              <div><dt>Dades necessàries</dt><dd>{data}</dd></div>
              <div><dt>Adaptació proposada</dt><dd>{resolution}</dd></div>
              <div><dt>Prova d’acceptació</dt><dd>{test}</dd></div>
            </dl>
            <ul className="selection-references" role="list" aria-label="Documentació d’Odoo">
              {odoo[2].split(' ').map(key => {
                const [name, url] = sources[key]
                return <li key={key}><a className="text-link" href={url}>{name}</a></li>
              })}
            </ul>
          </div>
        </li>
      )}</ul>
    </section>}
    {section === 'parametritzacio' && <section id="parametritzacio" className="section-space wrap">
      <div className="section-heading-row"><p>Prepararem un magatzem amb articles de mostra d’argila i esmalt en la base de proves d’Odoo.</p></div>
      <ul className="selection-list" role="list">{parameters.map(([label, module, setting, validation], index) =>
        <li key={label} id={'parametre-' + (index + 1)}>
          <h2>{label}</h2>
          <dl className="selection-fields">
            <div><dt>Mòdul</dt><dd>{module}</dd></div>
            <div><dt>Configuració</dt><dd>{setting}</dd></div>
            <div><dt>Validació</dt><dd>{validation}</dd></div>
          </dl>
        </li>
      )}</ul>
      <div id="pilot" className="selection-evaluation">
        <h2>Proves del pilot</h2>
        <ul className="pilot-list" role="list">{pilot.map(([label, expected]) =>
          <li key={label}><h3>{label}</h3><p>{expected}</p></li>
        )}</ul>
      </div>
    </section>}
  </>
}
