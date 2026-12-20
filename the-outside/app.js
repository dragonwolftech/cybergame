'use strict';
const E=Outside,S=OutsideSaves,$=id=>document.getElementById(id);
let storage;try{storage=window.localStorage}catch(_){storage={getItem(){throw Error('Storage blocked')},setItem(){throw Error('Storage blocked')}}}
const saves=S.create(storage),BUILD='0.2.0';
let state=E.start(),tab='objectives',toastTimer,inGame=false,saveSlot=null;
if(saves.latest()!==null)state=saves.get(saves.latest()).state;
const el=(tag,cls,txt)=>{const t=document.createElement(tag);if(cls)t.className=cls;if(txt!==undefined)t.textContent=txt;return t};
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3000)}
function save(){if(!inGame||saveSlot===null)return;try{saves.write(saveSlot,state,true);$('save-state').textContent=saves.available()?'● SLOT '+(saveSlot+1)+' SAVED':'EXPORT BACKUP'}catch(err){$('save-state').textContent='SAVE UNAVAILABLE';toast('Save unavailable. Export a backup before closing.')}}
function fmt(n){return n.toLocaleString('en-US')}
function stat(k,v,base=100,label){$(k+'-value').textContent=label||v+'%';$(k+'-bar').style.setProperty('--fill',Math.min(100,v/base*100)+'%')}
function render(){
 if(!inGame){renderMenu();return;}
 const n=E.sceneFor(state),p=E.people[n.speaker];
 document.body.classList.toggle('anomalous',state.attention>=20||n.speaker==='entity');
 $('runner-name').textContent=state.handle;$('portrait-handle').textContent=state.handle;$('player-portrait').className='player-portrait portrait '+(state.portrait||'player');
 $('role-label').textContent=state.role.toUpperCase()+' SPECIALIST';
 stat('neural',state.neural);stat('ram',state.ram,E.maxRAM(state),state.ram+'/'+E.maxRAM(state));stat('trace',state.trace);stat('stability',state.stability);stat('contam',state.contam);
 $('attention-value').textContent=state.attention+'%';$('knowledge-value').textContent=state.knowledge;$('money-value').textContent='₡ '+fmt(state.money);
 $('chapter').textContent='PHASE '+n.phase;$('location').textContent=n.loc;$('scene-title').textContent=n.title;$('scene-subtitle').textContent=n.subtitle;
 $('scene-hero').className='scene-hero portrait '+n.art;$('speaker').textContent=p.name.toUpperCase();$('speaker-role').textContent=p.role;$('speaker-avatar').className='speaker-avatar portrait '+(p.portrait==='player'?(state.portrait||'player'):p.portrait);
 $('speaker-status').textContent=state.ending?'● CLOSED':n.speaker==='entity'?'● UNCLASSIFIED':'● CONNECTED';
 const story=$('story');story.replaceChildren();
 // Keep a readable transcript, with latest entry in view.
 for(const entry of state.history){const wrap=el('article','story-entry '+entry.kind);wrap.append(el('span','who',entry.who));entry.lines.forEach(line=>wrap.append(el('p','',line)));story.append(wrap)}
 const choiceList=$('choices');choiceList.replaceChildren();
 if(state.ending){
  let b=el('button','choice');b.append(el('span','num','↻'),el('span','choice-text','Start a new run'));b.onclick=()=>showCreation();choiceList.append(b);
  let c=el('button','choice');c.append(el('span','num','≡'),el('span','choice-text','Review mission journal'));c.onclick=()=>{tab='journal';renderIntel();$('intel-content').scrollIntoView({behavior:'smooth',block:'nearest'})};choiceList.append(c);
 } else{
  E.visibleChoices(state).forEach((o,i)=>{let b=el('button','choice');b.dataset.choice=o.id;b.append(el('span','num',String(i+1)));let t=el('span','choice-text',o.label);let issue=E.availability(state,o);if(issue||o.cost)t.append(el('span','cost',issue||o.cost));b.append(t);if(issue){b.disabled=true;b.title=issue}b.onclick=()=>act(o.id);choiceList.append(b)});
 }
 document.querySelectorAll('[data-tool]').forEach(b=>{b.disabled=state.ending!==null||!state.flags.jack});
 $('connection-label').textContent=state.ending?'CLOSED':state.flags.jack?'CONNECTED':'OFFLINE';
 const map=$('map');map.replaceChildren();const sceneMap={research_done:'research',record:'research',operative_done:'operative',operative_check:'operative',contact:'relay'};
 for(const [id,name] of E.mapNodes){const seen=state.seen.includes(id),active=state.node===id||sceneMap[state.node]===id;const m=el('div','map-node '+(seen?'visible ':'')+(active?'current ':'')+(id==='relay'||id==='core'?'anomaly-node':''));m.append(el('span','map-dot'),el('span','',seen||id==='gate'||state.seen.includes('hub')?name:'???'),el('span','map-meta',active?'ACTIVE':seen?'MAPPED':'LOCKED'));map.append(m)}
 const warning=$('warning');warning.querySelector('p').textContent=state.ending?'Run complete. Review your journal or restart to explore another path.':state.attention>=35?'The rogue AI is monitoring your actions. Every additional program execution may deepen contamination.':state.trace>=70?'Trace critical. Use Ghost Mask or disconnect before corporate security locates you.':'Corporate security will trace repeated network activity. Manage RAM and withdraw before the trace reaches 100%.';
 $('footer-status').textContent=state.ending?'SESSION CLOSED · '+n.subtitle:state.flags.jack?'NEURAL LINK ACTIVE · TURN '+state.turn:'SYSTEM READY · ALL OPERATIONS SIMULATED';
 renderIntel();save();requestAnimationFrame(()=>{const sc=$('story-scroll');const last=story.lastElementChild;if(last)sc.scrollTop=last.offsetTop-story.offsetTop-sc.clientHeight<0?0:Math.max(0,last.offsetTop-story.offsetTop);});
}
function renderIntel(){document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===tab)));const out=$('intel-content');out.replaceChildren();const item=(title,body,done=false)=>{const d=el('div','intel-item'+(done?' done':''));d.append(el('b','',title),el('div','',body));out.append(d)};if(tab==='objectives'){E.objectives.forEach(([flag,text])=>item(state.flags[flag]?'✓ COMPLETE':'○ OPEN',text,!!state.flags[flag]))}else if(tab==='journal'){if(!state.journal.length)item('NO RECORDS','Evidence and observations from this run will appear here.');else state.journal.forEach((j,i)=>item('ENTRY '+String(i+1).padStart(2,'0'),j));if(state.ending)item('OUTCOME',E.sceneFor(state).subtitle);}else state.inventory.forEach(i=>item('◆ '+i.toUpperCase(),{ "Stock deck":"Core infiltration programs.", "Ghost mask":"Spend 2 RAM to reduce trace.", "Grounding routine":"Spend 1 RAM to regain cognitive stability.", "Access key":"Bypass archive encryption.", "Shutdown key":"Sever the Partition bridge.", "Liminal archive":"Classified research data.", "Phantom cloak":"Reduced-trace perimeter route.", "Neural baffle":"Halves incoming neural damage.", "Resonance decoder":"Analyze the rogue AI's architecture."}[i]||'Acquired during the run.'))}
function act(id){const r=E.choice(state,id);if(r.ok){render();}else toast(r.message)}
function program(id){const r=E.utility(state,id);if(r.ok){render();toast(r.message)}else toast(r.message)}
function modal(title,fill,wide=false){$('dialog').classList.toggle('wide',wide);$('dialog-title').textContent=title;$('dialog-body').replaceChildren();fill($('dialog-body'));if(!$('dialog').open)$('dialog').showModal()}
function close(){if($('dialog').open)$('dialog').close()}
function reset(confirm){const go=()=>{const name=state.handle,role=state.role,portrait=state.portrait||'player';state=E.start(name,role);E.profile(state,name,role);state.portrait=portrait;tab='objectives';close();render();toast('New run initialized.')};if(!confirm)return go();modal('Restart this run?',body=>{body.append(el('p','','Your current mission progress will be replaced. Your callsign and specialization will be preserved.'));const b=el('button','dialog-action danger','RESTART');b.type='button';b.onclick=go;body.append(b)})}
$('reset-btn').onclick=()=>reset(true);
$('profile-btn').onclick=()=>modal('Operator profile',body=>{const l=el('label','','Callsign');l.htmlFor='profile-name';const inp=el('input');inp.id='profile-name';inp.maxLength=18;inp.value=state.handle;const lab=el('label','','Specialization');lab.htmlFor='profile-role';const select=el('select');select.id='profile-role';for(const [role,desc] of [['Ghost','Ghost — lower trace increases'],['Architect','Architect — 10 maximum RAM'],['Anchor','Anchor — resist stability loss']]){const o=el('option','',desc);o.value=role;select.append(o)}select.value=state.role;select.disabled=!!state.flags.jack;const note=el('p','profile-options',state.flags.jack?'Specialization cannot change after connecting.':'Select a specialization before jacking into Vesper.');let b=el('button','dialog-action','SAVE PROFILE');b.type='button';b.onclick=()=>{E.profile(state,inp.value,select.value);close();render()};body.append(l,inp,lab,select,note,b)});
$('help-btn').onclick=()=>modal('Runner manual',body=>{for(const [title,detail] of [['Choose a response','Click an option or press its number. Costs are shown before you commit.'],['Deck programs','Recompile trades trace for RAM; Ghost Mask lowers trace; Ground restores cognitive stability.'],['Survive','Neural integrity or stability reaching zero ends the run. A 100% trace compromises your location. AI attention and contamination indicate exposure to an alien machine intelligence.'],['Terminal commands','help, status, scan, journal, inventory, recover, mask, ground, disconnect or a displayed choice number.'],['Saving','The active slot autosaves after each choice. In Saves, make a manual copy to another slot or export a portable JSON backup. Import it on another device. No account or cloud storage is required.'],['Content note','All hacking is fictional and simulated; the story includes cosmic horror and loss of identity.']]){body.append(el('strong','',title),el('p','',detail))}});
document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>program(b.dataset.tool));
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderIntel()});
$('terminal').onsubmit=e=>{e.preventDefault();const raw=$('command').value.trim().toLowerCase();$('command').value='';if(!raw)return;const list=E.visibleChoices(state);if(/^[1-9]$/.test(raw)){const o=list[Number(raw)-1];if(o)act(o.id);else toast('No such response.');return}if(raw==='help')$('help-btn').click();else if(raw==='status')toast('Integrity '+state.neural+'% · RAM '+state.ram+'/'+E.maxRAM(state)+' · Trace '+state.trace+'% · Stability '+state.stability+'%');else if(raw==='scan')toast('NODE: '+E.sceneFor(state).loc+' · '+E.sceneFor(state).subtitle);else if(raw==='journal'||raw==='inventory'||raw==='objectives'){tab=raw;renderIntel()}else if(raw==='recover'||raw==='recompile')program('recover');else if(raw==='mask')program('mask');else if(raw==='ground'||raw==='anchor')program('anchor');else if(raw==='disconnect'||raw==='abort')modal('Disconnect?',body=>{body.append(el('p','','Leave the network and end this contract without pay?'));let b=el('button','dialog-action danger','DISCONNECT');b.type='button';b.onclick=()=>{E.abort(state);close();render()};body.append(b)});else toast('Unknown command. Type help for supported commands.')};
document.addEventListener('keydown',e=>{if(!inGame||$('dialog').open||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[1-9]$/.test(e.key)&&!state.ending){const o=E.visibleChoices(state)[Number(e.key)-1];if(o){e.preventDefault();act(o.id)}}});

// Main menu and save management.
const slotsLabel=i=>'SLOT '+(i+1);
const portraitNames={'player':'Raven','runner-a':'Nyx','runner-b':'Cipher','runner-c':'Echo'};
function showGame(){inGame=true;$('main-menu').hidden=true;$('game-screen').hidden=false;$('menu-btn').hidden=false;$('saves-btn').hidden=false;$('reset-btn').hidden=false;document.body.classList.remove('menu-mode');close();window.scrollTo({top:0});render()}
function renderMenu(){
 inGame=false;$('main-menu').hidden=false;$('game-screen').hidden=true;$('menu-btn').hidden=true;$('saves-btn').hidden=true;$('reset-btn').hidden=true;document.body.classList.remove('anomalous');document.body.classList.add('menu-mode');
 const latest=saves.latest(),record=latest===null?null:saves.get(latest);$('continue-btn').disabled=!record;
 $('continue-detail').textContent=record?record.state.handle+' · '+E.sceneFor(record.state).title+' · '+slotsLabel(latest):'No saved game yet';
 $('save-state').textContent=saves.available()?'● LOCAL SAVES':'SAVES UNAVAILABLE';$('footer-status').textContent='PUBLIC PLAYTEST · ALL OPERATIONS SIMULATED';
}
function goMenu(){if(inGame)save();close();renderMenu();window.scrollTo({top:0})}
function loadSlot(i){try{state=saves.load(i);saveSlot=i;tab='objectives';showGame();toast('Loaded '+slotsLabel(i)+'.')}catch(e){toast(e.message)}}
function action(label,fn,cls='dialog-action'){const b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
function confirmOverwrite(i,proceed,back){const slot=saves.get(i);if(!slot){proceed();return}modal('Replace '+slotsLabel(i)+'?',body=>{body.append(el('p','','This will replace '+slot.state.handle+' — '+E.sceneFor(slot.state).title+'. Export the existing save first if you want to keep it.'));const row=el('div','modal-row');row.append(action('EXPORT EXISTING',()=>downloadSave(slot.state), 'dialog-action secondary'),action('REPLACE SLOT',proceed,'dialog-action danger'),action('CANCEL',back,'dialog-action secondary'));body.append(row)})}
function selectSlot(select){for(let i=0;i<S.SLOT_COUNT;i++){const record=saves.get(i),o=el('option','',slotsLabel(i)+(record?' · '+record.state.handle+' (occupied)':' · Empty'));o.value=String(i);select.append(o)}const empty=saves.firstEmpty();select.value=String(empty!==-1?empty:saves.latest()??0);}
function showCreation(){let selectedRole='Ghost',selectedPortrait='player';modal('Create your runner',body=>{
 const nameLabel=el('label','','Callsign');nameLabel.htmlFor='new-handle';const name=el('input');name.id='new-handle';name.maxLength=18;name.value='GHOST';name.autocomplete='off';
 const portraitLabel=el('label','','Choose a portrait');const portraits=el('div','portrait-picker');
 for(const id of S.PORTRAITS){const b=el('button','portrait-option');b.type='button';b.setAttribute('aria-pressed',String(id===selectedPortrait));b.setAttribute('aria-label',portraitNames[id]+' portrait');const img=el('img');img.src='assets/'+id+'.webp';img.alt=portraitNames[id]+' character portrait';b.append(img,el('span','',portraitNames[id]));b.onclick=()=>{selectedPortrait=id;portraits.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))};portraits.append(b)}
 const roleLabel=el('label','','Choose a specialization');const roles=el('div','specialization-grid');
 for(const [role,desc] of [['Ghost','Reduced trace increases'],['Architect','10 maximum RAM'],['Anchor','Resists cognitive strain']]){const b=el('button','role-option',role);b.type='button';b.setAttribute('aria-pressed',String(role===selectedRole));b.append(el('small','',desc));b.onclick=()=>{selectedRole=role;roles.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))};roles.append(b)}
 const slotLabel=el('label','','Autosave destination');slotLabel.htmlFor='new-slot';const select=el('select');select.id='new-slot';selectSlot(select);
 const start=action('BEGIN CONTRACT',()=>{const i=Number(select.value),h=name.value.trim()||'GHOST',role=selectedRole,portrait=selectedPortrait;const begin=()=>{state=E.start(h,role);E.profile(state,h,role);state.portrait=portrait;saveSlot=i;saves.write(i,state,true);tab='objectives';showGame();toast('New run initialized in '+slotsLabel(i)+'.')};confirmOverwrite(i,begin,showCreation)});
 body.append(nameLabel,name,portraitLabel,portraits,roleLabel,roles,slotLabel,select,el('p','save-note','Your progress autosaves to this slot after each action. Other slots will remain intact.'),start);
},true)}
function download(text,filename,type){const b=new Blob([text],{type});const url=URL.createObjectURL(b);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function downloadSave(s){try{const clean=s.handle.toLowerCase().replace(/[^a-z0-9_-]/g,'-')||'runner';download(S.encode(s),'the-outside-'+clean+'-turn-'+s.turn+'.json','application/json');toast('Save backup exported.')}catch(e){toast(e.message)}}
function showSaves(){modal('Save manager',body=>{
 body.append(el('p','save-note','The active slot autosaves after every choice. Make a manual copy to another slot for a checkpoint, or export a JSON backup to move between browsers or devices.'));
 const list=el('div','slot-list');saves.list().forEach((slot,i)=>{
 const row=el('div','slot'+(inGame&&i===saveSlot?' current':''));if(slot){const avatar=el('img');avatar.src='assets/'+(slot.state.portrait||'player')+'.webp';avatar.alt='Saved runner portrait';row.append(avatar)}else row.append(el('div','slot-empty','◈'));
 const info=el('div','slot-info');const name=el('h3','',slotsLabel(i)+(inGame&&i===saveSlot?' · ACTIVE':'')+(slot?' · '+slot.state.handle:' · EMPTY'));info.append(name);
 if(slot){const detail=el('small','',slot.state.role+' · '+E.sceneFor(slot.state).title+' · Turn '+slot.state.turn);info.append(detail,el('small','',new Date(slot.updatedAt).toLocaleString()))}else info.append(el('small','','Available for a new run or manual checkpoint.'));
 const controls=el('div','slot-actions');if(slot){controls.append(action('LOAD',()=>loadSlot(i),'small-action'),action('EXPORT',()=>downloadSave(slot.state),'small-action secondary'))}
 if(inGame)controls.append(action(i===saveSlot?'SAVE NOW':'SAVE COPY',()=>{const write=()=>{saves.write(i,state,i===saveSlot);toast(saves.available()?'Saved to '+slotsLabel(i)+'.':'Temporary save only; export a backup.');showSaves()};if(slot&&i!==saveSlot)confirmOverwrite(i,write,showSaves);else write()},'small-action'));
 info.append(controls);row.append(info);list.append(row)
 });body.append(list);
 const row=el('div','modal-row');row.append(action('IMPORT SAVE',showImport,'dialog-action secondary'));if(inGame)row.append(action('EXPORT CURRENT',()=>downloadSave(state),'dialog-action secondary'));else row.append(action('NEW GAME',showCreation,'dialog-action'));body.append(row);
 if(!saves.available()||saves.warning())body.append(el('p','save-note',saves.warning()||'Local storage is not available. Export your progress before closing this page.'));
},true)}
function showImport(){modal('Import a save',body=>{
 body.append(el('p','','Select a JSON backup exported from The Outside. Importing into a slot does not erase any other slot.'));
 const f=el('input');f.type='file';f.accept='.json,application/json';f.id='import-file';const slotLabel=el('label','','Destination slot');slotLabel.htmlFor='import-slot';const select=el('select');select.id='import-slot';selectSlot(select);
 const msg=el('p','save-note','');
 const b=action('IMPORT & LOAD',async()=>{const file=f.files?.[0];if(!file){msg.textContent='Choose a save file first.';return}if(file.size>2000000){msg.textContent='Save file exceeds the size limit.';return}let imported;try{imported=S.decode(await file.text())}catch(e){msg.textContent=e.message;return}const i=Number(select.value);confirmOverwrite(i,()=>{saves.write(i,imported,true);loadSlot(i);toast('Save imported into '+slotsLabel(i)+'.')},showImport)});
 body.append(f,slotLabel,select,msg,b,action('BACK',showSaves,'dialog-action secondary'))
})}
function showFeedback(){modal('Playtest feedback',body=>{
 body.append(el('p','','Send a bug report or suggestion through the development repository, or download a feedback draft. GitHub requires a free account to submit an issue.'));
 const l=el('label','','Type of feedback');l.htmlFor='feedback-type';const sel=el('select');sel.id='feedback-type';for(const v of ['Bug report','Gameplay feedback','Story feedback','Feature request']){const o=el('option','',v);sel.append(o)}
 const titleLabel=el('label','','Summary');titleLabel.htmlFor='feedback-title';const title=el('input');title.id='feedback-title';title.maxLength=120;title.placeholder='What happened or what would you change?';
 const descLabel=el('label','','Details');descLabel.htmlFor='feedback-description';const desc=el('textarea');desc.id='feedback-description';desc.maxLength=3000;desc.placeholder='Steps to reproduce, expected result, or suggestion…';
 const note=el('p','save-note','Do not include personal information. Reports are public on GitHub only if you choose to submit them.');
 const draft=()=>{const h='[The Outside '+BUILD+'] '+sel.value+': '+(title.value.trim()||'Playtest feedback');const message='Game: The Outside '+BUILD+'\nType: '+sel.value+(inGame?'\nScene: '+E.sceneFor(state).title+' (turn '+state.turn+')':'')+'\n\n'+desc.value.trim();return {h,message}};
 const row=el('div','modal-row'),link=el('a','dialog-action inline-link','OPEN GITHUB ISSUE');link.href='https://github.com/dragonwolftech/cybergame/issues/new';link.target='_blank';link.rel='noopener noreferrer';link.onclick=e=>{if(!title.value.trim()||!desc.value.trim()){e.preventDefault();toast('Add a summary and details first.');return}const d=draft();link.href='https://github.com/dragonwolftech/cybergame/issues/new?title='+encodeURIComponent(d.h)+'&body='+encodeURIComponent(d.message)};
 row.append(link,action('DOWNLOAD DRAFT',()=>{const d=draft();download(d.h+'\n\n'+d.message,'the-outside-feedback.txt','text/plain');toast('Feedback draft exported.')},'dialog-action secondary'));body.append(l,sel,titleLabel,title,descLabel,desc,note,row)
},true)}
$('continue-btn').onclick=()=>{const i=saves.latest();if(i!==null)loadSlot(i)};
$('new-btn').onclick=showCreation;$('load-btn').onclick=showSaves;$('saves-btn').onclick=showSaves;$('menu-btn').onclick=goMenu;
$('brand-home').onclick=e=>{e.preventDefault();goMenu()};
$('menu-help').onclick=()=>$('help-btn').click();$('feedback-btn').onclick=showFeedback;
$('notes-btn').onclick=()=>modal("What's new",body=>{body.append(el('div','version-note','ALPHA 0.2.0'),el('p','','New main menu, four operator portraits, character setup, three independent autosave slots, manual checkpoints, portable JSON import/export, playtest feedback, and a revised runner manual.'),el('div','version-note','VERSION 0.1'),el('p','','Initial Project Liminal mission, six core phases, original character art, simulated netrunning tools, and branching outcomes. Existing local saves migrate automatically into Slot 1.'))});
renderMenu();
if(saves.warning())toast(saves.warning());
