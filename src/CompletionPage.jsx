import { ProjectSectionIntro } from './ProjectUI.jsx'
import { sectionHref } from './navigation.js'
import { costTotals, result, scenario, sources, vendors } from './selectionContent.js'
import { lessons, limitations, methodology, monitoring, nextSteps, objectives, provenance } from './finalContent.js'

const number = n => new Intl.NumberFormat('ca', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const euros = n => new Intl.NumberFormat('ca', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
const download = file => import.meta.env.BASE_URL + 'seleccio-erp/' + file + '?v=final-20261214'

export function CompletionPage({ section }) {
  const odooCost = costTotals(vendors.odoo.costs).tco
  const bcCost = costTotals(vendors.bc.costs).tco
  return <>
    <ProjectSectionIntro page="resultats" section={section}>
      {section === 'referencies' ? 'Fonts del model de procés, de la revisió dels ERP i dels documents del projecte.' : 'Què hem aconseguit amb el disseny, què hem aprés i què cal demostrar abans d’implantar.'}
    </ProjectSectionIntro>
    {section === 'conclusions' && <section className="section-space wrap completion-content">
      <div>
        <h2>Una proposta definida, pendent de validar en operació</h2>
        <p>Hem modelat el procés actual, justificat la millora i definit onze requisits verificables. Recomanem un pilot d’Odoo: obté {number(result.odoo)}/5 davant de {number(result.bc)}/5 de Business Central en la simulació documental. El cost extern d’Odoo és {euros(odooCost)} a tres anys; el de BC és {euros(bcCost)} i supera en {euros(bcCost - scenario.cap)} el límit excloent.</p>
        <p>El projecte ha assolit els objectius d’anàlisi i disseny. La disponibilitat del material, la fiabilitat de l’estoc i la reducció d’urgències són resultats esperats que encara no podem donar per aconseguits. La recomanació és condicional: una bona nota documental no substituïx les proves d’acceptació.</p>
        <a className="text-link" href={download('Resultats-i-conclusions-Ceramica-Riu-Sec.pdf')} download>Descarregar resultats i conclusions (PDF)</a>
      </div>
      <div>
        <h2>Grau d’assoliment dels objectius</h2>
        <div className="table-scroll" role="region" aria-label="Assoliment dels objectius" tabIndex={0}>
          <table className="selection-table"><caption>Taula 6. Objectius i evidència disponible</caption>
            <thead><tr><th scope="col">Objectiu</th><th scope="col">Estat</th><th scope="col">Evidència i límit</th></tr></thead>
            <tbody>{objectives.map(([goal,status,evidence]) => <tr key={goal}><th scope="row">{goal}</th><td>{status}</td><td>{evidence}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
      <div><h2>Lliçons apreses com a consultora</h2><ul className="pilot-list" role="list">{lessons.map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul></div>
      <div><h2>Com comprovarem la millora</h2>
        <p>La línia base està pendent de mesurament. Abans del pilot registrarem quatre setmanes representatives i les compararem amb quatre setmanes de volum i materials semblants després de l’estabilització. Els objectius quantitatius els acordarà el client amb esta base; no atribuïm percentatges inventats a una implantació.</p>
        <div className="table-scroll" role="region" aria-label="Indicadors per validar les millores" tabIndex={0}>
          <table className="selection-table"><caption>Taula 7. Pla proposat de mesurament dels resultats</caption>
            <thead><tr><th scope="col">Indicador</th><th scope="col">Càlcul</th><th scope="col">Responsable i freqüència</th><th scope="col">Direcció esperada</th></tr></thead>
            <tbody>{monitoring.map(row => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map(text => <td key={text}>{text}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
      <div><h2>Limitacions i riscos</h2><ul className="pilot-list" role="list">{limitations.map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul></div>
      <div><h2>Següents fases</h2><p>Calendari orientatiu de huit setmanes, amb treball en paral·lel dels consultors i del desenvolupador. És una proposta de fases i no un compromís contractual.</p>
        <ol className="improved-flow">{nextSteps.map(([title,text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <p>Després de l’estabilització revisarem els indicadors mensualment i recalcularem el ROI amb hores i incidències observades. El ROI simple inicial d’Odoo és {number((66600 - odooCost - 3900) / (odooCost + 3900) * 100)} % en 36 mesos operatius; expressa una hipòtesi econòmica, sense actualització financera ni garantia de caixa.</p>
        <a className="text-link" href={sectionHref('seleccio', 'parametritzacio')}>Consultar la configuració i les proves del pilot</a>
      </div>
    </section>}
    {section === 'referencies' && <section className="section-space wrap completion-content">
      <div><h2>Origen i ús de les fonts</h2><p>{provenance}</p><p>Documentació de producte: Odoo 19 i Business Central Online. Les funcions s’han de confirmar en la versió i l’entorn contractats. Preus, hores i beneficis de la simulació no es presenten com a ofertes comercials vigents.</p></div>
      <div><h2>Metodologia i material docent</h2><ul className="pilot-list" role="list">{methodology.map(([title,url,use]) => <li key={title}><h3>{url ? <a href={url}>{title}</a> : title}</h3><p>{use}</p></li>)}</ul></div>
      {['O','B'].map(prefix => <div key={prefix}><h2>{prefix === 'O' ? 'Documentació oficial d’Odoo' : 'Documentació oficial de Microsoft'}</h2><ul className="pilot-list" role="list">{Object.entries(sources).filter(([id]) => id.startsWith(prefix)).map(([id,[title,url]]) => <li key={id}><a href={url}>{id}. {title}</a></li>)}</ul></div>)}
      <div><h2>Documents de Nexe</h2><p>Les RFP, les dues matrius, els ROI i l’informe GAP compartixen criteris, pesos i pressupost. La revisió d’esta entrega és del 14 de desembre de 2026.</p>
        <ul className="pilot-list" role="list">
          <li><a href={sectionHref('seleccio', 'avaluacio-fitxers')}>RFP, matrius, ROI i resum dels canvis</a></li>
          <li><a href={download('Informe-GAP-Ceramica-Riu-Sec.pdf')} download>Informe GAP (PDF)</a></li>
          <li><a href={download('Requisits-ERP-Ceramica-Riu-Sec.pdf')} download>Requisits funcionals i de dades (PDF)</a></li>
          <li><a href={download('Resultats-i-conclusions-Ceramica-Riu-Sec.pdf')} download>Resultats i conclusions (PDF)</a></li>
          <li><a href="https://drive.google.com/drive/folders/1SlPSxkrX8wHiNzwjtWXk-Sud-VVwDBe3">Carpeta amb les versions revisades</a></li>
        </ul>
      </div>
    </section>}
  </>
}
