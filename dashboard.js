"use strict";
const data=window.DISCLOSURE_DATA;
const $=id=>document.getElementById(id);
const el=(tag,value,cls)=>{const x=document.createElement(tag);if(value)x.textContent=value;if(cls)x.className=cls;return x};
const categories=[...new Set(data.tasks.map(t=>t.macro))];
const names={R:["Disclosure required for this AI task","The policy requires disclosure for the use described below. Check what to disclose and where."],C:["Rules for this AI task depend on the use","Requirements, exceptions, or restrictions differ within this task. Read the source before deciding."],O:["Disclosure recommended for this AI task","The policy recommends disclosure for the use described below but does not require it."],E:["Disclosure exemption for a specific use of this AI task","Only the use described in the exemption is covered."],P:["Prohibition for a specific use of this AI task","Check exactly which use the restriction covers."],U:["Guidance for this AI task is unverified or unresolved","Do not infer a rule from inaccessible or conflicting guidance."],NS:["AI task not specifically named","A broader rule may still apply. This is not permission or an exemption."]};
const policies=new Map(data.policies.map(p=>[p[0],p]));
const journals=new Map(data.journals.map(j=>[j[0],j]));
const link=(title,url)=>{if(typeof url!=="string"||!url.startsWith("https://"))return null;const a=el("a",title);a.href=url;return a};
function options(select,rows,fallback){
  const prev=select.value;
  select.replaceChildren(...rows.map(([id,name])=>{const o=el("option",name);o.value=id;return o}));
  if(rows.some(r=>r[0]===prev))select.value=prev;
  else if(rows.some(r=>r[0]===fallback))select.value=fallback;
}
function paragraph(label,value){const p=el("p");p.append(el("strong",label+" "),document.createTextNode(value));return p;}
function evidence(p,primary){
  const box=el("details");box.open=primary;
  box.append(el("summary",(primary?"Policy used for this task status: ":"Also check: ")+p[1]));
  box.append(el("p",p[3],"meta"));
  const review=data.reviews?.[p[0]];if(review)box.append(paragraph(review.label+":",review.date+(review.note?" · "+review.note:"")));
  if(p[4])box.append(paragraph("Source section:",p[4]));
  if(p[5]&&p[0]!=="P09")box.append(el("p","Short excerpt from the source:","meta"),el("blockquote",p[5]));
  if(p[6])box.append(paragraph("Policy summary:",p[6].replace(/^Summary:\s*/,"")));
  if(p[7]&&p[0]!=="P12")box.append(paragraph("Where to disclose:",p[7]));
  if(p[8])box.append(paragraph("Limits or exceptions:",p[8]));
  if(primary&&p[9]){
    const mapping=paragraph("How this policy was matched to GAIDeT tasks:",p[9]);
    const keyLink=el("a","See the task code key");
    keyLink.href="#task-code-key";
    keyLink.addEventListener("click",()=>{$("task-code-list").open=true;});
    mapping.append(document.createTextNode(" "),keyLink);
    box.append(mapping);
  }
  const a=link("Read source policy ↗",p[2]);if(a)box.append(a);
  for(const [label,url] of data.externalDocs?.[p[0]]||[]){const item=link(label+" ↗",url);if(item){const line=el("p");line.append(item);box.append(line);}}
  return box;
}
function render(){
  const task=data.tasks.find(t=>t.id===$("task").value);
  if(!task)return;
  $("selected-task").textContent="Selected AI task: "+task.label;
  const cards=[$("primary").value,$("secondary").value,$("tertiary").value].filter(Boolean).map(name=>{
    const j=journals.get(name), card=el("article",null,"result");
    const raw=data.maps[j[4]]?.[task.id];
    const code=raw?raw.slice(-1):"NS";
    const [label,meaning]=names[code]||names.U;
    card.append(el("h3",j[0]),el("p",j[1]+" · "+j[2],"meta"));
    const status=paragraph(label+".",meaning);status.className="status";status.dataset.code=code;
    card.append(status,el("p",j[7],"meta"));
    const a=link("Check journal instructions ↗",j[6]);if(a)card.append(a);
    card.append(evidence(policies.get(j[4]),true));
    if(j[5])card.append(evidence(policies.get(j[5]),false));
    return card;
  });
  $("results").replaceChildren(...cards);
}
function updateTasks(fallback){options($("task"),data.tasks.filter(t=>t.macro===$("category").value).map(t=>[t.id,t.label]),fallback);}
function updateJournals(fallback){
  const all=data.journals.map(j=>[j[0],j[0]]);
  const field=$("field").value;
  options($("primary"),all.filter(r=>!field||journals.get(r[0])[1]===field),fallback);
  const base=$("primary").value;
  const slots=["secondary","tertiary"];
  for(const id of slots){const other=slots.find(x=>x!==id);const blocked=new Set([base,$(other).value]);options($(id),[["","No comparison"],...all.filter(r=>!blocked.has(r[0]))]);}
}
$("date").textContent="Policy snapshot: "+new Intl.DateTimeFormat("en-US",{dateStyle:"long",timeZone:"UTC"}).format(new Date(data.date+"T00:00:00Z"))+" · "+data.journals.length+" journals · Check the current journal instructions before submitting. Do not use this as your group's authoritative source for AI disclosure.";
options($("field"),[["","All fields"],...[...new Set(data.journals.map(j=>j[1]))].map(f=>[f,f])]);
options($("category"),categories.map(c=>[c,c]),"Writing and editing");
updateTasks("W6");updateJournals("PLOS Biology");$("secondary").value="Environmental Data Science";updateJournals();
$("category").addEventListener("change",()=>{updateTasks();render()});
["field","primary"].forEach(id=>$(id).addEventListener("change",()=>{updateJournals();render()}));
["secondary","tertiary"].forEach(id=>$(id).addEventListener("change",()=>{updateJournals();render()}));
$("task").addEventListener("change",render);
render();
function renderTaskCodeKey(){
  const groups=categories.map(category=>{
    const tasks=data.tasks.filter(task=>task.macro===category);
    const group=el("div",null,"code-group");
    group.append(el("h4",tasks[0].id.replace(/\d+$/,"")+" = "+category));
    const list=el("dl");
    for(const {id,label} of tasks){
      const row=el("div");
      row.append(el("dt",id),el("dd",label));
      list.append(row);
    }
    group.append(list);
    return group;
  });
  $("task-code-groups").replaceChildren(...groups);
}
renderTaskCodeKey();
