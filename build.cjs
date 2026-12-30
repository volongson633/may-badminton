const fs = require('node:fs');
const read = path => fs.readFileSync(path,'utf8');
const app = read('app.js');
const data = name => 'data:image/webp;base64,' + fs.readFileSync('images/'+name+'.webp','base64');
const embed = text => text.replace(/images\/([\w-]+)\.webp/g, (_,name)=>data(name));
// Reuse the store's card renderers for viewers without JavaScript.
function section(start,end) {
  const a=app.indexOf(start), b=app.indexOf(end,a);
  if(a<0 || b<0) throw Error(start);
  return app.slice(a,b);
}
const snapshot = new Function(
  section('const products','const $') +
  section('const categories','function show') +
  section('function dealCard','function moveOffers') +
  section('function likeButton','function render') +
  section('const featured','const start') +
  "return {items:products.map((_,i)=>card(i)).join(''),offers:featured.map(dealCard).join('')}"
)();
const assets=Object.fromEntries(fs.readdirSync('images').filter(f=>f.endsWith('.webp')).map(f=>f.slice(0,-5)).map(name=>[name,data(name)]));
const js=app.replace(/const file = .*?;/,()=> 'const assets='+JSON.stringify(assets)+';const file=name=>assets[name];');
const html=embed(read('template.html')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replace('<script src="app.js" defer></script>','')
  .replace('id="offers">',()=> 'id="offers">'+snapshot.offers)
  .replace('id="items" aria-live="polite">',()=> 'id="items" aria-live="polite">'+snapshot.items))
  .replace('</body>',()=>'<script>'+js+'</script></body>');
if ((html.match(/<img /g)||[]).length<25) throw Error('Missing images');
for(const f of ['index.html','VL_SON_Badminton.html']) fs.writeFileSync(f,html);
