'use strict';
// A single 24-unit ink drawing for each HUD badge or speech bubble.
const badgeArt = {
  clock:'<circle cx="12" cy="12" r="10" fill="#fffaf0"/><path d="M12 5v7l5 3" stroke-width="2.6"/><path d="M5 10q1-4 4-5" stroke="#6bbcf0"/>',
  shirt:'<path fill="#38c6b1" d="M8 3q4 5 8 0l7 4-3 6-3-2v10H7V11l-3 2-3-6Z"/><path d="M5 8l2-1m3 3v6" stroke="#bafbed"/>',
  star:'<path fill="#ffda40" d="M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/><path d="M11 10l1-2" stroke="white"/>',
  emptyStar:'<path fill="#fffaf0" d="M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/>',
  pause:'<rect x="4" y="3" width="6" height="18" rx="2" fill="#fffaf0"/><rect x="14" y="3" width="6" height="18" rx="2" fill="#fffaf0"/>',
  sound:'<path fill="#fffaf0" d="M2 8h5l6-5v18l-6-5H2Z"/><path stroke="#bafbed" d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  muted:'<path fill="#fffaf0" d="M2 8h5l6-5v18l-6-5H2Z"/><path stroke="#ffac94" stroke-width="2.6" d="M16 9l6 6m0-6-6 6"/>',

  apple:'<path d="M12 8Q0 3 3 15t9 6q8 4 9-7t-9-6Z" fill="#fb6458"/><path d="M12 8L10 2m2 5q0-6 7-5-1 6-7 5" fill="#87cf54"/><path d="M7 11l-1 3" stroke="white"/>',
  drink:'<path d="M5 8h14l-2 14H7Z" fill="#ff9853"/><path d="M3 8h18M13 8l2-6h5"/><path d="M9 12l.5 4" stroke="white"/>',
  crayon:'<path d="M2 22l2-8L16 2q6-1 6 6L10 20Z" fill="#ffcc5e"/><path d="M4 14l6 6 9-9-6-6Z" fill="#68c7ba"/><path d="M9 12l3-3" stroke="white"/>',
  sock:'<path fill="#ff80af" d="M5 3h10v10h3a4.5 4.5 0 0 1 0 9H9q-4 0-4-5Z"/><path fill="#fffaf0" d="M4 2h12v5H4Z"/><path d="M8 10v4" stroke="white"/>',
  why:'<path d="M6 8a6 6 0 1 1 9 5q-3 1-3 3M12 21v-.1" stroke-width="5"/><path d="M6 8a6 6 0 1 1 9 5q-3 1-3 3M12 21v-.1" stroke="#ee668a" stroke-width="2"/>',
  block:'<path fill="#f36457" d="M2 7h20v13H2Z"/><path d="M5 7V3h5v4m4 0V3h5v4" fill="#ff9d80"/><path d="M5 11h10" stroke="#ffd4bc"/>',
  die:'<rect x="3" y="3" width="18" height="18" rx="4" fill="#70cafa"/><path d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1" stroke-width="3"/><path d="M6 5h9" stroke="white" stroke-width="1"/>',
  plaster:'<g transform="rotate(-42 12 12)"><rect x="0" y="7" width="24" height="10" rx="5" fill="#eda565"/><rect x="8" y="8" width="8" height="8" rx="2" fill="#fffaf0"/><path d="M4 12h.1m16 0h.1"/></g>',
  jump:'<circle cx="12" cy="5" r="3" fill="#ffcc94"/><path d="M2 6l6 5h8l6-5M9 16l-5 5m11-5 5 5" stroke-width="3"/><path d="M8 10h8l1 7H7Z" fill="#ed6799"/>',
  book:'<path fill="#fffaf0" d="M2 4q6-1 10 3 4-4 10-3v15q-6-1-10 2-4-3-10-2ZM12 7v14"/><path d="M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1" stroke="#46aabd"/>',
  bottle:'<path d="M8 9V6l2-1V3a2 2 0 0 1 4 0v2l2 1v3Z" fill="#ffc365"/><rect x="6" y="9" width="12" height="13" rx="3" fill="#fffaf0"/><path d="M6 10h12" stroke="#62b8e4" stroke-width="3"/><path d="M14 15h3m-3 4h3"/>',
  diaper:'<path d="M2 5h20v5q-1 9-10 10Q3 19 2 10Z" fill="white"/><path d="M2 10h4m12 0h4M5 16l4-3m10 3-4-3" stroke="#65bde3"/><path d="M2 7h20"/>',
  hug:'<path fill="#f37096" d="M12 21Q-4 11 4 5q4-3 8 2 4-5 8-2 8 6-8 16Z"/><path d="M6 9l1-1" stroke="white"/>',
  teddy:'<g fill="#c48b51"><circle cx="5" cy="6" r="4"/><circle cx="19" cy="6" r="4"/><circle cx="12" cy="13" r="9"/></g><ellipse cx="12" cy="16" rx="5" ry="4" fill="#ffdfb4"/><path d="M8 11h.2M16 11h.2M11 15h2" stroke-width="2.4"/>',
  help:'<path d="M6 13l4-5 2-6q5 0 3 7h5q4 0 0 10l-2 2H6Z" fill="#ffcb91"/><rect x="2" y="11" width="5" height="11" rx="1" fill="#44beac"/><path d="M12 12h5" stroke="white"/>',
};

function faceArt(color, expression){
  return '<circle cx="12" cy="12" r="10" fill="'+color+'"/><path d="M6 7l2-1" stroke="#fffaf0"/>'+expression;
}
badgeArt.calm=faceArt('#ffda63','<path d="M6 10q2 3 4 0m4 0q2 3 4 0M9 15q3 4 6 0"/>');
badgeArt.tense=faceArt('#ffb647','<path d="M8 9v1m8-1v1" stroke-width="3"/><rect x="7" y="14" width="10" height="4" rx="2" fill="white"/>');
badgeArt.dizzy=faceArt('#ff936d','<path d="M6 8l4 4m0-4-4 4m8-4 4 4m0-4-4 4M9 17q3-4 6 0"/>');
badgeArt.cry=faceArt('#ff755f','<path d="M6 11l4-2m4 0 4 2M8 18q4-7 8 0Z" fill="#742d34"/><path d="M6 14v2m12-2v2" stroke="#baeeff" stroke-width="3"/>');
badgeArt.cheeky=faceArt('#c393ed','<path d="M6 8l4 3m4 0 4-3M8 15q5 5 8-1"/>');

function iconSvg(name){
  return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#4a3426" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+badgeArt[name]+'</svg>';
}
function setIcon(id,name){
  const el=document.querySelector(id);
  if(el.dataset.icon===name)return;
  el.innerHTML=iconSvg(name);
  el.dataset.icon=name;
}
const bubbleImages={};
function bubbleIcon(name,x,y){
  if(!bubbleImages[name]){
    const image=new Image();
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(iconSvg(name));
    bubbleImages[name]=image;
  }
  const image=bubbleImages[name];
  if(image.complete&&image.naturalWidth)ctx.drawImage(image,x-1.55,y-1.55,3.1,3.1);
}
