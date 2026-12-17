// Los artículos del blog vienen de Google Sheets (ver src/data/blogSheet.js).
// blog.generated.js es la copia guardada en la última construcción de la web;
// en el navegador se actualiza sola con useArticulos().
export { articulosBase as articulos } from './blog.generated.js'
