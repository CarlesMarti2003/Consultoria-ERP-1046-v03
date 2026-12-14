export const objectives = [
  ['Conéixer el procés i els problemes', 'Assolit en el disseny', 'AS-IS de huit activitats, quatre departaments i diagnòstic de pèrdues d’informació, retards i registres duplicats.'],
  ['Proposar un procés coordinat amb ERP', 'Assolit en el disseny', 'TO-BE amb responsables humans, tasques d’usuari i de servei, recepcions parcials, bloqueig de lots i tractament de retards.'],
  ['Definir què ha de resoldre el sistema', 'Assolit en el disseny', 'Onze històries amb criteris d’acceptació, dades necessàries i correspondència amb les tasques del procés.'],
  ['Justificar la selecció i les adaptacions', 'Assolit com a simulació', 'Dues RFP, matrius amb criteris comuns, GAP per requisit i pressupost de les adaptacions. La selecció continua condicionada al pilot.'],
  ['Disposar de material a temps i d’un estoc fiable', 'Pendent de demostrar', 'No hi ha implantació ni mesures abans/després. S’ha definit com mesurar-ho; no es declara una millora operativa aconseguida.'],
]

export const monitoring = [
  ['Lliuraments puntuals', 'Lliuraments rebuts dins de la data confirmada / lliuraments amb venciment en el període × 100.', 'Compres · revisió mensual', 'Augmentar respecte del període inicial, sense ocultar retards per canvis de data.'],
  ['Fiabilitat de l’estoc', 'Línies article-lot-ubicació sense diferència entre registre i recompte / línies recomptades × 100.', 'Magatzem · recompte setmanal de mostra', 'Augmentar; investigar cada diferència abans de donar-la per resolta.'],
  ['Temps d’autorització', 'Mediana d’hores laborables entre l’enviament de la petició completa i la decisió; retorns registrats a banda.', 'Responsable autoritzador · revisió setmanal', 'Reduir l’espera sense eliminar les aprovacions necessàries.'],
  ['Espera de qualitat', 'Mediana d’hores laborables entre la recepció física i la decisió de qualitat, diferenciant pendent i rebutjat.', 'Qualitat · revisió setmanal', 'Reduir l’espera mantenint totes les proves obligatòries.'],
  ['Compres urgents', 'Comandes marcades com a urgents per risc d’aturada / comandes emeses × 100.', 'Compres i producció · revisió mensual', 'Reduir la proporció i registrar-ne la causa.'],
]

export const lessons = [
  ['Definir el procés abans de comprar el programa', 'El treball ens ha permés concretar decisions, excepcions i dades compartides abans de seleccionar un ERP. Un flux correcte ha de preveure també devolucions, retards i recepcions parcials.'],
  ['Separar responsabilitat i automatització', 'Un carril BPMN identifica qui respon de l’activitat. El suport ERP s’expressa amb el tipus de tasca. Automatitzar un registre no trasllada la responsabilitat del departament al sistema.'],
  ['Convertir cada promesa en una prova', 'Una notificació genèrica no demostra l’avís per ordre afectada; un estat acceptat/rebutjat no demostra la conservació dels criteris de la fitxa. El detall de les HU determina el GAP.'],
  ['Comparar ofertes amb la mateixa base', 'Unificar criteris, pesos, horitzó i usuaris evita notes i costos contradictoris. Completar el GAP obliga a pressupostar controls que una configuració bàsica no garantix.'],
  ['Distingir una previsió d’un resultat', 'El ROI depén d’hipòtesis d’hores i incidències evitades. L’estalvi de temps aporta capacitat, però només es convertix en estalvi de caixa si canvia realment la despesa.'],
]

export const limitations = [
  ['Qualitat de les dades', 'No s’han importat dades reals. Cal depurar mestres, unitats, lots i saldos, i quadrar-los per article i ubicació abans de l’arrancada.'],
  ['Abast tècnic i acceptació', 'Les adaptacions són estimacions. Cal executar les onze proves, verificar permisos, aprovacions, reintents d’avisos, rendiment i accessibilitat. Les incidències crítiques impedixen acceptar el pilot.'],
  ['Interoperabilitat i costos', 'El programa comptable i la interfície concreta estan pendents d’identificar. Una integració nova o un canvi d’abast requeriria una nova estimació i revisió del límit pressupostari.'],
  ['Implantadores i retorn econòmic', 'Llevant ERP i Plana Integració són empreses fictícies. Equips, referències, SLA i tarifes són hipòtesis acadèmiques. Els beneficis del ROI no són una mesura real ni un estalvi garantit.'],
]

export const nextSteps = [
  ['Anàlisi i mostra · 2 setmanes', 'Validar responsables, llindars d’aprovació, fitxes de qualitat i dades inicials. Identificar la connexió comptable i mesurar el punt de partida dels indicadors.'],
  ['Configuració i adaptacions · 3 setmanes', 'Preparar mestres, rutes i permisos en proves. Desenvolupar els controls pressupostats i demostrar-los amb dades de mostra. Revisar l’estimació si canvia l’abast.'],
  ['Pilot i formació · 2 setmanes', 'Formar els quatre perfils, assajar migració i executar els criteris d’acceptació de les onze HU. Registrar resultats i resoldre incidències crítiques abans de l’autorització.'],
  ['Arrancada i suport inicial · 1 setmana', 'Arrancar només amb acceptació conjunta i còpia de seguretat. Reconciliar estoc i compres obertes, conservar un procediment de retorn i revisar incidències cada dia.'],
]

export const methodology = [
  ['Object Management Group (2014). BPMN 2.0.2', 'https://www.omg.org/spec/BPMN/2.0.2/', 'Referència de notació per als models AS-IS i TO-BE.'],
  ['Material docent EI1046/MT1046 · curs 2026/2027', '', 'Pràctiques 3, 4 i 5, criteris BPR del tema 4 i Treball final de pràctiques: cas d’èxit de consultoria en format web. Enunciats facilitats a l’aula; no es redistribuïxen.'],
]

export const provenance = 'Els models, les històries, el diagnòstic i la proposta són elaboració de Nexe per al cas acadèmic Ceràmica Riu Sec. Les dades del client i les ofertes són dades del cas i hipòtesis de treball, no evidència d’una implantació real. Les fonts dels fabricants sustenten la revisió funcional; no certifiquen les adaptacions pròpies ni els preus simulats.'
