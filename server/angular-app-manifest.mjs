
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'C:/Program Files/Git/blog_personal_angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Program%20Files/Git/blog_personal_angular"
  },
  {
    "renderMode": 2,
    "route": "/Program%20Files/Git/blog_personal_angular/about"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 13214, hash: 'b212a7165ddcb4c94aa8cc0d81b13bb13a7d7d3e63e1b65ae4d20129babbabc7', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 13733, hash: 'd232115a2bca36ab76dcd5a60ae569f1853eaea32e03ab72b3f4d8c9aa7d717c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
