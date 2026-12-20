const assert = require('node:assert/strict');
const E = require('../engine.js');
function newRun(role='Ghost'){const s=E.start('TEST',role);E.profile(s,'TEST',role);return s}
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
