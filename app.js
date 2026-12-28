(function(){
"use strict";
const P=window.DESK;
const C={
language:["Language","語言","语言"],
free:["Free Lite edition","免費精簡版","免费精简版"],
privacy:["Your data stays in this browser. Nothing is uploaded.","資料只會儲存在這個瀏覽器中，不會上傳。","数据只会保存在此浏览器中，不会上传。"],
sample:["This workspace starts with fictional sample data. You can edit it, add your own records, or start with an empty workspace.","工作區預先載入虛構的範例資料。您可以編輯範例、新增自己的紀錄，或建立空白工作區。","工作区预先载入虚构的示例数据。您可以编辑示例、添加自己的记录，或创建空白工作区。"],
add:["Add","新增","添加"],
edit:["Edit","編輯","编辑"],
del:["Delete","刪除","删除"],
save:["Save","儲存","保存"],
cancel:["Cancel","取消","取消"],
close:["Close","關閉","关闭"],
search:["Search records","搜尋紀錄","搜索记录"],
all:["All","全部","全部"],
filter:["Filter by status","依狀態篩選","按状态筛选"],
empty:["No records yet. Add one to get started.","目前沒有紀錄，請新增一筆。","目前没有记录，请添加一条。"],
nomatch:["No matching records.","找不到符合條件的紀錄。","没有找到符合条件的记录。"],
overview:["Overview","總覽","概览"],
workspace:["Workspace data","工作區資料","工作区数据"],
reset:["Restore sample data","還原範例資料","恢复示例数据"],
clear:["Start empty workspace","建立空白工作區","创建空白工作区"],
confirmReset:["Replace all current records with fictional sample data? This cannot be undone.","要以虛構的範例資料取代目前所有紀錄嗎？此操作無法復原。","要用虚构的示例数据替换当前所有记录吗？此操作无法撤销。"],
confirmClear:["Delete all current records and start an empty workspace? This cannot be undone.","要刪除目前所有紀錄並建立空白工作區嗎？此操作無法復原。","要删除当前所有记录并创建空白工作区吗？此操作无法撤销。"],
confirmDelete:["Delete this record?","要刪除這筆紀錄嗎？","要删除这条记录吗？"],
linked:["This record has linked records. Delete or reassign those records first.","這筆紀錄仍有關聯資料，請先刪除關聯資料或將其改為其他項目。","这条记录仍有关联数据，请先删除关联数据或将其改为其他项目。"],
needParent:["Add the required related record first.","請先新增所需的關聯紀錄。","请先添加所需的关联记录。"],
saved:["Saved in this browser","已儲存在這個瀏覽器中","已保存在此浏览器中"],
partial:["Saved, but only one local copy is available.","已儲存，但目前只有一份本機副本。","已保存，但目前只有一份本地副本。"],
failed:["Could not save your changes. Your previous data has been kept.","無法儲存變更，已保留先前的資料。","无法保存更改，已保留之前的数据。"],
saving:["Saving…","正在儲存…","正在保存…"],
loading:["Loading…","正在載入…","正在加载…"],
limitTitle:["Available in the full version","完整版功能","完整版功能"],
limit:["You have reached the Lite limit for this section. Edit or delete existing records, or use the full version.","此區已達精簡版的數量上限。您可以編輯或刪除現有紀錄，或使用完整版。","此区已达精简版的数量上限。您可以编辑或删除现有记录，或使用完整版。"],
locked:["This feature is included in the full version.","此功能僅在完整版中提供。","此功能仅在完整版中提供。"],
full:["Full version","完整版","完整版"],
compare:["Lite and full version","精簡版與完整版比較","精简版与完整版比较"],
lite:["Lite","精簡版","精简版"],
catalog:["Browse all tools","瀏覽所有工具","浏览所有工具"],
tutorials:["Tutorials","使用教學","使用教程"],
export:["Download text summary","下載文字摘要","下载文字摘要"],
summary:["Summary","摘要","摘要"],
invalid:["Please check the highlighted fields and try again.","請檢查輸入內容後再試一次。","请检查输入内容后再试一次。"],
required:["This field is required.","此欄位為必填。","此字段为必填。"],
done:["Done","已完成","已完成"],
todo:["To do","待辦","待办"],
markDone:["Mark as done","標示為完成","标记为完成"],
markTodo:["Mark as to do","標示為待辦","标记为待办"],
overdue:["Overdue","已逾期","已逾期"],
upcoming:["Upcoming and overdue items","待辦與逾期項目","待办与逾期项目"],
noUpcoming:["No unfinished items.","沒有未完成的項目。","没有未完成的项目。"],
hours:["hours","小時","小时"],
none:["—","—","—"],
count:["{0} / {1}","{0} / {1}","{0} / {1}"],
storageNote:["Two copies are saved locally, in localStorage and IndexedDB. Clearing browser data removes them. Avoid editing in multiple tabs at the same time.","資料會在本機儲存兩份（localStorage 與 IndexedDB）。清除瀏覽器資料會一併刪除這些內容。請避免同時在多個分頁中編輯。","数据会在本地保存两份（localStorage 与 IndexedDB）。清除浏览器数据会一并删除这些内容。请避免同时在多个标签页中编辑。"],
langNote:["Available in Traditional Chinese, Simplified Chinese, and English.","支援繁體中文、簡體中文與英文。","支持繁体中文、简体中文与英语。"],
skip:["Skip to workspace","跳至工作區","跳至工作区"],
actions:["Actions","操作","操作"],
details:["Notes","備註","备注"],
status:["Status","狀態","状态"],
date:["Date","日期","日期"],
due:["Due date","截止日期","截止日期"],
title:["Title","標題","标题"],
name:["Name","名稱","名称"],
today:["Today","今天","今天"],
changed:["Another tab updated this workspace. The latest data has been loaded.","另一個分頁更新了工作區，已載入最新資料。","另一个标签页更新了工作区，已载入最新数据。"],
invalidParent:["The selected related record no longer exists.","所選的關聯紀錄已不存在。","所选的关联记录已不存在。"],
copy:["Fictional sample data included. No account required.","內含虛構範例資料，無須註冊帳號。","内含虚构示例数据，无需注册账号。"]
};
const dict=Object.assign({},C,P.strings);
const idx={"en":0,"zh-TW":1,"zh-CN":2};
function norm(l){
 if(!l)return null;
 if(Object.prototype.hasOwnProperty.call(idx,l))return l;
 l=String(l).toLowerCase();
 if(l.startsWith("zh"))return /tw|hk|mo|hant/.test(l)?"zh-TW":"zh-CN";
 if(l.startsWith("en"))return "en";
 return null;
}
let lang=null;
try{lang=norm(localStorage.getItem(P.id+".language"));}catch(e){}
const qp=norm(new URLSearchParams(location.search).get("lang"));
if(qp)lang=qp;
if(!lang)lang=norm(navigator.language)||"en";
function t(k,...args){
 const v=dict[k];
 if(!v)return k;
 let s=v[idx[lang]];
 args.forEach((a,i)=>{s=s.replace("{"+i+"}",String(a));});
 return s;
}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function val(v){return v&&typeof v==="object"&&Array.isArray(v.tr)?v.tr[idx[lang]]:v;}
function show(v){const x=val(v);return x==null||x===""?t("none"):String(x);}
function dateOffset(n){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return iso(d);}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function today(){return iso(new Date());}
function clone(x){return JSON.parse(JSON.stringify(x));}
const $=s=>document.querySelector(s);
let state=null,tab="overview",query="",filter="all",db=null,revision=0,saveStatus="loading",busy=false;
let extra={};
const key=P.id+".workspace.v1";

function timeout(p,ms=2500){return Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),ms))]);}
function openDB(){
 return new Promise((resolve,reject)=>{
  try{
   const r=indexedDB.open(P.id,1);
   r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains("workspace"))r.result.createObjectStore("workspace");};
   r.onsuccess=()=>resolve(r.result);
   r.onerror=()=>reject(r.error);
   r.onblocked=()=>reject(new Error("blocked"));
  }catch(e){reject(e);}
 });
}
function idb(mode,value){
 return new Promise((resolve,reject)=>{
  if(!db){reject(new Error("unavailable"));return;}
  try{
   const tx=db.transaction("workspace",mode);
   const st=tx.objectStore("workspace");
   const r=mode==="readonly"?st.get(key):st.put(value,key);
   let result;
   r.onsuccess=()=>{result=r.result;};
   tx.oncomplete=()=>resolve(result);
   tx.onerror=()=>reject(tx.error);
   tx.onabort=()=>reject(tx.error||new Error("aborted"));
  }catch(e){reject(e);}
 });
}
function valid(s){
 if(!s||s.version!==1||!Number.isFinite(s.revision)||!s.data||typeof s.data!=="object")return false;
 return Object.keys(P.entities).every(k=>Array.isArray(s.data[k])&&s.data[k].every(r=>r&&typeof r==="object"&&typeof r.id==="string"));
}
function readLS(){try{const s=JSON.parse(localStorage.getItem(key));return valid(s)?s:null;}catch(e){return null;}}
async function readIDB(){try{const s=await timeout(idb("readonly"));return valid(s)?s:null;}catch(e){return null;}}
async function writeBoth(s){
 let a=false,b=false;
 try{localStorage.setItem(key,JSON.stringify(s));a=true;}catch(e){}
 try{await timeout(idb("readwrite",s));b=true;}catch(e){}
 return {a,b};
}
async function commit(mutator){
 if(busy)return false;
 busy=true;
 try{
  const ls=readLS();
  if(ls&&state&&ls.revision>state.revision){
   state=ls;revision=ls.revision;
   render();notice("changed");return false;
  }
  const next=clone(state);
  const ok=mutator(next);
  if(ok===false)return false;
  next.revision=Math.max(Date.now(),revision+1);
  setStatus("saving");
  const r=await writeBoth(next);
  if(!r.a&&!r.b){setStatus("failed");notice("failed");return false;}
  state=next;revision=next.revision;
  saveStatus=r.a&&r.b?"saved":"partial";
  render();
  return true;
 }finally{busy=false;}
}
function setStatus(s){saveStatus=s;const el=$("#save-status");if(el){el.textContent=t(s);el.dataset.state=s;}}
function notice(k,...args){const el=$("#notice");el.textContent=t(k,...args);el.hidden=false;}
function clearNotice(){const el=$("#notice");el.hidden=true;el.textContent="";}

function field(entity,name){return P.entities[entity].fields.find(f=>f.name===name);}
function find(entity,id,s=state){return (s.data[entity]||[]).find(r=>r.id===id);}
function label(entity,id,s=state){const r=find(entity,id,s);return r?show(r[P.entities[entity].primary]):t("none");}
function display(entity,f,r){
 const v=r[f.name];
 if(f.type==="ref")return label(f.ref,v);
 if(f.type==="select"){const o=f.options.find(o=>String(o[0])===String(v));return o?t(o[1]):show(v);}
 if(f.type==="checkbox")return t(v?"done":"todo");
 if(v==null||v==="")return t("none");
 if(f.type==="money")return money(v);
 return show(v);
}
function money(n){
 const cur=state&&state.currency||"USD";
 try{return new Intl.NumberFormat(lang,{style:"currency",currency:cur,currencyDisplay:"code",maximumFractionDigits:2}).format(Number(n)||0);}
 catch(e){return cur+" "+(Number(n)||0);}
}
function num(n){return new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(Number(n)||0);}
function uid(){return "r"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
function buyLink(cls=""){
 return '<a class="button '+cls+'" href="'+esc(P.buy)+'" target="_blank" rel="noopener noreferrer">'+esc(t("buy"))+'</a>';
}
function catalog(){
 const base="https://junwen0521.github.io/wuyoung-catalog/";
 return base+(lang==="zh-TW"?"zh-hant/":lang==="zh-CN"?"zh-hans/":"");
}
function modal(title,body){
 const d=$("#dialog");
 d.innerHTML='<div class="dialog-head"><h2 id="dialog-title">'+esc(title)+'</h2><button type="button" class="icon" data-action="close" aria-label="'+esc(t("close"))+'">×</button></div>'+body;
 if(!d.open)d.showModal();
}
function close(){const d=$("#dialog");if(d.open)d.close();d.innerHTML="";}
function upgrade(reason="locked"){
 modal(t("limitTitle"),'<p>'+esc(t(reason))+'</p><p>'+esc(t("fullInfo"))+'</p><div class="dialog-actions"><button type="button" data-action="close">'+esc(t("close"))+'</button>'+buyLink("primary")+'</div>');
}
function confirmBox(message,fn){
 modal(t("workspace"),'<p>'+esc(message)+'</p><div class="dialog-actions"><button type="button" data-action="close">'+esc(t("cancel"))+'</button><button type="button" class="danger" id="confirm-yes">'+esc(t("confirm"))+'</button></div>');
 $("#confirm-yes").onclick=async()=>{close();await fn();};
}
C.confirm=["Confirm","確認","确认"];
Object.assign(dict,{confirm:C.confirm});

function input(entity,f,r){
 const id="f-"+f.name;
 let v=r?val(r[f.name]):undefined;
 if(v===undefined)v=typeof f.def==="function"?f.def(api):f.def;
 const req=f.required?" required":"";
 const common=' id="'+id+'" name="'+f.name+'"'+req;
 let control="";
 if(f.type==="ref"||f.type==="select"){
  const opts=f.type==="ref"?state.data[f.ref].map(x=>[x.id,show(x[P.entities[f.ref].primary])]):f.options.map(o=>[o[0],t(o[1])]);
  control='<select'+common+'>'+opts.map(o=>'<option value="'+esc(o[0])+'"'+(String(o[0])===String(v)?" selected":"")+'>'+esc(o[1])+'</option>').join("")+'</select>';
 }else if(f.type==="textarea"){
  control='<textarea'+common+' rows="3" maxlength="1000">'+esc(v||"")+'</textarea>';
 }else if(f.type==="checkbox"){
  return '<label class="check"><input type="checkbox"'+common+(v?" checked":"")+'><span>'+esc(t(f.label))+'</span></label>';
 }else{
  const type=f.type==="money"?"number":f.type||"text";
  let attrs="";
  if(type==="number")attrs=' min="'+(f.min??0)+'" max="'+(f.max??100000000)+'" step="'+(f.step||"any")+'"';
  else if(type==="text")attrs=' maxlength="120"';
  control='<input type="'+type+'"'+common+attrs+' value="'+esc(v??"")+'">';
 }
 return '<label for="'+id+'"><span>'+esc(t(f.label))+(f.required?" *":"")+'</span>'+control+'</label>';
}
function edit(entity,id){
 const E=P.entities[entity],r=id?find(entity,id):null;
 if(!r){
  if(state.data[entity].length>=E.limit){upgrade("limit");return;}
  for(const f of E.fields)if(f.type==="ref"&&!state.data[f.ref].length){notice("needParent");return;}
 }
 const title=t(r?"edit":"add")+" · "+t(E.single);
 modal(title,'<form id="record-form"><div class="form-grid">'+E.fields.map(f=>input(entity,f,r)).join("")+'</div><p id="form-error" class="error" role="alert"></p><div class="dialog-actions"><button type="button" data-action="close">'+esc(t("cancel"))+'</button><button class="primary" type="submit">'+esc(t("save"))+'</button></div></form>');
 const form=$("#record-form");
 form.onsubmit=async ev=>{
  ev.preventDefault();
  if(busy)return;
  const fd=new FormData(form),out=r?clone(r):{id:uid()};
  let error="";
  for(const f of E.fields){
   let v;
   if(f.type==="checkbox")v=fd.has(f.name);
   else v=String(fd.get(f.name)??"").trim();
   if(f.required&&v===""){error=t("required");break;}
   if(f.type==="number"||f.type==="money"){
    if(v===""){v=null;}
    else{
     v=Number(v);
     if(!Number.isFinite(v)||v<(f.min??0)||v>(f.max??100000000)||(f.step===1&&!Number.isInteger(v))){error=t("invalid");break;}
    }
   }
   if(f.type==="ref"&&!find(f.ref,v)){error=t("invalidParent");break;}
   if(r&&(f.type==="text"||f.type==="textarea"||!f.type)&&v===String(val(r[f.name])??""))v=r[f.name];
   out[f.name]=v;
  }
  if(!error&&E.validate){const e=E.validate(out,api,id);if(e)error=t(e);}
  if(error){$("#form-error").textContent=error;return;}
  const ok=await commit(s=>{
   if(r){const i=s.data[entity].findIndex(x=>x.id===id);if(i<0)return false;s.data[entity][i]=out;}
   else{if(s.data[entity].length>=E.limit)return false;s.data[entity].push(out);}
  });
  if(ok)close();
 };
 form.querySelector("input,select,textarea")?.focus();
}
function remove(entity,id){
 const linked=Object.keys(P.entities).some(k=>P.entities[k].fields.some(f=>f.type==="ref"&&f.ref===entity&&state.data[k].some(r=>r[f.name]===id)));
 if(linked){notice("linked");return;}
 confirmBox(t("confirmDelete"),()=>commit(s=>{s.data[entity]=s.data[entity].filter(r=>r.id!==id);}));
}
function card(entity,r){
 const E=P.entities[entity];
 const cols=E.fields.filter(f=>f.name!==E.primary);
 const overdue=r.due&&!r.done&&r.due<today();
 let h='<article class="record'+(r.done?" completed":"")+'"><div class="record-head"><h3>'+esc(show(r[E.primary]))+'</h3>';
 if(overdue)h+='<span class="badge warning">'+esc(t("overdue"))+'</span>';
 h+='</div><dl>';
 for(const f of cols){
  if(f.hide)continue;
  const v=r[f.name];
  if(v==null||v==="")continue;
  h+='<div'+(f.type==="textarea"?' class="wide"':"")+'><dt>'+esc(t(f.label))+'</dt><dd>'+esc(display(entity,f,r))+'</dd></div>';
 }
 h+='</dl>';
 if(E.extra)h+=E.extra(r,api);
 h+='<div class="record-actions">';
 if(field(entity,"done"))h+='<button type="button" data-action="toggle" data-entity="'+entity+'" data-id="'+esc(r.id)+'">'+esc(t(r.done?"markTodo":"markDone"))+'</button>';
 h+='<button type="button" data-action="edit" data-entity="'+entity+'" data-id="'+esc(r.id)+'">'+esc(t("edit"))+'</button><button type="button" class="text-danger" data-action="delete" data-entity="'+entity+'" data-id="'+esc(r.id)+'">'+esc(t("del"))+'</button></div></article>';
 return h;
}
function listHTML(entity){
 const E=P.entities[entity];
 let rows=state.data[entity].slice();
 if(query){
  const q=query.toLocaleLowerCase();
  rows=rows.filter(r=>E.fields.some(f=>String(display(entity,f,r)).toLocaleLowerCase().includes(q)));
 }
 if(filter==="done")rows=rows.filter(r=>r.done);
 if(filter==="todo")rows=rows.filter(r=>!r.done);
 if(E.sort)rows.sort(E.sort);
 if(!rows.length)return '<div class="empty">'+esc(t(state.data[entity].length?"nomatch":"empty"))+'</div>';
 return '<div class="records">'+rows.map(r=>card(entity,r)).join("")+'</div>';
}
function stats(items){return '<div class="stats">'+items.map(x=>'<div class="stat"><span>'+esc(t(x[0]))+'</span><strong>'+esc(x[1])+'</strong></div>').join("")+'</div>';}
function upcoming(){
 const entity=P.taskEntity;
 const rows=state.data[entity].filter(r=>!r.done).sort((a,b)=>String(a.due||"9999").localeCompare(String(b.due||"9999")));
 return '<section class="panel"><div class="section-head"><h2>'+esc(t("upcoming"))+'</h2><button type="button" data-action="tab" data-tab="'+entity+'">'+esc(t(P.entities[entity].label))+'</button></div>'+
 (rows.length?'<ul class="agenda">'+rows.slice(0,5).map(r=>'<li><div><strong>'+esc(show(r[P.entities[entity].primary]))+'</strong><span class="'+(r.due&&r.due<today()?"late":"")+'">'+esc(show(r.due))+(r.due&&r.due<today()?" · "+esc(t("overdue")):"")+'</span></div><button type="button" data-action="toggle" data-entity="'+entity+'" data-id="'+esc(r.id)+'">'+esc(t("markDone"))+'</button></li>').join("")+'</ul>':'<p class="muted">'+esc(t("noUpcoming"))+'</p>')+'</section>';
}
function downloadSummary(){
 const lines=[P.name+" Lite","",t("summary")+" — "+today(),""];
 for(const x of P.stats(api))lines.push(t(x[0])+": "+x[1]);
 for(const [k,E] of Object.entries(P.entities)){
  lines.push("","== "+t(E.label)+" ==");
  for(const r of state.data[k]){
   lines.push("- "+show(r[E.primary]));
   for(const f of E.fields)if(f.name!==E.primary&&!f.hide&&r[f.name]!=null&&r[f.name]!=="")lines.push("  "+t(f.label)+": "+display(k,f,r));
  }
 }
 const blob=new Blob(["\uFEFF"+lines.join("\r\n")],{type:"text/plain;charset=utf-8"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=P.id+"-summary-"+lang+".txt";document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function setMeta(selector,attr,value){let el=document.querySelector(selector);if(el)el.setAttribute(attr,value);}
function render(){
 if(!state)return;
 document.documentElement.lang=lang;
 document.title=P.name+" Studio Lite — "+t("headline");
 setMeta('meta[name="description"]',"content",t("intro"));
 setMeta('meta[property="og:title"]',"content",document.title);
 setMeta('meta[property="og:description"]',"content",t("intro"));
 setMeta('meta[property="og:locale"]',"content",{"en":"en_US","zh-TW":"zh_TW","zh-CN":"zh_CN"}[lang]);
 const ld=$("#structured");
 if(ld){
  // JSON-LD is updated below through textContent; it is not executed.
  ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"WebApplication",name:P.name+" Studio Lite",description:t("intro"),applicationCategory:"BusinessApplication",operatingSystem:"Any",inLanguage:lang,url:"https://junwen0521.github.io/"+P.id+"/",offers:{"@type":"Offer",price:"0",priceCurrency:"USD"}});
 }
 const views=[["overview","overview"],...Object.entries(P.entities).map(([k,E])=>[k,E.label]),...(P.views||[]).map(v=>[v.id,v.label]),["data","workspace"]];
 let content="";
 if(tab==="overview"){
  content=stats(P.stats(api))+upcoming()+P.overview(api);
 }else if(P.entities[tab]){
  const E=P.entities[tab];
  content='<section class="panel"><div class="section-head"><div><h2>'+esc(t(E.label))+' <span class="count">'+state.data[tab].length+" / "+E.limit+'</span></h2></div><button type="button" class="primary" data-action="add" data-entity="'+tab+'">+ '+esc(t("add"))+" · "+esc(t(E.single))+'</button></div>';
  if(E.note)content+='<p class="muted">'+esc(t(E.note))+'</p>';
  content+='<div class="toolbar"><input id="search" type="search" aria-label="'+esc(t("search"))+'" placeholder="'+esc(t("search"))+'" value="'+esc(query)+'">';
  if(field(tab,"done"))content+='<select id="filter" aria-label="'+esc(t("filter"))+'">'+[["all","all"],["todo","todo"],["done","done"]].map(o=>'<option value="'+o[0]+'"'+(filter===o[0]?" selected":"")+'>'+esc(t(o[1]))+'</option>').join("")+'</select>';
  content+='</div><div id="record-list">'+listHTML(tab)+'</div></section>';
 }else if(tab==="data"){
  content='<section class="panel"><h2>'+esc(t("workspace"))+'</h2><p>'+esc(t("privacy"))+'</p><p class="muted">'+esc(t("storageNote"))+'</p>';
  if(P.currency)content+='<div class="setting"><label for="currency">'+esc(t("currency"))+'</label><select id="currency">'+["TWD","CNY","USD","EUR","JPY","HKD"].map(c=>'<option'+(state.currency===c?" selected":"")+'>'+c+'</option>').join("")+'</select><p class="muted">'+esc(t("currencyNote"))+'</p></div>';
  content+='<div class="button-row"><button type="button" class="primary" data-action="export">'+esc(t("export"))+'</button><button type="button" data-action="reset">'+esc(t("reset"))+'</button><button type="button" class="text-danger" data-action="clear">'+esc(t("clear"))+'</button></div></section>';
 }else{
  const v=(P.views||[]).find(v=>v.id===tab);if(v)content=v.render(api);
 }
 const tutorials=(P.tutorials||[]).map(x=>'<a href="https://junwen0521.github.io/wuyoung-tutorials/'+lang+"/"+x[0]+'/" target="_blank" rel="noopener noreferrer">'+esc(t(x[1]))+' →</a>').join("");
 $("#app").innerHTML=
 '<a class="skip" href="#workspace">'+esc(t("skip"))+'</a>'+
 '<header><div class="wrap top"><a class="brand" href="./"><span class="logo" aria-hidden="true">'+esc(P.initials)+'</span><span>'+esc(P.name)+' Studio <small>Lite</small></span></a><label class="language"><span class="sr">'+esc(t("language"))+'</span><select id="language" aria-label="'+esc(t("language"))+'"><option value="zh-TW">繁體中文</option><option value="zh-CN">简体中文</option><option value="en">English</option></select></label></div></header>'+
 '<main class="wrap"><section class="hero"><div><span class="eyebrow">'+esc(t("free"))+'</span><h1>'+esc(t("headline"))+'</h1><p>'+esc(t("intro"))+'</p><p class="hero-small">'+esc(t("copy"))+" "+esc(t("langNote"))+'</p></div><aside class="hero-buy"><strong>'+esc(P.name)+' Studio</strong><span>'+esc(t("price"))+'</span>'+buyLink("primary")+'</aside></section>'+
 '<div id="workspace"><div class="workspace-meta"><p>'+esc(t("sample"))+'</p><span id="save-status" data-state="'+saveStatus+'" role="status">'+esc(t(saveStatus))+'</span></div>'+
 '<nav aria-label="'+esc(t("workspace"))+'">'+views.map(v=>'<button type="button" data-action="tab" data-tab="'+v[0]+'"'+(tab===v[0]?' class="active" aria-current="page"':"")+'>'+esc(t(v[1]))+'</button>').join("")+'</nav>'+
 '<div id="view">'+content+'</div></div>'+
 '<section class="upgrade"><div><span class="eyebrow">'+esc(t("compare"))+'</span><h2>'+esc(t("upgradeTitle"))+'</h2><p>'+esc(t("fullInfo"))+'</p>'+buyLink("primary")+'</div><div class="comparison"><div><h3>'+esc(t("lite"))+'</h3><ul>'+P.freeFeatures.map(k=>'<li>'+esc(t(k))+'</li>').join("")+'</ul></div><div><h3>'+esc(t("full"))+'</h3><ul>'+P.locked.map(k=>'<li><button type="button" class="lock" data-action="locked">'+esc(t(k))+'</button></li>').join("")+'</ul></div></div></section>'+
 (tutorials?'<section class="panel tutorials"><h2>'+esc(t("tutorials"))+'</h2><div>'+tutorials+'</div></section>':"")+
 '</main><footer><div class="wrap foot"><span>'+esc(t("privacy"))+'</span><a id="catalog-link" href="'+catalog()+'" target="_blank" rel="noopener noreferrer">'+esc(t("catalog"))+' →</a></div></footer>';
 $("#language").value=lang;
}
function sample(){
 const data={};
 for(const k of Object.keys(P.entities))data[k]=[];
 return {version:1,revision:0,currency:lang==="zh-TW"?"TWD":lang==="zh-CN"?"CNY":"USD",data};
}
function makeSample(){const s=sample();P.sample(s,api);return s;}
function L(en,tw,cn){return {tr:[en,tw,cn]};}
const api={
 t,esc,val,show,dateOffset,today,find,label,money,num,stats,L,commit,
 get state(){return state;},get extra(){return extra;},get lang(){return lang;},
 render:()=>render(),upgrade
};
document.addEventListener("click",async ev=>{
 const b=ev.target.closest("[data-action]");
 if(!b||!state)return;
 const a=b.dataset.action,e=b.dataset.entity,id=b.dataset.id;
 if(a==="close"){close();return;}
 if(busy)return;
 clearNotice();
 if(a==="tab"){tab=b.dataset.tab;query="";filter="all";render();}
 else if(a==="add")edit(e);
 else if(a==="edit")edit(e,id);
 else if(a==="delete")remove(e,id);
 else if(a==="toggle")await commit(s=>{const r=find(e,id,s);if(!r)return false;r.done=!r.done;});
 else if(a==="locked")upgrade();
 else if(a==="export")downloadSummary();
 else if(a==="reset")confirmBox(t("confirmReset"),()=>commit(s=>{const n=makeSample();s.data=n.data;s.currency=n.currency;}));
 else if(a==="clear")confirmBox(t("confirmClear"),()=>commit(s=>{for(const k of Object.keys(s.data))s.data[k]=[];}));
 else if(P.action)await P.action(a,b,api);
});
document.addEventListener("input",ev=>{
 if(ev.target.id==="search"){query=ev.target.value;$("#record-list").innerHTML=listHTML(tab);}
});
document.addEventListener("change",async ev=>{
 const el=ev.target;
 if(el.id==="language"){
  lang=norm(el.value)||"en";
  try{localStorage.setItem(P.id+".language",lang);}catch(e){}
  try{const u=new URL(location.href);if(u.searchParams.has("lang")){u.searchParams.set("lang",lang);history.replaceState(null,"",u);}}catch(e){}
  clearNotice();render();$("#language").focus();
 }else if(el.id==="filter"){filter=el.value;$("#record-list").innerHTML=listHTML(tab);}
 else if(el.id==="currency"){const c=el.value;await commit(s=>{s.currency=c;});}
});
window.addEventListener("storage",ev=>{
 if(ev.key===key){
  const s=readLS();
  if(s&&state&&s.revision>state.revision){state=s;revision=s.revision;if($("#dialog").open)close();render();notice("changed");}
 }
});
async function init(){
 try{db=await timeout(openDB());}catch(e){db=null;}
 const a=readLS(),b=await readIDB();
 const copies=[a,b].filter(Boolean).sort((x,y)=>y.revision-x.revision);
 if(copies.length){
  state=copies[0];revision=state.revision;
  if(!a||!b||a.revision!==b.revision){
   const r=await writeBoth(state);saveStatus=r.a&&r.b?"saved":r.a||r.b?"partial":"failed";
  }else saveStatus="saved";
 }else{
  state=makeSample();state.revision=Date.now();revision=state.revision;
  const r=await writeBoth(state);saveStatus=r.a&&r.b?"saved":r.a||r.b?"partial":"failed";
 }
 if(qp){try{localStorage.setItem(P.id+".language",lang);}catch(e){}}
 render();
 document.body.dataset.ready="true";
}
init();
})();
