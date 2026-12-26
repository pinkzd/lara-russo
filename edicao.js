const screenPhotos=['capa.png','Lara-14-nude.webp','flash.webp','Lara-12.webp'];
let photoIndex=0;
one('.lcd').onclick=()=>{
 photoIndex=(photoIndex+1)%screenPhotos.length;
 one('.lcd img').src=screenPhotos[photoIndex];
};
one('.dial button').onclick=()=>location.hash='portfolio';
one('.menu').onclick=()=>contents.showModal();
one('.play').onclick=()=>{
 location.hash='portfolio';
 one('#portfolio video').play().catch(()=>{});
};
all('video').forEach(video=>video.addEventListener('play',()=>{
 all('video').forEach(other=>{if(other!==video)other.pause()});
}));
if(!CSS.supports('zoom','calc(100cqw / 810px)')){
 const fitCamera=()=>{
  const width=one('.cover-shell').clientWidth;
  one('.retro').style.zoom=Math.min(1,width/(innerWidth<=720?810:1200));
 };
 fitCamera();
 window.addEventListener('resize',fitCamera);
}
