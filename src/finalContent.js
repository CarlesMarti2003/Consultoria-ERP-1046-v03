export const objectives = [
  ['Conéixer el procés i els problemes', 'Assolit en el disseny', 'AS-IS de huit activitats, quatre departaments i diagnòstic de pèrdues d’informació, retards i registres duplicats.'],
  ['Proposar un procés coordinat amb ERP', 'Assolit en el disseny', 'TO-BE amb responsables humans, tasques d’usuari i de servei, recepcions parcials, bloqueig de lots i tractament de retards.'],
  ['Definir què ha de resoldre el sistema', 'Assolit en el disseny', 'Onze històries amb criteris d’acceptació, dades necessàries i correspondència amb les tasques del procés.'],
  ['Justificar la selecció i les adaptacions', 'Assolit com a simulació', 'Dues RFP, matrius amb criteris comuns, GAP per requisit i pressupost de les adaptacions. La selecció continua condicionada al pilot.'],
  ['Disposar de material a temps i d’un estoc fiable', 'Pendent de mesurar', 'Compararem els terminis de lliurament, els recomptes i les compres urgents abans i després del pilot.'],
]

export const monitoring = [
  ['Lliuraments puntuals', 'Percentatge de lliuraments rebuts en la data acordada inicialment o abans, sobre els que vencien en el període.', 'Compres, una vegada al mes', 'Augmentar la proporció de lliuraments puntuals.'],
  ['Fiabilitat de l’estoc', 'Percentatge de recomptes que coincidixen amb el registre per article, lot i ubicació.', 'Magatzem, recompte setmanal de mostra', 'Reduir les diferències entre les quantitats reals i les del sistema.'],
  ['Temps d’autorització', 'Mediana d’hores laborables entre l’enviament de la petició completa i la decisió. Els retorns es compten a banda.', 'Responsable d’aprovar, una vegada per setmana', 'Reduir l’espera i mantindre les aprovacions necessàries.'],
  ['Espera de qualitat', 'Mediana d’hores laborables des de la recepció fins a la decisió de Qualitat. Els lots pendents es compten a banda.', 'Qualitat, una vegada per setmana', 'Reduir l’espera i mantindre totes les proves obligatòries.'],
  ['Compres urgents', 'Percentatge de comandes marcades com a urgents per risc d’aturada.', 'Compres i Producció, una vegada al mes', 'Reduir les compres urgents i registrar-ne la causa.'],
]

export const lessons = [
  ['Què passa quan una entrega és parcial?', 'La part rebuda ha de passar a Qualitat mentre la resta continua pendent en la comanda. Dibuixar els dos recorreguts ens ha ajudat a definir què ha de registrar Magatzem.'],
  ['Qui és responsable del registre?', 'Magatzem confirma la quantitat i la ubicació. L’ERP actualitza l’estoc i avisa Producció. En el BPMN, la icona indica quina part s’automatitza dins del carril de Magatzem.'],
  ['Com sabem si un avís funciona?', 'Si es retarda una comanda d’argila, la prova ha de comprovar que Producció rep un avís amb les ordres afectades. Eixe detall és el que obliga a ampliar el sistema.'],
  ['Què cal comparar en les ofertes?', 'Hem fet servir el mateix nombre d’usuaris, tres anys de servei i els mateixos pesos. També hem inclòs el cost de les adaptacions que demana el procés.'],
  ['Què representa l’estalvi d’hores?', 'Les hores que es recuperen es poden dedicar a altres tasques. El ROI les valora econòmicament, però l’empresa només estalviarà diners si reduïx alguna despesa.'],
]

export const limitations = [
  ['Qualitat de les dades', 'No s’han importat dades reals. Cal depurar mestres, unitats, lots i saldos, i quadrar-los per article i ubicació abans de l’arrancada.'],
  ['Abast tècnic i acceptació', 'Les adaptacions són estimacions. Cal executar les onze proves, verificar permisos, aprovacions, reintents d’avisos, rendiment i accessibilitat. Les incidències crítiques impedixen acceptar el pilot.'],
  ['Connexió amb comptabilitat', 'Encara cal identificar el programa comptable i decidir com s’intercanviaran les dades. Si cal una integració nova, s’haurà de revisar el pressupost.'],
  ['Ofertes i estimacions', 'Llevant ERP i Plana Integració són implantadores simulades. Els equips, les tarifes i les condicions de suport formen part del cas.'],
]

export const nextSteps = [
  ['Anàlisi i preparació de dades (2 setmanes)', 'Confirmar els responsables, els permisos per aprovar compres i les fitxes de qualitat. Identificar el programa comptable i fer el primer mesurament dels indicadors.'],
  ['Configuració i adaptacions (3 setmanes)', 'Preparar articles, ubicacions i permisos en l’entorn de proves. Provar amb dades de mostra els controls inclosos en el pressupost.'],
  ['Pilot i formació (2 setmanes)', 'Formar els equips de Producció, Compres, Magatzem i Qualitat. Assajar la migració, executar les onze proves i resoldre les incidències crítiques.'],
  ['Arrancada i primer suport (1 setmana)', 'Fer una còpia de seguretat i arrancar quan els equips donen el vistiplau. Quadrar l’estoc i les compres obertes. Revisar les incidències cada dia i tindre preparat un pla de tornada si l’arrancada falla.'],
]

export const methodology = [
  ['Object Management Group (2014). BPMN 2.0.2', 'https://www.omg.org/spec/BPMN/2.0.2/', 'Referència de notació per als models AS-IS i TO-BE.'],
  ['Sergio Martínez, MundoERP. Càlcul del retorn de la inversió en un ERP', 'https://www.mundoerp.com/blog/calcular-retorno-inversion-roi-erp/', 'Lectura de referència per a la simulació del ROI. Els costos i beneficis s’han estimat per a Ceràmica Riu Sec.'],
  ['Material docent EI1046/MT1046 (2026/2027)', '', 'Enunciats de definició del procés, reenginyeria amb BPMN, selecció d’ERP i presentació del cas.'],
]

export const provenance = 'Hem consultat la documentació d’Odoo 19 i de Business Central Online per comprovar què cobrix cada producte. Els preus, l’esforç i els beneficis són estimacions per al cas de Ceràmica Riu Sec. El pilot servirà per comprovar les adaptacions amb dades de prova.'
