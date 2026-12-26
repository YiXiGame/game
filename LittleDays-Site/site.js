const grid=$('#grid'),search=$('input'),modal=$('dialog'),video=$('video');
let filter=5,onlySaved=false,visible=[],queue=[],current;
const saved=new Set(read('saved',[]));

const key=i=>i<30?String(i+1).padStart(2,'0'):'p'+(lang+1)+'-0'+(i-29);
const nameOf=i=>titles[i][lang+1];
// All, previews, town life, home, cats, style, jobs. Keep catalog IDs stable.
const categoryOrder=[5,6,11,8,7,9,10];
const videoOrder=categoryOrder.slice(1).flatMap(category=>
 titles.flatMap(([id],index)=>Number(id)===category?[index]:[])
);
function render(){
 const q=search.value.trim().toLocaleLowerCase();
 $('#fav').setAttribute('aria-pressed',onlySaved);
 $('nav').replaceChildren();
 for(const [position,n] of categoryOrder.entries()){
 const b=document.createElement('button');b.textContent=t[n];b.setAttribute('aria-pressed',filter===n);b.onclick=()=>{filter=n;render();$('nav').children[position].focus({preventScroll:true})};$('nav').append(b)
 }
 visible=videoOrder.filter(i=>(!onlySaved||saved.has(i))&&(filter===5||filter==titles[i][0])&&(nameOf(i)+' '+t[titles[i][0]]+' '+titles[i][1]).toLocaleLowerCase().includes(q));
 $('#count').textContent=visible.length;grid.replaceChildren();
 if(!visible.length)grid.innerHTML='<p>'+t[onlySaved&&!saved.size?22:13]+'</p>';
 for(const i of visible){
 const id=key(i),s=durations[id],item=document.createElement('article');
 item.innerHTML='<button class="card"><span class="frame"><img alt="" loading="lazy" src="posters/'+id+'.jpg"><span class="duration">'+icon('play')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+'</span></span>'+nameOf(i)+'<small>'+t[titles[i][0]]+(lang&&i<30?' · '+t[19]:'')+'</small></button><button class="save">'+icon('heart')+'</button>';
 item.firstChild.onclick=()=>openClip(i,visible);
 const heart=item.lastChild;
 function sync(){heart.setAttribute('aria-pressed',saved.has(i));heart.setAttribute('aria-label',t[saved.has(i)?15:14]+' '+nameOf(i))}
 sync();heart.onclick=()=>{saved.has(i)?saved.delete(i):saved.add(i);write('saved',[...saved]);if(onlySaved)render();else sync()};
 grid.append(item)
 }
}
function localize(){
 applyLanguage();search.value="";document.title=t[0]+' · '+t[3];
 const [label,headline,...paragraphs]=stories[lang];
 $('.story .eyebrow').textContent=label;
 $('#story-title').textContent=headline;
 $('.to-library').textContent=t[3]+' ↓';
 $('.story-copy').replaceChildren(...paragraphs.map(text=>{
   const p=document.createElement('p');
   p.textContent=text;
   return p;
 }));
 const [title,sub]=t[0].split(/[:：] */);$('h1').innerHTML=title+'<small>'+sub+'</small>';
 $('.intro p').textContent=t[1];$('#watch b').textContent=t[2];$('#library h2').textContent=t[3];$('#fav b').textContent=t[4];search.placeholder=t[12];search.setAttribute('aria-label',t[12]);
 ['prev','next','close'].forEach((k,i)=>$('#'+k).setAttribute('aria-label',t[16+i]));render()
}
function openClip(i,list){
 queue=list;current=i;$('#now').textContent=nameOf(i);$('#fallback').hidden=true;
 const index=list.indexOf(i), next=list[(index+1)%list.length];
 const seconds=durations[key(i)];
 $('#clip-meta').textContent=[t[titles[i][0]],lang&&i<30?t[19]:'',Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')].filter(Boolean).join(' · ');
 $('#description').replaceChildren(...descriptions[i][lang].split(/\n+/).map(text=>{
  const paragraph=document.createElement('p');
  paragraph.textContent=text;
  return paragraph;
 }));
 $('#position').textContent=(index+1)+' / '+list.length;
 $('#peek img').src='posters/'+key(next)+'.jpg';
 $('#peek small').textContent=t[17];
 $('#peek b').textContent=nameOf(next);
 $('#peek').hidden=$('#prev').disabled=$('#next').disabled=list.length<2;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('.notes').scrollTop=0;
 video.poster='posters/'+key(i)+'.jpg';video.src='videos/'+key(i)+'.mp4';$('#fallback').href=video.src;video.play().catch(()=>{})
}
function skip(d){openClip(queue[(queue.indexOf(current)+d+queue.length)%queue.length],queue)}
video.onerror=()=>{if(video.hasAttribute('src'))$('#fallback').hidden=false};
$('#peek').onclick=()=>skip(1);
$('#prev').onclick=()=>skip(-1);$('#next').onclick=()=>skip(1);
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{video.pause();video.removeAttribute('src');video.load()};
$('#watch').onclick=()=>openClip(30,[30,31,32]);
search.oninput=render;
$('#fav').onclick=()=>{onlySaved=!onlySaved;filter=5;search.value='';render()};
localize();