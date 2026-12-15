const revisions = {
  'to-be-diagrama.svg': 'ab61421861dd',
}

export const modelUrl = (file) => import.meta.env.BASE_URL + 'models/' + file + '?v=' + (revisions[file] || '20261105-as-is-imatge-2')

