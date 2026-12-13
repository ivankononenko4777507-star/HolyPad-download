'use strict';
// Hosted exclusively by this HTTPS site. No account credentials or payer data.
const checkout='https://ivankononenko4777507-star.github.io/HolyPad-download/support.html';
const service='https://yoomoney.ru/quickpay/confirm';
const recipient='4100119709823733';
const names={x64:'Windows x64',arm:'Windows ARM64',android:'Android',ios:'iPhone'};
const devices=Object.keys(names);
const params=new URLSearchParams(location.search);
const id=name=>document.getElementById(name);
const t=(ru,en)=>language==='en'?en:ru;
const releaseRoot='https://github.com/ivankononenko4777507-star/HolyPad/releases/';
const appURL='https://ivankononenko4777507-star.github.io/holybook/';
const versionPattern=/^\d{1,4}\.\d{1,4}\.\d{1,4}$/;
let version=versionPattern.test(params.get('v')||'')?params.get('v'):'1.10.09';
let language=(params.get('lang')||navigator.language).startsWith('en')?'en':'ru';
let platform=devices.includes(params.get('device'))?params.get('device'):null;
let resumed=false;
const safePage=()=>window.isSecureContext&&window.top===window.self&&location.origin+location.pathname===checkout;
function downloadURL(){
 if(platform==='ios')return appURL;
 const file=platform==='android'?'HolyPad-'+version+'.apk':platform==='arm'?'HolyPadArm.exe':'HolyPad.exe';
 return releaseRoot+'download/v'+version+'/'+file;
}
function afterTransfer(){
 const url=new URL('./',checkout);
 url.searchParams.set('device',platform);
 url.searchParams.set('lang',language);
 url.searchParams.set('v',version);
 return url.href;
}
function saveState(){
 const url=new URL(checkout);
 if(platform)url.searchParams.set('device',platform);
 url.searchParams.set('lang',language);
 url.searchParams.set('v',version);
 history.replaceState(resumed?{resume:true}:null,'',url);
}
function icon(name){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const use=document.createElementNS(s.namespaceURI,'use');
 use.setAttribute('href','#'+name);s.setAttribute('aria-hidden','true');s.append(use);return s;
}
function draw(){
 if(!safePage())return;
 document.documentElement.lang=language;
 document.title=t('Поддержать HolyPad','Support HolyPad')+(platform?' · '+names[platform]:'');
 id('lang').textContent=t('EN','RU');
 id('lang').setAttribute('aria-label',t('Switch to English','Переключить на русский'));
 id('eyebrow').textContent=t('Бесплатный песенник','Free songbook');
 id('title').textContent=platform?t('HolyPad для ','HolyPad for ')+names[platform]:t('Выберите устройство','Choose your device');
 id('switch').hidden=!platform;
 id('switch').textContent=t('Другое устройство','Change device');
 id('devices').hidden=!!platform;
 id('options').hidden=!platform||resumed;
 id('resume').hidden=!platform||!resumed;
 id('intro').textContent=!platform?t('Выберите версию, чтобы скачать HolyPad или поддержать проект.','Select your version to download HolyPad or support the project.'):
  resumed?t('Если вы уже сделали перевод, повторять его не нужно. Приложение доступно бесплатно.','If you already donated, there is no need to send another transfer. The app is free.'):
  t('HolyPad бесплатный. Если хотите поддержать проект, выберите способ и сумму перевода.','HolyPad is free. To support the project, choose a payment method and amount.');
 if(!platform){
  id('devices').replaceChildren(...devices.map(p=>{
   const b=document.createElement('button');b.type='button';b.dataset.device=p;
   b.append(icon(p==='ios'?'apple':p==='android'?'droid':'win'),names[p],icon('arrow'));
   b.onclick=()=>{platform=p;resumed=false;saveState();draw()};return b;
  }));
 }else{
  const ios=platform==='ios';
  const label=ios?t('Открыть в Safari','Open in Safari'):t('Скачать ','Download ')+(platform==='android'?'APK':'EXE');
  id('take-file').href=downloadURL();
  id('take-file').replaceChildren(icon(ios?'external':'down'),label);
  id('choice').textContent=t('Вернуться к выбору','Back to options');
  id('cardLabel').textContent=t('Банковская карта','Bank card');
  id('walletLabel').textContent=t('Кошелёк ЮMoney','YooMoney wallet');
  id('methods').setAttribute('aria-label',t('Способ перевода','Payment method'));
  const paid=ios?t('Открыть HolyPad и поддержать проект','Open HolyPad & support the project'):t('Скачать HolyPad и поддержать проект','Download HolyPad & support the project');
  for(const b of document.querySelectorAll('button[name=sum]'))b.querySelector('span').textContent=paid;
  id('free').href=downloadURL();
  id('free').querySelector('use').setAttribute('href',ios?'#external':'#down');
  id('later').textContent=t('Пока денег нет, поддержу позже.','No funds right now, I’ll support it later.');
  id('now').textContent=ios?t('Открыть сейчас','Open now'):t('Скачать сейчас','Download now');
  id('safety').textContent=t('Подтвердите перевод на yoomoney.ru. После перевода откроется страница HolyPad для ','Confirm the donation on yoomoney.ru. After the transfer, you’ll return to the HolyPad page for ')+names[platform]+'.';
  const form=id('support-form');
  form.elements.receiver.value=recipient;
  form.elements.label.value='HolyPad-'+platform;
  form.elements.successURL.value=afterTransfer();
 }
 id('warning').hidden=true;
 id('content').hidden=false;
}
function start(){
 if(!safePage())return;
 id('content').append(id('controls').content.cloneNode(true));
 const form=id('support-form');
 form.action=service;
 form.addEventListener('submit',ev=>{
  if(!safePage()||!devices.includes(platform)||resumed||
     form.action!==service||form.method!=='post'||form.target!=='_self'||
     !['100','500','800'].includes(ev.submitter?.value)||
     !['AC','PC'].includes(form.elements.paymentType.value)||
     form.elements.receiver.value!==recipient||form.elements.successURL.value!==afterTransfer()){
   ev.preventDefault();id('warning').hidden=false;return;
  }
  // Returning via Back can also mean cancellation. Don't state that a transfer succeeded.
  try{history.replaceState({resume:true},'')}catch{}
 });
 window.addEventListener('pageshow',()=>{
  if(history.state?.resume&&platform){resumed=true;draw()}
 });
 id('lang').onclick=()=>{language=t('en','ru');saveState();draw()};
 id('switch').onclick=()=>{platform=null;resumed=false;saveState();draw()};
 id('choice').onclick=()=>{resumed=false;saveState();draw()};
 resumed=!!history.state?.resume;
 draw();
 // Direct visits without a version use the most recent complete release if available.
 if(!versionPattern.test(params.get('v')||'')){
  fetch('https://api.github.com/repos/ivankononenko4777507-star/HolyPad/releases/latest',{credentials:'omit'})
  .then(r=>r.ok?r.json():null).then(r=>{
   const v=r?.tag_name?.slice(1);
   if(!versionPattern.test(v||'')||r.tag_name!=='v'+v||r.draft||r.prerelease||resumed||history.state?.resume)return;
   if(!['HolyPad.exe','HolyPadArm.exe','HolyPad-'+v+'.apk'].every(n=>r.assets?.some(a=>a.name===n&&a.state==='uploaded')))return;
   if(v.localeCompare(version,'en',{numeric:true})>0){version=v;saveState();draw()}
  }).catch(()=>{});
 }
}
start();
