// Título PT, título EN, arquivo de vídeo (ex.: "looks.mp4"), capa e enquadramento.
const clips=[
 ["Look esportivo","Activewear","","a3694244",1,"50% 60%"],
 ["Animal print","Animal print","","d3059d5c",1,"50% 50%"],
 ["Jeans e bordô","Denim & burgundy","","70487cd1",1,"30% 50%"],
 ["Luz natural","Natural light","","35549127",1,"54% 50%"],
 ["Delineado gráfico","Graphic eyeliner","","4e94e972",1.4,"50% 36%"],
 ["Mix de pulseiras","Bracelet stack","","f2064cb2",1.6,"60% 50%"],
 ["Argolas","Hoop earrings","","70487cd1",1.8,"24% 25%"],
 ["Batom vermelho","Red lipstick","","63bbcca6",1.55,"50% 48%"]
];const strips = document.querySelectorAll(".strip");
const note = document.querySelector("#note");
if (clips.every(clip=>clip[2])) note.hidden=true;
else if (clips.some(clip=>clip[2])) {
 note.textContent="Espaços sem vídeo exibem fotos";
 note.dataset.en="Slots without videos show photos";
}
clips.forEach(([ptTitle,enTitle,src,file,zoom,pos],i)=>{
 const figure=document.createElement("figure");
 const caption=document.createElement("figcaption");
 caption.id="clip-"+i;
 caption.textContent=ptTitle;
 caption.dataset.en=enTitle;
 const frame=document.createElement(src?"video":"div");
 frame.className="frame";
 if(src){
  frame.controls=true;
  frame.playsInline=true;
  frame.preload="none"; frame.poster=file+".jpg";
  frame.setAttribute("aria-labelledby",caption.id);
  frame.onplay=()=>document.querySelectorAll(".strip video").forEach(other=>{
   if(other!==frame) other.pause();
  });
  frame.src=src;
 }else{
  const image=document.createElement("img");
  image.loading="lazy";
  image.src=file+".jpg";
  image.alt="";
  image.style.cssText="object-position:"+pos+";transform:scale("+zoom+");transform-origin:"+pos;
  frame.append(image); }
 figure.append(frame,caption);
 strips[i<3?0:1].append(figure);
});


