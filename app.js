import {models,colors,fields} from './models.js?v=20261202-kit';
import {marks,bells,decalOptions,bellOptions,svgMark,svgBell} from './options.js';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[c]);
const params=new URLSearchParams(location.search);
const hasModel=s=>Object.hasOwn(models,s);
let id=hasModel(params.get('bike'))?params.get('bike'):'trek';
const key='kidsbike:config:1';
const bellKey=value=>value===true||value==='1'?'brass':value===false||value==='0'?'none':value;
const markName=k=>k==='none'?'不貼標':k==='custom'?'自訂文字':marks[k][0];
const bellName=k=>k==='none'?'不裝鈴鐺':bells[k].name;
let cached={};try{cached=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
function validConfig(model,raw={}){
 const d={...models[model].defaults,custom:''};
 for(const field of Object.keys(fields))if(/^#[0-9a-f]{6}$/i.test(raw[field]||''))d[field]=raw[field].toLowerCase();
 if(decalOptions.includes(raw.decal))d.decal=raw.decal;
 if(typeof raw.training==='boolean')d.training=raw.training;
 if(bellOptions.includes(bellKey(raw.bell)))d.bell=bellKey(raw.bell);
 if(typeof raw.custom==='string')d.custom=raw.custom.slice(0,12);
 return d;
}
const fromParams={};for(const f of Object.keys(fields))if(params.has(f))fromParams[f]='#'+params.get(f);
for(const f of ['decal','custom'])if(params.has(f))fromParams[f]=params.get(f);
if(['0','1'].includes(params.get('training')))fromParams.training=params.get('training')==='1';
if(params.has('bell'))fromParams.bell=bellKey(params.get('bell'));
let cfg=validConfig(id,{...(cached[id]||{}),...fromParams}),studio,step=0;
const steps=[['model','車型'],['paint','車身配色'],['options','貼標與配件'],['review','配置總覽']];
const svg=p=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
const icons={
 spin:['自動旋轉','M20 9a8.5 8.5 0 1 0 .1 5M20 3v6h-6'],side:['側視','M3 6h18v12H3zM6 15l4-5 3 3 2-2 3 4'],
 minus:['縮小','M5 12h14'],plus:['放大','M5 12h14m-7-7v14'],home:['重設視角','m3 11 9-8 9 8m-2-1v10h-5v-6h-4v6H5V10'],
 expand:['放大展示','M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5'],
 close:['關閉放大展示','m5 5 14 14M19 5 5 19']
};
function iconButton(a){const [label,path]=icons[a];return '<button type="button" data-view="'+a+'" title="'+label+'" aria-label="'+label+'" '+(a==='spin'?'aria-pressed="false"':'')+'>'+svg(path)+'</button>'}
$('#camera').innerHTML=['spin','side','minus','plus','home'].map(iconButton).join('');
$('#expand').innerHTML=svg(icons.expand[1]);
$('#models').innerHTML=Object.entries(models).map(([k,m])=>'<button class="model" type="button" data-model="'+k+'" aria-pressed="false"><img src="./assets/models/'+k+'.webp" alt=""><span><strong>'+m.brand+'</strong><small>'+m.name+'</small></span></button>').join('');
function choice(key,type,name,art){
 return '<button type="button" class="option-card" data-'+type+'="'+key+'" aria-pressed="false" aria-label="'+name+'"><span class="option-art">'+art+'</span><span>'+name+'</span></button>';
}
$('#decals').innerHTML=decalOptions.map(k=>choice(k,'decal',markName(k),svgMark(k)||(k==='custom'?'<b>Aa</b>':'<b>∅</b>'))).join('');
$('#bells').innerHTML=bellOptions.map(k=>choice(k,'bell',bellName(k),svgBell(k))).join('');
const features={
 trek:['後段低跨上管，前叉與車架同色','前後手煞、全長鏈罩','座墊後端整合提把'],
 specialized:['低位接合上管、BMX 加強橫桿','粗胎與後倒踩煞車','環形齒盤護罩、五幅輔助輪心'],
 giant:['低跨上管、黑色剛性前叉','前後 V 煞與龍頭護墊','長形鏤空鏈罩與圓盤式輔助輪']
};
$('#steps').innerHTML='<span id="step-count"></span>'+steps.map(([key,label],i)=>'<button type="button" data-step="'+i+'" aria-controls="panel-'+key+'">'+label+'</button>').join('');
function setStep(value){
 step=Math.min(steps.length-1,Math.max(0,value));
 document.querySelectorAll('[data-step]').forEach((el,i)=>{if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
 document.querySelectorAll('[data-panel]').forEach(el=>el.hidden=el.dataset.panel!==steps[step][0]);
 $('#step-count').textContent=(step+1)+' / '+steps.length;
 $('#prev-step').disabled=step===0;
 $('#next-step').hidden=step===steps.length-1;
 $('#next-step span').textContent=steps[step+1]?.[1]||'';
}
$('#steps').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b)setStep(Number(b.dataset.step));});
$('#jump-model').addEventListener('click',()=>setStep(0));
function moveStep(by){setStep(step+by);$('#steps [aria-current]').focus({preventScroll:true});}
$('#prev-step').addEventListener('click',()=>moveStep(-1));
$('#next-step').addEventListener('click',()=>moveStep(1));
setStep(params.has('decal')?3:0);
$('#source-list').innerHTML=Object.values(models).map(m=>'<a href="'+m.ref+'" target="_blank" rel="noopener noreferrer"><strong>'+m.brand+' '+m.name+' ↗</strong><small>原廠車型與幾何規格</small></a>').join('');
$('#palette').innerHTML=Object.entries(fields).map(([f,label])=>'<div class="swatches" role="group" aria-label="'+label+'"><h4>'+label+'</h4><div class="dots">'+colors[f].map(([n,c])=>'<button type="button" class="chip" title="'+n+'" aria-label="'+label+'：'+n+'" aria-pressed="false" data-field="'+f+'" data-color="'+c+'"><i style="--sw:'+c+'"></i></button>').join('')+'<label class="picker" title="自訂'+label+'顏色"><span aria-hidden="true">+</span><input type="color" data-picker="'+f+'" aria-label="自訂'+label+'顏色"></label></div></div>').join('');
function urlFor(full=false){
 const u=new URL(location.href);u.search='';u.hash='';u.searchParams.set('bike',id);
 if(full){
  for(const f of Object.keys(fields))u.searchParams.set(f,cfg[f].slice(1));
  u.searchParams.set('training',cfg.training?'1':'0');u.searchParams.set('bell',cfg.bell);
  u.searchParams.set('decal',cfg.decal);
  if(cfg.decal==='custom'&&cfg.custom)u.searchParams.set('custom',cfg.custom);
 }
 return u;
}
function persist(){
 cached[id]={...cfg};
 try{localStorage.setItem(key,JSON.stringify(cached));}catch{}
 if(location.search!==urlFor().search)history.replaceState(null,'',urlFor());
}
function sync(){
 document.querySelectorAll('[data-field]').forEach(b=>b.setAttribute('aria-pressed',String(cfg[b.dataset.field]===b.dataset.color)));
 document.querySelectorAll('[data-picker]').forEach(el=>el.value=cfg[el.dataset.picker]);
 $('#training').checked=cfg.training;
 for(const group of ['decal','bell'])document.querySelectorAll('[data-'+group+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[group]===cfg[group])));
 $('#selected-mark').textContent=markName(cfg.decal);
 $('#bell-closeup').disabled=cfg.bell==='none'||!studio;
 $('#custom-label').hidden=cfg.decal!=='custom';$('#custom').value=cfg.custom;
 summary();
 studio?.configure(cfg);
}
function summary(){
 const entries=Object.entries(fields).map(([f,label])=>[label,'<i style="--sw:'+cfg[f]+'"></i>'+esc(colors[f].find(([,c])=>c===cfg[f])?.[0]||cfg[f].toUpperCase())]);
 entries.push(['車架貼標',esc(cfg.decal==='custom'?(cfg.custom||'kidsBike'):markName(cfg.decal))],['輔助輪',cfg.training?'已安裝':'未安裝'],['鈴鐺',bellName(cfg.bell)]);
 $('#config-summary').innerHTML=entries.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
}
function select(id0,save){
 id=id0;const m=models[id];if(save){cfg=validConfig(id,cached[id]);persist();}
 $('#stage').dataset.bike=id;
 $('#active-model').textContent=m.brand+' '+m.name;$('#active-detail').textContent='16 吋 · '+m.wb+' mm 軸距';
 document.querySelectorAll('[data-model]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.model===id)));
 $('#model-features').innerHTML=features[id].map(f=>'<li>'+f+'</li>').join('');
 $('#model-brand').textContent=m.brand.toUpperCase()+' · 車型參考';
 $('#model-name').textContent=m.name;$('#model-summary').textContent=m.note;
 $('#stats').innerHTML=[['輪徑','16 吋'],['原廠軸距',m.wb+' mm'],['傳動','單速']].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
 $('#share-status').textContent='';
 studio?.select(m,id);
 $('[data-view=spin]').setAttribute('aria-pressed','false');
 $('#bell-closeup').textContent='看鈴鐺特寫';
 sync();
}
function set(f,v){
 cfg[f]=v;sync();persist();
}
$('#models').addEventListener('click',e=>{const b=e.target.closest('[data-model]');if(!b||b.dataset.model===id)return;cached[id]={...cfg};select(b.dataset.model,true)});
$('#palette').addEventListener('click',e=>{const b=e.target.closest('[data-field]');if(b)set(b.dataset.field,b.dataset.color)});
$('#palette').addEventListener('input',e=>{if(e.target.dataset.picker)set(e.target.dataset.picker,e.target.value)});
$('#training').addEventListener('change',e=>set('training',e.target.checked));
$('#decals').addEventListener('click',e=>{const b=e.target.closest('[data-decal]');if(!b)return;set('decal',b.dataset.decal);if(b.dataset.decal==='custom')$('#custom').focus({preventScroll:true});});
$('#bells').addEventListener('click',e=>{const b=e.target.closest('[data-bell]');if(!b)return;set('bell',b.dataset.bell);if(cfg.bell==='none'&&studio?.detail){studio.view('home');$('#bell-closeup').textContent='看鈴鐺特寫';}});
$('#bell-closeup').addEventListener('click',()=>{if(!studio||cfg.bell==='none')return;studio.view(studio.detail?'home':'bell');$('#bell-closeup').textContent=studio.detail?'回整車':'看鈴鐺特寫';$('[data-view=spin]').setAttribute('aria-pressed','false');if(studio.detail&&matchMedia('(max-width:760px)').matches)$('#stage').scrollIntoView({block:'start'});});
$('#custom').addEventListener('input',e=>{cfg.custom=e.target.value.slice(0,12);summary();studio?.configure(cfg);persist();});
$('#reset-config').addEventListener('click',()=>{cfg=validConfig(id);sync();persist()});
$('#share').addEventListener('click',async()=>{
 const val=urlFor(true).href;
 try{await navigator.clipboard.writeText(val);$('#share-status').textContent='已複製配置連結';}
 catch{const s=document.createElement('input');s.setAttribute('aria-label','這個配置的連結');s.readOnly=true;s.value=val;$('#share-status').textContent='';$('#share-status').append(s);s.select();}
});
function expand(exp){
 const el=$('#stage'), btn=$('#expand');el.classList.toggle('expanded',exp);document.body.classList.toggle('modal-open',exp);
 const [label,path]=icons[exp?'close':'expand'];btn.setAttribute('aria-label',label);btn.title=label;btn.innerHTML=svg(path);
 if(exp)el.setAttribute('tabindex','-1');else el.removeAttribute('tabindex');
}
$('#expand').addEventListener('click',()=>expand(!$('#stage').classList.contains('expanded')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#stage').classList.contains('expanded')){expand(false);$('#expand').focus()}});
$('#camera').addEventListener('click',e=>{
 const b=e.target.closest('[data-view]');if(!b||!studio)return;
 if(b.dataset.view==='spin')b.setAttribute('aria-pressed',String(studio.spin()));
 else studio.view(b.dataset.view);
 if(b.dataset.view==='home'||b.dataset.view==='side'){ $('[data-view=spin]').setAttribute('aria-pressed','false');$('#bell-closeup').textContent='看鈴鐺特寫';}
});
$('#viewport').addEventListener('keydown',e=>{
 const k={ArrowLeft:'left',ArrowRight:'right','+':'plus','-':'minus',Home:'home'}[e.key];
 if(k&&studio){e.preventDefault();studio.view(k);if(k==='home')$('[data-view=spin]').setAttribute('aria-pressed','false');}
});
select(id,false);
try{
 const {createStudio}=await import('./viewer.js?v=20261202-kit');
 studio=createStudio($('#viewport'));
 select(id,false);
 $('#view-status').textContent='3D 實車比例示意';
}catch(e){
 $('#view-status').textContent='3D 未啟用';
 $('#stage-error').hidden=false;
 for(const b of document.querySelectorAll('#camera button'))b.disabled=true;
 console.error('3D viewer unavailable',e);
}
