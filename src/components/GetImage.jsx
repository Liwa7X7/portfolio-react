export const getImage = (name) => {
  return new URL(`/src/assets/images/projects/${name}`, import.meta.url).href
}
