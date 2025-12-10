export const getImage = (fileName) => {
  return new URL(`../assets/images/Vigilance_pic/${fileName}`, import.meta.url).href
}
