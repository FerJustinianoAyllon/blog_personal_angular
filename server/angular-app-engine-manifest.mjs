
export default {
  basePath: 'https://FerJustinianoAyllon.github.io/blog_personal',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
