const assert = require('node:assert/strict');
const E = require('../engine.js');
function newRun(role='Ghost'){const s=E.start('TEST',role,3);E.profile(s,'TEST',role);return s}
function pick(s,id){const r=E.choice(s,id);assert.equal(r.ok,true,JSON.stringify({id,node:s.node,r}));return s;}
function through(s,gear='stock'){for(const id of ['accept',gear,'ghost','evade'])pick(s,id);assert.equal(s.node,'hub');return s}
function getArchive(s){pick(s,'archive');pick(s,'download');assert.equal(s.flags.archive,true);return s}
function getKeys(s){pick(s,'personnel');pick(s,'trust');pick(s,'back');return s}
function core(s){pick(s,'relay');pick(s,'query');if(s.ram<2)E.utility(s,'recover');pick(s,'refuse');assert.equal(s.node,'core');return s}
let s=through(newRun('Architect'));getArchive(s);pick(s,'deliver');assert.equal(s.ending,'paid');assert.equal(s.money,27500);
s=through(newRun('Architect'));getKeys(s);pick(s,'archive');pick(s,'key');pick(s,'investigate');core(s);pick(s,'expose');assert.equal(s.ending,'exposed');
s=through(newRun());getKeys(s);pick(s,'relay');pick(s,'observe');pick(s,'shutdown');assert.equal(s.ending,'seal');
s=through(newRun('Anchor'));pick(s,'relay');pick(s,'query');pick(s,'sync');pick(s,'merge');assert.equal(s.ending,'merged');assert.equal(s.contam,100);
s=newRun();assert.equal(E.utility(s,'recover').ok,false);pick(s,'accept');pick(s,'stock');pick(s,'ghost');assert.equal(s.ram,6);assert.equal(E.utility(s,'recover').ok,true);assert.equal(s.ram,8);assert.ok(s.trace>0);assert.equal(E.utility(s,'mask').ok,true);assert.ok(s.trace<20);
s=through(newRun());s.trace=99;pick(s,'archive');assert.equal(s.ending,'caught');
s=newRun();assert.equal(E.abort(s).ok,true);assert.equal(s.ending,'escaped');
s=through(newRun());pick(s,'archive');pick(s,'back');const trace=s.trace;pick(s,'archive');assert.equal(s.trace,trace);
s=newRun();assert.ok(E.valid(JSON.parse(JSON.stringify(s))));assert.equal(E.choice(s,'nonsense').ok,false);
console.log('All mission routes, utility programs, failures, save validation and repeat-visit tests passed.');

// Alpha 0.3: street contacts, cyberware, and the optional debt contract.
s=newRun();pick(s,'accept');pick(s,'streets');pick(s,'streetJob');assert.equal(s.flags.ledgerJob,true);assert.equal(s.rep,1);
pick(s,'badge');assert.equal(s.money,2000);assert.ok(s.inventory.includes('Cloned service chip'));assert.equal(E.choice(s,'badge').ok,false);
pick(s,'favor');assert.equal(s.rep,5);pick(s,'back');pick(s,'stock');pick(s,'chip');pick(s,'evade');pick(s,'debtLedger');
pick(s,'freeDebts');assert.equal(s.flags.debtFreed,true);assert.equal(s.rep,11);assert.equal(E.choice(s,'sellDebts').ok,false);
pick(s,'back');pick(s,'debtLedger');assert.equal(s.node,'ledger');pick(s,'back');
getArchive(s);pick(s,'deliver');assert.equal(s.ending,'paid');assert.equal(s.rep,13);
s=newRun('Architect');pick(s,'accept');pick(s,'overclock');assert.equal(E.maxRAM(s),12);assert.equal(s.ram,12);assert.equal(s.money,750);
pick(s,'ghost');pick(s,'evade');pick(s,'debtLedger');pick(s,'sellDebts');assert.equal(s.flags.debtSold,true);assert.equal(s.money,2950);assert.equal(E.choice(s,'freeDebts').ok,false);
s=newRun();delete s.rep;assert.ok(E.valid(s));
console.log('Street contacts, one-time rewards, debt registry choices, street cred and cyberware tests passed.');

// Alpha 0.4: one continuous campaign, natural escalation, branching outcomes and carryover.
const Save = require('../saves.js');
let campaign=E.start('ORPHEUS','Architect');
assert.equal(E.missionOf(campaign),1);assert.equal(campaign.node,'c1_brief');assert.equal(campaign.attention,0);
for(const id of ['accept1','c1Favor','jack1','c1Token','c1Erase','c1Protect'])pick(campaign,id);
assert.equal(campaign.ending,'c1_protect');assert.equal(campaign.attention,0);
assert.ok(E.canContinue(campaign));assert.equal(campaign.campaignHistory.length,1);
let wallet=campaign.money,rep=campaign.rep,carried=campaign.inventory.slice();
campaign=Save.decode(Save.encode(campaign));pick(campaign,'continue');
assert.equal(E.missionOf(campaign),2);assert.equal(campaign.node,'c2_brief');
assert.equal(campaign.money,wallet);assert.equal(campaign.rep,rep);assert.deepEqual(campaign.inventory,carried);assert.equal(campaign.ram,E.maxRAM(campaign));assert.equal(campaign.trace,0);assert.equal(campaign.flags.jack,false);
for(const id of ['accept2','c2Trusted','c2Jack','c2Route','c2Inspect','c2Family','continue'])pick(campaign,id);
assert.equal(E.missionOf(campaign),3);assert.equal(campaign.node,'briefing');assert.ok(campaign.flags.c2Data);
for(const id of ['accept','overclock','ghost','evade','archive','download','deliver'])pick(campaign,id);
assert.equal(campaign.ending,'paid');assert.ok(E.canContinue(campaign));assert.ok(campaign.inventory.includes('Neural accelerator'));
let oldMoney=campaign.money,oldRep=campaign.rep;pick(campaign,'continue');assert.equal(campaign.money,oldMoney);assert.equal(campaign.rep,oldRep);assert.equal(campaign.ram,12);
for(const id of ['accept4','c4Jack','c4Look','c4Read','c4Rescue','c4Share'])pick(campaign,id);
assert.equal(campaign.ending,'c4_share');assert.ok(campaign.attention>0);assert.ok(campaign.contam>0);assert.ok(campaign.history.some(x=>x.who==='UNREGISTERED PACKET'));
let exposure=campaign.contam,attention=campaign.attention;campaign=Save.decode(Save.encode(campaign));pick(campaign,'continue');assert.equal(campaign.node,'c5_brief');assert.equal(campaign.contam,exposure);assert.equal(campaign.attention,attention);
for(const id of ['accept5','c5Shield','c5Anchor','c5Prepare'])pick(campaign,id);
assert.equal(E.availability(campaign,E.visibleChoices(campaign).find(x=>x.id==='c5Divert')),'');
pick(campaign,'c5Divert');assert.equal(campaign.ending,'c5_divert');assert.equal(campaign.campaignHistory.length,5);assert.equal(E.canContinue(campaign),false);assert.equal(E.choice(campaign,'continue').ok,false);
assert.deepEqual(Save.decode(Save.encode(campaign)),campaign);
// A weaker, low-reputation run still has a route, even after refusing previous jobs.
let low=E.start('LOW','Ghost');
for(let i=1;i<=4;i++){pick(low,'decline');assert.ok(E.canContinue(low));pick(low,'continue');}
assert.equal(E.missionOf(low),5);assert.ok(low.inventory.includes('Fragmentary anchor index'));
for(const id of ['accept5','c5Shield','c5Anchor','c5Prepare'])pick(low,id);
assert.ok(E.availability(low,E.visibleChoices(low).find(x=>x.id==='c5Divert')).includes('street cred'));
pick(low,'c5Sever');assert.equal(low.ending,'c5_sever');
// Failed/merged runs cannot continue.
let failed=E.start('FAIL','Ghost');pick(failed,'accept1');pick(failed,'jack1');failed.trace=99;pick(failed,'c1Mask');assert.equal(failed.ending,'caught');assert.equal(E.canContinue(failed),false);
let oldRun=through(newRun('Architect'));getArchive(oldRun);pick(oldRun,'deliver');delete oldRun.mission;delete oldRun.campaignHistory;let migrated=Save.normalize(oldRun);assert.equal(migrated.mission,3);pick(migrated,'continue');assert.equal(migrated.mission,4);
console.log('Five-mission progression, branching outcomes, downtime, carryover, late anomalies, low-rep and legacy ending continuation passed.');
