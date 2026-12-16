import { ProjectSectionIntro } from './ProjectUI.jsx'
import { costTotals, fit, parameters, pilot, result, resultRows, scenario, sources, vendors } from './selectionContent.js'

const score = value => value === null ? 'Pendent' : new Intl.NumberFormat('ca', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
const euros = value => new Intl.NumberFormat('ca', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
const documentRevision = '?v=lliurament-20261215'
const files = [
  ['RFP d’Odoo', 'Proposta de Llevant ERP', 'RFP-Odoo.pdf', 'PDF'],
  ['RFP de Business Central', 'Proposta de Plana Integració', 'RFP-Business-Central.pdf', 'PDF'],
  ['Matriu d’avaluació ERP', 'Criteris, pesos, notes i justificacions de les dues ofertes', 'Matriu-avaluacio-ERP.xlsx', 'Excel'],
  ['Matriu simplificada', 'Tres criteris per bloc amb els pesos i les notes de la matriu completa', 'Matriu-simplificada-ERP.xlsx', 'Excel'],
]

export function SelectionPage({ section }) {
  const odooCost = costTotals(vendors.odoo.costs).tco
  const bcCost = costTotals(vendors.bc.costs).tco
  return <>
    <ProjectSectionIntro page="seleccio" section={section}>
      Recomanem un pilot amb Odoo per gestionar les compres, l’estoc i la qualitat en el mateix sistema.
    </ProjectSectionIntro>
    {section === 'comparativa' && <section id="comparativa" className="section-space wrap print-content">
      <h2 className="print-heading">Ceràmica Riu Sec — Avaluació de l’ERP</h2>
      <p>Comparació de les ofertes simulades per a l’aprovisionament de matèries primeres, amb {scenario.users} usuaris i un horitzó de {scenario.years} anys.</p>
      <dl className="selection-result">
        <div><dt>Odoo</dt><dd>{score(result.odoo)} <span>/ 5</span></dd><dd>{euros(odooCost)} a tres anys</dd></div>
        <div><dt>Business Central</dt><dd>{score(result.bc)} <span>/ 5</span></dd><dd>{euros(bcCost)} a tres anys</dd></div>
      </dl>
      <div id="tria-odoo" className="selection-evaluation selection-rationale">
        <h2>Per què triem Odoo</h2>
        <p>Per al pilot triem Odoo 19 Enterprise Custom en Odoo.sh. El cost a tres anys és {euros(bcCost - odooCost)} inferior i queda dins del límit simulat de {euros(scenario.cap)} sense IVA. Business Central supera el límit en {euros(bcCost - scenario.cap)}.</p>
        <p>En Odoo, Compres pot contrastar les línies de diverses ofertes amb la configuració d’ofertes alternatives. La proposta de Business Central preveu una extensió per a eixa comparació. Els dos sistemes admeten recepcions parcials. En el pilot d’Odoo configurarem tres passos, d’entrada a inspecció i després a estoc disponible. Les dues ofertes requerixen adaptacions per conservar els criteris de qualitat aplicats a cada lot i avisar de les ordres afectades.</p>
      </div>
      <div id="valoracio" className="selection-evaluation">
        <h2>Valoració per criteri</h2>
        <div className="table-scroll" tabIndex="0" role="region" aria-label="Puntuacions dels ERP per criteri">
          <table className="selection-table">
            <caption>Taula 4. Valoració ponderada per bloc (de 0 a 5)</caption>
            <thead><tr><th scope="col">Criteri</th><th scope="col">Pes</th><th scope="col">Odoo</th><th scope="col">Business Central</th></tr></thead>
            <tbody>{resultRows.map(([label,weight,a,b]) => <tr key={label}><th scope="row">{label}</th><td>{weight}</td><td>{score(a)}</td><td>{score(b)}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <div className="selection-evaluation print:hidden" id="cobertura-funcional">
        <h3>Per què Odoo obté un 2,72 sobre 5 en cobertura funcional?</h3>
        <p>Hem valorat cada requisit complet, inclosos els controls específics de Ceràmica Riu Sec. Odoo permet gestionar les compres, les existències i les inspeccions de qualitat, però set dels onze requisits necessiten desenvolupaments addicionals. Per exemple, quan es retarda una comanda, cal identificar les ordres de fabricació afectades.</p>
        <p>Hem inclòs estes adaptacions en el pressupost. Proposem comprovar-les durant el pilot abans d’autoritzar la implantació definitiva.</p>
      </div>
      <div id="pressupost-roi" className="selection-evaluation">
        <h2>Pressupost i retorn estimat</h2>
        <div className="table-scroll" tabIndex="0" role="region" aria-label="Pressupost i ROI de les alternatives">
          <table className="selection-table">
            <caption>Taula 5. Pressupost i ROI estimat a tres anys</caption>
            <thead><tr><th scope="col">Concepte, sense IVA</th><th scope="col">Odoo</th><th scope="col">Business Central</th></tr></thead>
            <tbody>
              <tr><th scope="row">Cost extern a tres anys</th><td>{euros(odooCost)}</td><td>{euros(bcCost)}</td></tr>
              <tr><th scope="row">Dedicació interna: 195 hores a 20 €/h</th><td>{euros(3900)}</td><td>{euros(3900)}</td></tr>
              <tr><th scope="row">Inversió econòmica del ROI</th><td>{euros(odooCost + 3900)}</td><td>{euros(bcCost + 3900)}</td></tr>
              <tr><th scope="row">Benefici potencial en 36 mesos</th><td>{euros(66600)}</td><td>{euros(66600)}</td></tr>
              <tr><th scope="row">ROI simple a tres anys</th><td>{score((66600 - odooCost - 3900) / (odooCost + 3900) * 100)} %</td><td>{score((66600 - bcCost - 3900) / (bcCost + 3900) * 100)} %</td></tr>
              <tr><th scope="row">Límit extern de 65.000 €</th><td>Admissible</td><td>Exclosa: excés de {euros(bcCost - scenario.cap)}</td></tr>
            </tbody>
          </table>
        </div>
        <p>Per comparar les dues opcions usem els mateixos beneficis estimats de 22.200 € a l’any. El càlcul inclou el valor de les hores de faena recuperades.</p>
      </div>
      <div id="avaluacio-fitxers" className="selection-evaluation">
        <div className="print-toolbar">
          <h2>Documents de l’avaluació</h2>
          <button type="button" className="diagram-control print-action" onClick={() => window.print()}>Imprimir la comparativa</button>
        </div>
        <ul className="download-list" role="list">{files.map(([title, description, file, format]) => {
          const pdf = format === 'PDF'
          return <li key={file}><div><h3>{title}</h3><p>{description}</p></div>
            <div className="selection-downloads">
              <a className="text-link" href={import.meta.env.BASE_URL + 'seleccio-erp/' + file + documentRevision}
                download={!pdf} target={pdf ? '_blank' : undefined} rel={pdf ? 'noopener' : undefined}
                aria-label={`${pdf ? 'Obrir' : 'Descarregar'} ${title} en format ${format}`}>{pdf ? 'Veure PDF' : 'Descarregar Excel'}</a>
            </div>
          </li>
        })}</ul>
      </div>
    </section>}
    {section === 'gap' && <section id="gap" className="section-space wrap">
      <div className="section-heading-row">
        <p>Odoo necessita desenvolupament a mida per cobrir set històries d’usuari (HU-01, HU-03, HU-05, HU-07, HU-08, HU-10 i HU-11). Això inclou, per exemple, avisar Producció de les ordres afectades per un retard i evitar que s’emeta una compra duplicada en canviar de proveïdor. Estimem 116 hores a 50 €/h, un total de 5.800 € amb les proves i la integració del mòdul.</p>
      </div>
      <div className="table-scroll" tabIndex="0" role="region" aria-label="Estimació d’hores per adaptació" id="hores">
        <table className="selection-table">
          <caption>Taula 5.1. Estimació del desenvolupament d’Odoo a 50 €/h</caption>
          <thead><tr><th scope="col">Històries</th><th scope="col">Treball previst</th><th scope="col">Hores</th><th scope="col">Import</th></tr></thead>
          <tbody>{[
            ['HU-01', 'Conservar les versions del pla de producció', 16],
            ['HU-03 i HU-10', 'Controlar l’aprovació i l’emissió de comandes', 24],
            ['HU-05', 'Avisar Producció de les ordres afectades', 24],
            ['HU-07', 'Conservar la fitxa de qualitat aplicada a cada lot', 24],
            ['HU-08 i HU-11', 'Evitar avisos duplicats i controlar la substitució de proveïdors', 20],
            ['Conjunt del mòdul', 'Proves i integració', 8],
          ].map(([id,task,hours]) => <tr key={id}><th scope="row">{id}</th><td>{task}</td><td>{hours}</td><td>{euros(hours * 50)}</td></tr>)}</tbody>
          <tfoot><tr><th scope="row" colSpan={2}>Total estimat</th><td>116</td><td>{euros(5800)}</td></tr></tfoot>
        </table>
      </div>
      <ul className="gap-list" role="list">{fit.map(({ id, label, data, odoo, adaptation, resolution, test }) =>
        <li key={id} id={id.toLowerCase()}>
          <div className="gap-heading">
            <p>{id} - {adaptation}</p>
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

