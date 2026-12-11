const types = ['text','email','tel','url','search','password','number','date','time','month','week','datetime-local','color','range','file','checkbox','radio','button','reset','submit','image','hidden'];
const modes = ['text','decimal','numeric','tel','search','email','url','none'];
const hints = ['enter','done','go','next','previous','search','send'];
const byId = id => document.getElementById(id);
function field(type, mode, hint) {
  const el = document.createElement('input');
  for (const [key,value] of Object.entries({type,inputmode:mode,enterkeyhint:hint})) if(value) el.setAttribute(key,value);
  el.placeholder = ({email:'name@example.org',tel:'+7 900 000-00-00',url:'https://example.org',number:'42',search:'Поисковый запрос'})[type || mode] || 'Введите значение';
  if(type === 'button') el.value = 'Кнопка';
  if(type === 'image') el.alt = 'Кнопка-изображение';
  return el;
}
function sample(group,type,mode,hint) {
  const el = field(type,mode,hint), label = document.createElement('label'), code = document.createElement('code');
  code.textContent = ['type','inputmode','enterkeyhint'].filter(a=>el.hasAttribute(a)).map(a=>`${a}="${el.getAttribute(a)}"`).join(' ');
  label.append(code,el); byId(group).append(label);
}
for(const t of types) sample('types',t);
for(const m of modes) sample('modes','',m);
sample('pairs','text','numeric','next'); sample('pairs','number','decimal','done'); sample('pairs','search','search','search'); sample('pairs','email','email','send');
function refresh(){
  const el = field(byId('type').value,byId('mode').value,byId('hint').value);
  byId('preview').replaceChildren('Пробное поле',el); byId('markup').textContent = el.outerHTML;
}
for(const [id,values] of [['type',types],['mode',modes],['hint',hints]]){
  const select = byId(id); select.add(new Option('Без атрибута',''));
  for(const value of values) select.add(new Option(value,value));
  select.addEventListener('change',refresh);
}
refresh();
