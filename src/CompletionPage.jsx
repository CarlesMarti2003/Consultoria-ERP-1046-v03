import { ProjectSectionIntro } from './ProjectUI.jsx'
import { sectionHref } from './navigation.js'
import { costTotals, result, scenario, sources, vendors } from './selectionContent.js'
import { lessons, limitations, methodology, monitoring, nextSteps, objectives, provenance } from './finalContent.js'

const number = n => new Intl.NumberFormat('ca', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const euros = n => new Intl.NumberFormat('ca', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

export function CompletionPage({ section }) {
  const odooCost = costTotals(vendors.odoo.costs).tco
  const bcCost = costTotals(vendors.bc.costs).tco
  return <>
    <ProjectSectionIntro page="resultats" section={section}>
      {section === 'referencies' ? 'Fonts per als diagrames BPMN, la comparació dels ERP i el càlcul del retorn.' : 'Què hem pogut resoldre i què comprovarem en el pilot.'}
    </ProjectSectionIntro>
    {section === 'conclusions' && <section className="section-space wrap completion-content">
      <div>
        <h2>Què hem resolt per a Ceràmica Riu Sec</h2>
        <p>Hem definit com compartir les necessitats de producció i com evitar que un lot pendent de qualitat es compte com a estoc disponible. A partir del procés millorat hem definit onze requisits per comparar els dos ERP.</p>
        <p>Proposem començar amb un pilot d’Odoo, que obté {number(result.odoo)}/5 i té un cost extern estimat de {euros(odooCost)} a tres anys. Business Central obté {number(result.bc)}/5 i costa {euros(bcCost)}, {euros(bcCost - scenario.cap)} per damunt del pressupost. En el pilot caldrà comprovar si el material arriba a temps, si l’estoc és fiable i si baixen les compres urgents.</p>
      </div>
      <div>
        <h2>Objectius del projecte</h2>
        <div className="table-scroll" role="region" aria-label="Assoliment dels objectius" tabIndex={0}>
          <table className="selection-table"><caption>Taula 6. Objectius i evidència disponible</caption>
            <thead><tr><th scope="col">Objectiu</th><th scope="col">Estat</th><th scope="col">Evidència i límit</th></tr></thead>
            <tbody>{objectives.map(([goal,status,evidence]) => <tr key={goal}><th scope="row">{goal}</th><td>{status}</td><td>{evidence}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <div><h2>Què hem aprés</h2>{lessons.map(text => <p key={text}>{text}</p>)}</div>
      <div><h2>Com comprovarem la millora</h2>
        <p>Durant les primeres quatre setmanes del projecte recollirem les dades del procés actual. Una vegada estabilitzat el nou sistema, farem un seguiment addicional de quatre setmanes per comparar els resultats. Triarem períodes amb un volum de treball i uns materials semblants. Amb les primeres dades acordarem amb el client quins objectius ha d’assolir el pilot.</p>
        <div className="table-scroll" role="region" aria-label="Indicadors per validar les millores" tabIndex={0}>
          <table className="selection-table"><caption>Taula 7. Pla proposat de mesurament dels resultats</caption>
            <thead><tr><th scope="col">Indicador</th><th scope="col">Càlcul</th><th scope="col">Responsable i freqüència</th><th scope="col">Direcció esperada</th></tr></thead>
            <tbody>{monitoring.map(row => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map(text => <td key={text}>{text}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
      <div><h2>Limitacions i riscos</h2><ul className="pilot-list" role="list">{limitations.map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul></div>
      <div><h2>Següents fases</h2><p>Les huit setmanes corresponen a la preparació i posada en marxa del sistema. El seguiment posterior queda fora d’este termini. Una part de la configuració i del desenvolupament es farà en paral·lel.</p>
        <ol className="improved-flow">{nextSteps.map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <p>Revisarem els indicadors cada mes quan el procés s’haja estabilitzat. Les hores recuperades només suposaran un estalvi de diners si es reduïx alguna despesa. Amb les hores i les incidències registrades podrem recalcular el ROI, que ara estimem en un {number((66600 - odooCost - 3900) / (odooCost + 3900) * 100)} % per a 36 mesos de funcionament d’Odoo.</p>
        <a className="text-link" href={sectionHref('seleccio', 'parametritzacio')}>Consultar la configuració i les proves del pilot</a>
      </div>
    </section>}
    {section === 'referencies' && <section className="section-space wrap completion-content">
      <div><h2>Com hem utilitzat les fonts</h2><p>{provenance}</p></div>
      <div><h2>Metodologia i material docent</h2><ul className="pilot-list" role="list">{methodology.map(([title,url,use]) => <li key={title}><h3>{url ? <a href={url}>{title}</a> : title}</h3><p>{use}</p></li>)}</ul></div>
      {['O','B'].map(prefix => <div key={prefix}><h2>{prefix === 'O' ? 'Documentació oficial d’Odoo' : 'Documentació oficial de Microsoft'}</h2><ul className="pilot-list" role="list">{Object.entries(sources).filter(([id]) => id.startsWith(prefix)).map(([id,[title,url]]) => <li key={id}><a href={url}>{id}. {title}</a></li>)}</ul></div>)}
    </section>}
  </>
}
