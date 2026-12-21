import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = name => fs.readFileSync(new URL('../'+name, import.meta.url), 'utf8');
const home = read('index.html');
const page = read('web.html');
const config = JSON.parse(read('vercel.json'));
const build = read('scripts/build-public.mjs');
test('Cósmica Web replaces BOX in the public offer, without changing support or app links', () => {
  for (const file of ['index.html','planes.html','serviciotecnico.html','template-cobertura.html']) {
    const html = read(file);
    assert.match(html, /href="\/web">Cósmica Web/);
    assert.doesNotMatch(html,/href="\/box(?:["/])|Cósmica BOX/);
  }
  assert.match(home,/id="cosmica-web"/);
  assert.match(home,/Desde \$89\.900/);
  assert.match(home,/https:\/\/app\.cosmica\.ar\//);
  assert.match(home,/href="\/asistencia.html"/);
});
test('offer uses agreed prices, scope and official contact', () => {
  for (const token of ['$89.900','$119.900','$169.900','$14.900','primeros 3 clientes','.com.ar disponible','Renovaciones','50% de anticipo','sin carrito','nombre del cliente']) assert.ok(page.includes(token),token);
  assert.match(page,/rel="canonical" href="https:\/\/www\.cosmica\.ar\/web"/);
  assert.match(page,/\/brand\/official\/cosmica-logo-dark\.png/);
  assert.match(page,/https:\/\/wa\.me\/5493883298736\?text=/);
  assert.doesNotMatch(page,/mpago\.la/);
});
test('three demos are navigable, illustrative and not indexed', () => {
  for(const name of ['gastronomia','estetica','profesionales']){
    const route='/web/'+name+'.html';
    const demo=read(route.slice(1));
    assert.ok(page.includes('href="'+route+'"'));
    assert.match(demo,/name="robots" content="noindex"/);
    assert.match(demo,/Demostración ficticia/);
    assert.match(demo,/href="\/web#demos"/);
    assert.doesNotMatch(demo,/https:\/\/wa\.me\//);
    assert.ok(build.includes(route.slice(1)));
  }
});
test('legacy routes redirect; BOX files are excluded from public artifacts and sitemap generation',()=>{
  assert.ok(config.rewrites.some(x=>x.source==='/web'&&x.destination==='/web.html'));
  assert.ok(!config.rewrites.some(x=>x.source.startsWith('/box')));
  for(const route of ['/box','/box/:path*','/box.html','/calendarios-2027.html','/stickers-preview.html','/stickers-ia.html']) assert.ok(config.redirects.some(x=>x.source===route&&x.destination==='/web'&&x.permanent));
  const list=build.match(/const pages = \[[^\n]+/)[0];
  assert.doesNotMatch(list,/box\.html|stickers|calendarios/);
  assert.match(read('generar-provincias.js'),/\['\/web','0\.9'/);
  assert.doesNotMatch(read('generar-provincias.js'),/\['\/box/);
});
test('plan selector sets the WhatsApp message',()=>{
  const handlers={};
  const select={value:'Web Express',addEventListener(name,fn){handlers[name]=fn;}};
  const contact={href:''};
  const links=['Web Express','Web Profesional','Web Care'].map(plan=>({dataset:{plan},addEventListener(name,fn){this.click=fn;}}));
  const document={getElementById:id=>id==='plan-select'?select:contact,querySelectorAll:()=>links};
  vm.runInNewContext(read('marketing/web/main.js'),{document,encodeURIComponent});
  assert.match(decodeURIComponent(contact.href),/Web Express/);
  links[1].click();
  assert.match(decodeURIComponent(contact.href),/Web Profesional/);
  select.value='Otro proyecto';handlers.change();
  assert.match(decodeURIComponent(contact.href),/Otro proyecto/);
});
