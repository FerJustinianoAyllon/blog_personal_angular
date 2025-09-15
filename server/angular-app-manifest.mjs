
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://FerJustinianoAyllon.github.io/blog_personal/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/blog_personal"
  },
  {
    "renderMode": 2,
    "route": "/blog_personal/about"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 13223, hash: 'c5fdb1174321168d827e47cbd7bfa25fba5d2db5855216b8c9ad39764563d5e9', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 13742, hash: '1c4b3e7dc6d07aeba3564ebc3f6314f1ba5d82e12fd2a48869c9504175955045', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'about/index.html': {size: 15420, hash: 'cd89dc19c4ab51984d15e3c69f4eedcbdda2d0297bd38a7f77e0b5b7c5c1d864', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'index.html': {size: 24546, hash: '50628da71fc078c22e6099b1d09b42846800ceb765998db7b18c31063fa66411', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
