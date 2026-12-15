const revisions = {
  'to-be-diagrama.svg': 'ab61421861dd',
  'to-be.bpmn': '49f7ec3e63fe',
}

export const modelUrl = (file) => import.meta.env.BASE_URL + 'models/' + file + '?v=' + (revisions[file] || '20261105-as-is-imatge-2')

