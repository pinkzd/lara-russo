const one = selector => document.querySelector(selector);
const contents = one('#contents');
const viewer = one('#viewer');
const indexButton = one('#indexButton');
const chapters = [
 ['top','Capa','Cover'],['sobre','Sobre Lara','About Lara'],['ugc','O que é UGC?','What is UGC?'],
 ['portfolio','Vídeos','Videos'],['fotos','Fotografia','Photography'],['formatos','Formatos','Formats'],
 ['servicos','Serviços','Services'],['contato','Contato','Contact']
];
const number = n => String(n).padStart(2,'0');
chapters.forEach(([id,pt,en],i)=>{
 const section=one('#'+id);
 const link=document.createElement('a');
 link.href='#'+id;
 link.dataset.pt=pt;
 link.dataset.en=en;
 link.textContent=pt;
 link.dataset.page=number(i);
 link.onclick=()=>contents.close();
 contents.querySelector('nav').append(link);
 if(i){
  const marker=document.createElement('span');
  marker.className='folio-number';
  marker.textContent=number(i)+' / 07';
  marker.setAttribute('aria-hidden','true');
  section.prepend(marker);
 }
});
indexButton.onclick=()=>contents.showModal();
for(const dialog of [viewer,contents]){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.addEventListener('toggle',()=>{if(dialog.open) all('video').forEach(v=>v.pause())});
}

const titles=[
 ['Bordô e jeans','Burgundy and denim'],['Corset e animal print','Corset and animal print'],
 ['Delineado gráfico','Graphic eyeliner'],['Retrato na poltrona','Chair portrait'],
 ['Detalhes em turquesa','Turquoise details'],['Luz e sombra','Light and shadow']
];
const gallery=all('.photos img');
let current=0;
function showPhoto(index){
 current=(index+gallery.length)%gallery.length;
 const photo=gallery[current];
 const target=viewer.querySelector('img');
 target.src=photo.src;
 target.alt=titles[current][+english];
 viewer.querySelector('span').textContent=number(current+1)+' / '+number(gallery.length)+' — '+target.alt;
 if(!viewer.open)viewer.showModal();
}
gallery.forEach((photo,i)=>{
 const button=document.createElement('button');
 button.className='zoom';
 button.setAttribute('aria-haspopup','dialog');
 button.dataset.original='Ampliar '+titles[i][0];
 button.dataset.label='Enlarge '+titles[i][1];
 button.setAttribute('aria-label',button.dataset.original);
 button.onclick=()=>showPhoto(i);
 photo.replaceWith(button);
 button.append(photo);
});
all('.selected nav a').forEach(link=>{
 const i=gallery.findIndex(photo=>photo.src===link.querySelector('img').src);
 link.href='#fotos';
 link.setAttribute('aria-haspopup','dialog');
 link.onclick=e=>{e.preventDefault();showPhoto(i)};
});
one('#prev').onclick=()=>showPhoto(current-1);
one('#next').onclick=()=>showPhoto(current+1);
viewer.onkeydown=e=>{
 if(e.key==='ArrowRight')showPhoto(current+1);
 if(e.key==='ArrowLeft')showPhoto(current-1);
};
let start;
viewer.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
viewer.ontouchend=e=>{
 if(!start)return;
 const dx=start.clientX-e.changedTouches[0].clientX;
 if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY))showPhoto(current+Math.sign(dx));
 start=null;
};

const motion=matchMedia('(prefers-reduced-motion: no-preference)');
if('IntersectionObserver' in window && motion.matches){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('arrive');
    observer.unobserve(entry.target);
   }
  });
 });
 all('main h2,.photos,.strip,.spread>img,.contact-photo').forEach(el=>observer.observe(el));
}
const progressBar=one('#progress');
const portrait=one('.portrait');
function updateScroll(){
 const range=document.documentElement.scrollHeight-innerHeight;
 progressBar.style.transform='scaleX('+(range>0?scrollY/range:0)+')';
 indexButton.classList.toggle('visible',scrollY>innerHeight*.48);
 portrait.style.translate=motion.matches?'0 '+Math.min(26,scrollY*.06)+'px':'none';
}
window.addEventListener('scroll',updateScroll,{passive:true});
window.addEventListener('resize',updateScroll);
motion.addEventListener('change',updateScroll);
updateScroll();
