window.DESK=(function(){
const S={
headline:["Keep clients, projects, and hours in one place","客戶、專案與工時，集中管理","客户、项目与工时，集中管理"],
intro:["A free workspace for freelancers. Track client projects, check off tasks, log your hours, and see which payments are still outstanding.","專為自由工作者設計的免費工作區。追蹤客戶專案、完成任務、記錄工時，並查看尚未收到的款項。","专为自由职业者设计的免费工作区。跟踪客户项目、完成任务、记录工时，并查看尚未收到的款项。"],
buy:["Get ClientDesk Studio — US$7.99","購買 ClientDesk Studio — US$7.99","购买 ClientDesk Studio — US$7.99"],
price:["US$7.99 · One-time purchase","US$7.99 · 一次購買","US$7.99 · 一次性购买"],
upgradeTitle:["Manage more clients and understand your earnings","管理更多客戶，掌握實際收益","管理更多客户，掌握实际收益"],
fullInfo:["ClientDesk Studio is an offline workspace with unlimited clients and projects, hourly billing, expenses, profitability reports, and printable client reports. It does not generate invoices.","ClientDesk Studio 是離線工作區，不限客戶與專案數量，支援按時計費、支出記錄、收益報表及可列印的客戶報告。此工具不會產生請款單或發票。","ClientDesk Studio 是离线工作区，不限客户与项目数量，支持按小时计费、支出记录、收益报表及可打印的客户报告。此工具不会生成账单或发票。"],
clients:["Clients","客戶","客户"],client:["Client","客戶","客户"],
projects:["Projects","專案","项目"],project:["Project","專案","项目"],
tasks:["Tasks","任務","任务"],task:["Task","任務","任务"],
time:["Time log","工時記錄","工时记录"],timeEntry:["Time entry","工時","工时"],
contact:["Contact person","聯絡人","联系人"],
fee:["Fixed fee","固定費用","固定费用"],
paid:["Amount received","已收款項","已收款"],
active:["Active","進行中","进行中"],
lead:["Prospective","洽談中","洽谈中"],
finished:["Completed","已完成","已完成"],
paused:["On hold","暫停","暂停"],
duration:["Hours worked","工作時數","工作时长"],
currency:["Currency","幣別","货币"],
currencyNote:["Changing the currency only changes its label. Amounts are not converted.","變更幣別只會更改標示，不會換算金額。","更改货币只会更改标签，不会换算金额。"],
activeProjects:["Active projects","進行中的專案","进行中的项目"],
outstanding:["Outstanding payments","待收款項","待收款"],
logged:["Hours logged","已記錄工時","已记录工时"],
received:["Payments received","已收款項","已收款"],
progress:["Task progress","任務進度","任务进度"],
projectOverview:["Project overview","專案概況","项目概况"],
balance:["Balance","待收款","待收款"],
overpaid:["The amount received cannot exceed the fixed fee.","已收款項不能超過固定費用。","已收款不能超过固定费用。"],
free1:["Up to 3 clients and 3 fixed-fee projects","最多 3 位客戶、3 個固定費用專案","最多 3 位客户、3 个固定费用项目"],
free2:["Up to 10 tasks and 20 time entries","最多 10 項任務、20 筆工時記錄","最多 10 项任务、20 条工时记录"],
free3:["Local saving and plain-text summary download","本機儲存與文字摘要下載","本地保存与文字摘要下载"],
lock1:["Unlimited clients, projects, tasks, and time entries","不限數量的客戶、專案、任務與工時記錄","不限数量的客户、项目、任务与工时记录"],
lock2:["Hourly billing, expenses, and profitability reports","按時計費、支出與收益報表","按小时计费、支出与收益报表"],
lock3:["CSV and calendar exports","CSV 與行事曆匯出","CSV 与日历导出"],
lock4:["Printable client and monthly reports","可列印的客戶報告與每月報表","可打印的客户报告与每月报表"],
lock5:["Project workflow templates","專案工作流程範本","项目工作流模板"],
tut1:["Manage freelance clients and projects offline","自由工作者如何離線管理客戶、專案與進度報告","自由职业者如何离线管理客户、项目与进度报告"],
tut2:["Track hours and calculate your effective hourly rate","記錄工時並計算實際時薪","记录工时并计算实际时薪"],
noProjects:["Add a client and a project to see your progress here.","新增客戶與專案後，即可在這裡查看進度。","添加客户与项目后，即可在这里查看进度。"]
};
const byDue=(a,b)=>Number(!!a.done)-Number(!!b.done)||String(a.due||"9999").localeCompare(String(b.due||"9999"));
const sum=(a,f)=>a.reduce((n,x)=>n+(Number(f(x))||0),0);
function projectLine(p,a){
 const ts=a.state.data.tasks.filter(x=>x.project===p.id);
 const done=ts.filter(x=>x.done).length;
 const hrs=sum(a.state.data.time.filter(x=>x.project===p.id),x=>x.hours);
 return {ts,done,hrs,pct:ts.length?Math.round(done/ts.length*100):0};
}
return {
id:"clientdesk-lite",name:"ClientDesk",initials:"CD",buy:"https://wuyoung.gumroad.com/l/clientdesk-studio",currency:true,taskEntity:"tasks",strings:S,
tutorials:[["freelance-client-management-offline","tut1"],["freelance-time-tracking-profitability","tut2"]],
entities:{
clients:{label:"clients",single:"client",primary:"name",limit:3,fields:[
{name:"name",label:"name",required:true},
{name:"contact",label:"contact"},
{name:"status",label:"status",type:"select",options:[["active","active"],["lead","lead"],["paused","paused"]],def:"active"},
{name:"notes",label:"details",type:"textarea"}]},
projects:{label:"projects",single:"project",primary:"name",limit:3,fields:[
{name:"name",label:"name",required:true},
{name:"client",label:"client",type:"ref",ref:"clients",required:true},
{name:"fee",label:"fee",type:"money",required:true,def:0},
{name:"paid",label:"paid",type:"money",required:true,def:0},
{name:"due",label:"due",type:"date"},
{name:"status",label:"status",type:"select",options:[["active","active"],["finished","finished"],["paused","paused"]],def:"active"},
{name:"notes",label:"details",type:"textarea"}],
validate:r=>Number(r.paid)>Number(r.fee)?"overpaid":null,
extra:(r,a)=>{const p=projectLine(r,a);return '<div class="progress-label"><span>'+a.esc(a.t("progress"))+'</span><span>'+p.done+" / "+p.ts.length+'</span></div><progress max="100" value="'+p.pct+'"></progress><div class="progress-label"><span>'+a.esc(a.t("balance"))+": "+a.esc(a.money(r.fee-r.paid))+'</span><span>'+a.esc(a.num(p.hrs)+" "+a.t("hours"))+'</span></div>';}},
tasks:{label:"tasks",single:"task",primary:"name",limit:10,sort:byDue,fields:[
{name:"name",label:"title",required:true},
{name:"project",label:"project",type:"ref",ref:"projects",required:true},
{name:"due",label:"due",type:"date",def:a=>a.today()},
{name:"done",label:"done",type:"checkbox",def:false}]},
time:{label:"time",single:"timeEntry",primary:"name",limit:20,sort:(a,b)=>String(b.date).localeCompare(String(a.date)),fields:[
{name:"name",label:"title",required:true},
{name:"project",label:"project",type:"ref",ref:"projects",required:true},
{name:"date",label:"date",type:"date",required:true,def:a=>a.today()},
{name:"hours",label:"duration",type:"number",required:true,min:0.25,max:24,step:0.25,def:1}]}
},
stats:a=>[
["activeProjects",a.state.data.projects.filter(p=>p.status==="active").length],
["received",a.money(sum(a.state.data.projects,p=>p.paid))],
["outstanding",a.money(sum(a.state.data.projects,p=>p.fee-p.paid))],
["logged",a.num(sum(a.state.data.time,x=>x.hours))]
],
overview:a=>'<section class="panel"><div class="section-head"><h2>'+a.esc(a.t("projectOverview"))+'</h2><button type="button" data-action="tab" data-tab="projects">'+a.esc(a.t("projects"))+'</button></div>'+(a.state.data.projects.length?'<div class="mini-grid">'+a.state.data.projects.map(p=>{const x=projectLine(p,a);return '<div class="mini"><h3>'+a.esc(a.show(p.name))+'</h3><p class="muted">'+a.esc(a.label("clients",p.client))+'</p><progress max="100" value="'+x.pct+'"></progress><div class="progress-label"><span>'+x.pct+'%</span><span>'+a.esc(a.money(p.fee))+'</span></div></div>';}).join("")+'</div>':'<p class="muted">'+a.esc(a.t("noProjects"))+'</p>')+'</section>',
freeFeatures:["free1","free2","free3"],
locked:["lock1","lock2","lock3","lock4","lock5"],
sample:(s,a)=>{
 const L=a.L,d=a.dateOffset,k=s.currency==="TWD"?30:s.currency==="CNY"?7:1;
 s.data.clients=[
 {id:"c1",name:L("Fern & Field Café","蕨野咖啡","蕨野咖啡"),contact:L("Alex Lin","林小姐","林女士"),status:"active",notes:L("Fictional café client. Prefers feedback by email.","虛構的咖啡店客戶，偏好以電子郵件提供回饋。","虚构的咖啡店客户，偏好通过电子邮件提供反馈。")},
 {id:"c2",name:L("Northbridge Books","北橋書店","北桥书店"),contact:L("Sam Chen","陳先生","陈先生"),status:"active",notes:L("Fictional independent bookstore.","虛構的獨立書店。","虚构的独立书店。")}
 ];
 s.data.projects=[
 {id:"p1",name:L("Café brand refresh","咖啡店品牌更新","咖啡店品牌更新"),client:"c1",fee:1200*k,paid:600*k,due:d(7),status:"active",notes:L("Logo, menu, and social media graphics.","標誌、菜單與社群媒體圖片。","标志、菜单与社交媒体图片。")},
 {id:"p2",name:L("Bookstore website","書店網站設計","书店网站设计"),client:"c2",fee:1800*k,paid:0,due:d(14),status:"active",notes:L("Five-page website with an events page.","五頁式網站，包含活動頁面。","五页网站，包含活动页面。")}
 ];
 s.data.tasks=[
 {id:"t1",name:L("Approve logo concepts","確認標誌提案","确认标志方案"),project:"p1",due:d(-3),done:true},
 {id:"t2",name:L("Send menu draft","寄送菜單初稿","发送菜单初稿"),project:"p1",due:d(-1),done:false},
 {id:"t3",name:L("Design homepage layout","設計首頁版面","设计首页版面"),project:"p2",due:d(2),done:false},
 {id:"t4",name:L("Prepare final brand files","準備品牌最終檔案","准备品牌最终文件"),project:"p1",due:d(7),done:false}
 ];
 s.data.time=[
 {id:"h1",name:L("Logo concepts","標誌提案設計","标志方案设计"),project:"p1",date:d(-3),hours:3.5},
 {id:"h2",name:L("Menu layout","菜單排版","菜单排版"),project:"p1",date:d(-1),hours:2},
 {id:"h3",name:L("Website wireframes","網站線框稿","网站线框图"),project:"p2",date:d(0),hours:1.5}
 ];
}
};
})();
