(function(root,factory){const api=factory(typeof module!=="undefined"&&module.exports?require("./engine.js"):root.Outside);if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.OutsideSaves=api})(typeof globalThis!=="undefined"?globalThis:this,function(E){
"use strict";
const KEY="outside-liminal-slots-v1",LEGACY="outside-liminal-v1",SLOT_COUNT=3,FORMAT="the-outside-save",PORTRAITS=["player","runner-a","runner-b","runner-c"];
const clone=x=>JSON.parse(JSON.stringify(x));
function validState(s){
  if(!E.valid(s)||typeof s.handle!=="string"||s.handle.trim().length===0||s.handle.length>18||!["Ghost","Architect","Anchor"].includes(s.role)||!Number.isInteger(s.turn)||s.turn<0||s.turn>100000) return false;
  if(!s.flags||Array.isArray(s.flags)||typeof s.flags!=="object"||Object.values(s.flags).some(x=>typeof x!=="boolean"))return false;
  if(s.ending!==null&&(s.ending!==s.node||!E.isEnding(s.node))||s.ending===null&&E.isEnding(s.node))return false;
  for(const k of ["neural","stability","trace","contam","attention"])if(s[k]<0||s[k]>100)return false;
  if(s.ram<0||s.ram>E.maxRAM(s)||s.knowledge<0||s.knowledge>99||s.money<0||s.money>999999)return false;
  if(s.inventory.length>50||s.journal.length>100||s.seen.length>100||s.history.length>100||s.history.length===0)return false;
  for(const k of ["inventory","journal","seen"])if(!s[k].every(x=>typeof x==="string"&&x.length<3000))return false;
  if(!s.history.every(h=>h&&["story","anomaly","system","response"].includes(h.kind)&&typeof h.who==="string"&&h.who.length<200&&Array.isArray(h.lines)&&h.lines.length<=30&&h.lines.every(x=>typeof x==="string"&&x.length<12000)))return false;
  if(s.portrait!==undefined&&!PORTRAITS.includes(s.portrait))return false;
  if(s.rep!==undefined&&(!Number.isInteger(s.rep)||s.rep<0||s.rep>100))return false;
  try{const n=E.sceneFor(s);return !!n&&typeof n.title==="string"&&Array.isArray(n.choices)}catch(_){return false}
}
function normalize(s){if(!validState(s))throw Error("This is not a valid Project Liminal save.");const c=clone(s);c.portrait=c.portrait||"player";c.rep=c.rep??0;c.mission=c.mission??3;c.campaignHistory=c.campaignHistory??[];return c}
function encode(s){return JSON.stringify({format:FORMAT,schema:1,build:"0.4.0",exportedAt:new Date().toISOString(),state:normalize(s)},null,2)}
function decode(text){if(typeof text!=="string"||text.length>2_000_000)throw Error("Save file is too large.");let data;try{data=JSON.parse(text)}catch(_){throw Error("Invalid JSON save file.")}if(data?.format===FORMAT&&data.schema===1)return normalize(data.state);if(data?.version===1)return normalize(data);throw Error("Unsupported save format or version.")}
function create(storage){
 let slots=Array(SLOT_COUNT).fill(null),active=null,available=true,warning="";
 try{
  const raw=storage.getItem(KEY);
  if(raw){const data=JSON.parse(raw);if(data?.schema!==1||!Array.isArray(data.slots))throw Error("Unsupported saved data.");slots=slots.map((_,i)=>{const row=data.slots[i];if(!row)return null;try{return {updatedAt:typeof row.updatedAt==="string"?row.updatedAt:new Date().toISOString(),state:normalize(row.state)}}catch(_){warning="An unreadable save slot was skipped. Other valid slots remain available.";return null}});active=Number.isInteger(data.active)&&slots[data.active]?data.active:null}
  else{
   const legacy=storage.getItem(LEGACY);
   if(legacy){try{slots[0]={updatedAt:new Date().toISOString(),state:normalize(JSON.parse(legacy))};active=0}catch(_){warning="The previous save could not be imported."}}
  }
 }catch(_){available=false;warning="Local saves could not be read. Export a save file before closing this tab.";}
 function persist(){try{storage.setItem(KEY,JSON.stringify({schema:1,active,slots}));available=true;return true}catch(_){available=false;return false}}
 function get(i){return Number.isInteger(i)&&i>=0&&i<SLOT_COUNT&&slots[i]?clone(slots[i]):null}
 function list(){return slots.map((_,i)=>get(i))}
 function write(i,s,activate=false){if(!Number.isInteger(i)||i<0||i>=SLOT_COUNT)throw Error("Invalid slot");slots[i]={updatedAt:new Date().toISOString(),state:normalize(s)};if(activate)active=i;persist();return get(i)}
 function load(i){const slot=get(i);if(!slot)throw Error("This slot is empty.");active=i;persist();return slot.state}
 function latest(){if(active!==null&&get(active))return active;return slots.map((x,i)=>[x,i]).filter(([x])=>x).sort((a,b)=>String(b[0].updatedAt).localeCompare(a[0].updatedAt))[0]?.[1]??null}
 function firstEmpty(){return slots.findIndex(x=>!x)}
 return {get,list,write,load,latest,firstEmpty,persist,active:()=>active,available:()=>available,warning:()=>warning};
}
return {create,encode,decode,validState,normalize,PORTRAITS,KEY,LEGACY,SLOT_COUNT};
});
