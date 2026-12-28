const $=s=>document.querySelector(s), select=$('select');
const paths={globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',play:'M6 4v16l13-8Z',heart:'M12 21 3.5 12C-2 5 7 0 12 6 17 0 26 5 20.5 12Z',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5 5 19'};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
function read(k,d){try{return JSON.parse(localStorage.getItem('littleDays.'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('littleDays.'+k,JSON.stringify(v))}catch{}}
const locale=navigator.language.toLowerCase(), auto=locale.startsWith('zh')?(/tw|hk|mo|hant/.test(locale)?2:1):Math.max(0,codes.findIndex(c=>c.startsWith(locale.slice(0,2))));
let lang=read('language',auto),t;
if(!Number.isInteger(lang)||!languages[lang])lang=auto;
languages.forEach((s,i)=>select.add(new Option(s,i)));
const linkTexts=[
 ['Privacy Policy','Terms of Use','Support','Home'],
 ['隐私政策','使用条款','技术支持','首页'],
 ['隱私政策','使用條款','技術支援','首頁'],
 ['プライバシーポリシー','利用規約','サポート','ホーム'],
 ['개인정보 처리방침','이용약관','고객 지원','홈'],
 ['Политика конфиденциальности','Условия использования','Поддержка','Главная']
];
function applyLanguage(){
 select.value=lang;t=strings[lang];document.documentElement.lang=codes[lang];
 $('#name').textContent=t[0];$('#top').textContent=t[20]+' ↑';
 document.querySelectorAll('.badge img').forEach(el=>el.src='images/'+codes[lang]+'.svg');
 document.querySelectorAll('[data-link]').forEach(el=>el.textContent=linkTexts[lang][el.dataset.link]);
}
select.onchange=()=>{lang=+select.value;write('language',lang);localize()};

// The launch instant is shared across all locales, including tabs left open overnight.
const storeLaunch=Date.parse('2027-01-01T00:00:00+08:00');
const storeURL='https://apps.apple.com/app/id6851481330';
const comingSoon=[
 'Not yet available on the App Store. Stay tuned!',
 '还未上架，敬请期待！',
 '尚未上架，敬請期待！',
 '近日配信予定です。お楽しみに！',
 '아직 출시되지 않았어요. 조금만 기다려 주세요!',
 'Игра скоро появится в App Store. Следите за новостями!'
];
const badges=document.querySelectorAll('a.badge');
function syncStore(){
 const live=Date.now()>=storeLaunch;
 for(const a of badges){
  if(live){
   a.href=storeURL;
   a.removeAttribute('role');
   a.removeAttribute('tabindex');
  }else{
   a.removeAttribute('href');
   a.setAttribute('role','button');
   a.tabIndex=0;
  }
 }
 return live;
}
for(const a of badges){
 a.addEventListener('click',e=>{
  if(syncStore())return;
  e.preventDefault();
  window.alert(comingSoon[lang]);
 });
 a.addEventListener('keydown',e=>{
  if(!a.hasAttribute('href')&&(e.key==='Enter'||e.key===' ')){
   e.preventDefault();
   a.click();
  }
 });
}
function scheduleStore(){
 if(!syncStore())setTimeout(scheduleStore,Math.min(86400000,Math.max(1,storeLaunch-Date.now())));
}
scheduleStore();
window.addEventListener('pageshow',syncStore);
document.addEventListener('visibilitychange',syncStore);
