const all = selector => [...document.querySelectorAll(selector)];
const form = document.querySelector('form');
const output = form.querySelector('output');
let english=false;
all('[data-en]').forEach(el=>el.dataset.pt=el.textContent);
all('[data-label]').forEach(el=>el.dataset.original=el.getAttribute('aria-label'));
function language(lang){
 english=lang==='en';
 document.documentElement.lang=english?'en':'pt-BR';
 all('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
 all('[data-label]').forEach(el=>el.setAttribute('aria-label',english?el.dataset.label:el.dataset.original));
 all('header button').forEach(el=>el.setAttribute('aria-pressed',el.id===lang));
 output.textContent='';

}
all('header button').forEach(el=>el.onclick=()=>language(el.id));
language('pt');
form.onsubmit=async event=>{
 event.preventDefault();
 const brief=all('form label').filter(label=>label.lastElementChild.value.trim()).map(label=>label.querySelector('span').textContent+': '+label.lastElementChild.value.trim()).join('\n');
 if(event.submitter?.value!=='copy'){
  const intro=english?'Hi Lara! Here is my project brief.':'Oi, Lara! Tenho uma proposta de projeto.';
  window.open(document.querySelector('.social a').href+'?text='+encodeURIComponent(intro+'\n\n'+brief),'_blank','noopener');
  return;
 }
 try{
 await navigator.clipboard.writeText(brief);
 output.textContent=english?'Copied. Paste into your message to Lara.':'Proposta copiada. Cole na sua mensagem para Lara.';
 }catch{
 const field=document.createElement('textarea');
 field.readOnly=true;
 field.value=brief;
 output.textContent=english?'Select and copy the brief below.':'Selecione e copie a proposta abaixo.';
 output.append(field);
 field.select();
 }
};
function openExample(){
 const example=document.getElementById(location.hash.slice(1));
 if(example?.matches('article details')) example.open=true;
}
window.addEventListener('hashchange',openExample);
openExample();
all('article details a').forEach(link=>link.onclick=()=>{
 const field=form.querySelector('textarea');
 const title=link.parentElement.querySelector('summary').textContent;
 if(!field.value.split('\n').includes(title)) field.value+=(field.value?'\n':'')+title+'\n';
 output.textContent='';
});
