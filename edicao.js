let page=0;
const features=[4,2,5,0,3,1];
const names=['Beauty','Makeup','Styling','Denim','Portrait','Animal print'];
function flip(step){
 page=(page+step+features.length)%features.length;
 const image=one('#openCover img');
 image.src=gallery[features[page]].src;
 one('#story').textContent=names[page];
 if(motion.matches)image.animate([{opacity:.4,transform:'translateX('+step*12+'%)'},{opacity:1,transform:'none'}],{duration:320});
}
one('#back').onclick=()=>flip(-1);
one('#forward').onclick=()=>flip(1);
one('#openCover').onclick=()=>showPhoto(features[page]);
