// Frontier Industrial / TERN-9. The shared builder injects the engine and embeds Phosphor.
import { cuts } from './frontier/cuts.mjs';
import { readFileSync } from 'node:fs';
import { sample } from './frontier/sample.mjs';

const read = (path, encoding = 'utf8') => readFileSync(new URL(path, import.meta.url), encoding);
const asset = (path, encoding) => read('../assets/art/frontier/' + path, encoding);
const raster = name => 'url("data:image/webp;base64,' + asset(name + '.webp','base64') + '")';
const faces = [
  ['Archivo', 'archivo', '600 900', '125%'],
  ['Noto Sans Thai', 'notosansthai', '400 800'],
  ['Outfit', 'outfit', '300 900'],
  ['Space Mono', 'spacemono-400', '400'],
  ['Space Mono', 'spacemono-700', '700']
];
const type = faces.map(([family,file,weight,stretch='normal']) =>
  '@font-face{font-family:"'+family+'";font-weight:'+weight+';font-stretch:'+stretch+';font-display:swap;src:url(data:font/woff2;base64,'+asset(file+'.woff2','base64')+') format("woff2")}').join('\n');
const notices = ['archivo-OFL','notosansthai-OFL','outfit-OFL','spacemono-OFL','phosphor-MIT'].map(key => asset(key+'.txt')).join('\n');
const plates = ['horizon','crawler','cabin','core','night','mina','anon','pass','basin'].map(key =>
  '  --fr-'+key+': '+raster(key)+';').join('\n');

export const frontier = {
  name: 'Frontier Industrial',
  category: 'creative',
  register: 'storytelling',
  transition: 'shutter',
  routing: {
    useWhen: 'Industrial science fiction, field expeditions and project briefings with an original world',
    fonts: 'Outfit + Archivo Expanded + Space Mono EN · Noto Sans Thai TH',
    grammar: 'ice-white equipment plates, signal yellow, blackout typography, selectable territories, operator files, mission briefs and five animated cuts',
    avoid: 'borrowed game art, lookalike characters, tilted grids, fixed menus, cursor effects or text scrambling'
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,600..900&family=Noto+Sans+Thai:wght@400..800&family=Outfit:wght@300..900&family=Space+Mono:wght@400;700&display=swap',
  decorations: [['triangle','fill'],['warning-diamond','bold']],
  icons: ['broadcast','radio','flag','globe-hemisphere-east','map-trifold','truck','gauge','users-three','identification-card','compass','clock','warning-diamond','arrows-left-right','images','battery-charging','radio','waveform','broadcast'].map(n => [n,'bold']),
  credits: 'Original fictional TERN-9 illustrations generated for this template. No game art or promotional assets.',
  slides: sample,
  css: ['skin','screens','phone','motion'].map(name => read('./frontier/'+name+'.css').replace('/* CUTS */',cuts)).join('\n'),
  script: read('./frontier/controls.js'),
  markup(html) {
    // Keep source metadata for future font refreshes. Embedded WOFF2 subsets need no connection on stage.
    return html.replace('<link rel="stylesheet" href="'+this.fonts+'">',
      '<!-- Font source: "'+this.fonts+'" -->\n<style id="frontier-media">\n'+type+'\n:root{\n'+'  --fr-peak: '+raster('peak')+';\n}\n</style>')
      // Let the cover and text parse before the remaining offline illustrations.
      .replace('</body>', () => '<style id="frontier-plates">:root{\n'+plates+'\n}\n/*\n'+notices+'\n*/\n</style>\n</body>');
  }
};
