
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/pongal-greetings/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/pongal-greetings"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 457, hash: '77ff4bf206b9272a9c09a520e055b04e3238463a726ae0c6f7173c626c4ee3d4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 970, hash: '0f8bb74d89b8cf1e90808f4c4a0531202d82d4153186bb5b2588dc0f8cebbbb6', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 8701, hash: 'd628a0a298bd5f8fd77743ececc38ef5d2d937c8020cd6a588674b878343c4f3', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
