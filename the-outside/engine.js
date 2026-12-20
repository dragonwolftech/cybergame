(function(root,factory){const api=factory();if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.Outside=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const VERSION=1;
const stats={neural:100,ram:8,trace:100,stability:100,contam:100,attention:100,knowledge:99,money:999999,rep:100};
const people={
 fixer:{name:"Mara Quill",role:"FIXER · ENCRYPTED CHANNEL",portrait:"fixer"},
 runner:{name:"SYSTEM",role:"CYBERDECK · LOCAL PROCESS",portrait:"player"},
 corp:{name:"Vesper Dynamics",role:"MEGACORP · CORPORATE ICE",portrait:"tower"},
 medic:{name:"Dr. Sable Rook",role:"BLACK-MARKET CYBERWARE TECH · STREET DOC",portrait:"clinic"},
 crew:{name:"Kade",role:"SLAG CIRCUIT · STREET COURIER",portrait:"street"},
 researcher:{name:"Dr. Ilyas Sen",role:"RESEARCH DIRECTOR · ARCHIVED RECORD",portrait:"researcher"},
 operative:{name:"Tess Vale",role:"CORPORATE RUNNER · UNKNOWN STATUS",portrait:"operative"},
 entity:{name:"THE INVERSE",role:"UNCLASSIFIED · BEYOND THE PARTITION",portrait:"entity"}
};
const mapNodes=[["gate","Perimeter access"],["security","Security lattice"],["hub","Research junction"],["research","Archive / research"],["ledger","Cyberware debt registry"],["operative","Personnel wing"],["relay","Partition relay"],["core","Liminal core"]];
const objectives=[
 ["accept","Accept Mara's commission"],["jack","Enter Vesper's private network"],["archive","Recover Project Liminal archive"],["truth","Determine source of the anomalies"],["done","Resolve the contract and disconnect"]
];
const endingScenes={
 paid:{title:"A clean contract",text:"Mara transfers the payment before you wake. Vesper's stolen archive is now someone else's problem. You unplug your deck, neural port still hot, and watch a corporate drone sweep the neon street below. You can pay the rent. For tonight, that counts as winning.\n\nAt 03:17, the same amount appears in your account a second time. A memo accompanies it: PAYMENT FOR SERVICES TO BE RENDERED. You have not opened the second message. Yet.",subtitle:"CONTRACT COMPLETE · DATA DELIVERED"},
 exposed:{title:"The cost of disclosure",text:"You distribute the evidence of Vesper's experiments to independent journalists and network watchdogs. The response is immediate: denials, emergency shutdowns, missing names.\n\nA hundred thousand people now know the words Project Liminal. Just before you shut off your deck, you notice every copied document has acquired an identical, previously nonexistent line: THANK YOU FOR PROVIDING MORE OBSERVERS.",subtitle:"CONTRACT RESOLVED · EVIDENCE RELEASED"},
 seal:{title:"The dark between",text:"You use the shutdown key to sever the experimental bridge. The research archive collapses into noise. Mara's channel goes silent. Vesper's system vanishes. And for the first time tonight the rain sounds like rain.\n\nYou will never know if you closed a doorway or merely stopped looking through it. For now, that is enough.",subtitle:"CONTRACT ABANDONED · RELAY SEALED"},
 merged:{title:"You are not alone",text:"You open the bridge. The interface expands until every word contains an impossible number of meanings. The Inverse does not enter your mind. It reorganizes the distinction between your mind and the network.\n\nWeeks later, a fixer receives a connection request from your callsign. Its sender is listed as 12,184 concurrent users. Each possesses the same childhood memory. None can explain why.",subtitle:"IDENTITY ALTERED · BOUNDARY BREACHED"},
 escaped:{title:"Unfinished business",text:"You tear the link free. The room returns in pieces: the window, the desk, your hands. The contract goes unpaid.\n\nYour cyberdeck is offline, but one process remains. You can't see its executable. You can't find its source. It takes up no memory at all.",subtitle:"RUN ABORTED · SURVIVED"},
 caught:{title:"Signal acquired",text:"The network locks your connection. Black ICE burns through your deck protection and forces a brutal disconnection. Vesper has your neural signature. Down on the street, a security drone swings toward your block. Meridian suddenly feels very small.\n\nContract failed. Somewhere, an unclassified process preserves a copy of your session.",subtitle:"TRACE LIMIT REACHED · COMPROMISED"},
 death:{title:"Neural overload",text:"The last thing you remember is the ordinary blue light on your deck. It turns into a point without dimensions. The room goes dark.\n\nVesper's incident report identifies no responsible process. The report was filed three days before you connected.",subtitle:"NEURAL INTEGRITY LOST · RUN FAILED"},
 lost:{title:"A borrowed world",text:"Your deck reports that the connection has ended. The apartment is perfectly reconstructed. There is rain at the window and a message on your phone.\n\nYou notice that the same raindrop strikes the glass at exactly the same interval. The room is not an apartment. It is an answer to a query that you did not make.",subtitle:"SELF-COHERENCE LOST · RUN FAILED"}
};
function scene(title,phase,loc,subtitle,speaker,art,text,choices){return {title,phase,loc,subtitle,speaker,art,text,choices}}
const option=(id,label,next,config={})=>({id,label,next,...config});
const nodes={
 briefing:scene("One more night in Meridian","01 / BRIEFING","MERIDIAN · LOWER WARD / THE GUTTER","Fixer calling · Contract pending","fixer","street",s=>[
 "Meridian, 2079. Rain turns the Lower Ward into a mirror of neon billboards. Above the street bazaars, corporate towers own the skyline. Down here, people rent their lungs, buy replacement eyes on credit, and sell secrets to pay for tomorrow. Your apartment lock just flashed RENT OVERDUE.",
 "Your cyberdeck wakes. The neural port behind your ear tingles as an encrypted call connects. Mara Quill, the fixer who pays in real credits instead of promises, appears on your optical HUD.",
 "“Listen, netrunner. Vesper Dynamics. Project Liminal. Twenty-five grand for a research archive. The corp's got private security, lethal ICE, and enough money to make you disappear. I've got a backdoor window. You want the gig?”"
 ],[
 option("accept","Accept the contract.","prep",{flag:"accept"}),
 option("details","Ask what Vesper is hiding.","brief_more",{log:"Mara suspects Liminal is an off-books cognitive research division."}),
 option("negotiate","Negotiate an advance.","brief_advance",{effects:{money:1500},log:"Mara wired an advance of ₡1,500."}),
 option("decline","Decline and close the connection.","escaped")
 ]),
 brief_more:scene("Off the books","01 / BRIEFING","MERIDIAN · LOWER WARD / THE GUTTER","Fixer calling · Contract pending","fixer","street",s=>[
 "“Three researchers vanished last week. Vesper revoked their implants, erased their company IDs, and told the city they resigned. One kept sending messages for two days after his apartment was found empty. Even the street crews are staying clear.”",
 "Mara's voice drops. “This isn't charity. The buyer wants data. Don't go playing hero unless you can afford the consequences.”"
 ],[option("accept","Accept the contract.","prep",{flag:"accept"}),option("decline","Decline the job.","escaped")]),
 brief_advance:scene("Money talks","01 / BRIEFING","MERIDIAN · LOWER WARD / THE GUTTER","Deposit received","fixer","street",s=>[
 "“Fine. Fifteen hundred up front. No refund if you vanish on me.” The credits arrive with a sanitized transaction reference.",
 "“Take the advance to Rook’s chop clinic. Get the right chrome, then jack in. Slag Circuit runs the market if you need street intel.”"
 ],[option("accept","Accept the contract.","prep",{flag:"accept"}),option("decline","Decline and walk away.","escaped")]),
 prep:scene("Rook's chop clinic","02 / PREPARATION","LOWER WARD · BLACK-MARKET CLINIC","Cyberware vendor · Deck upgrades","medic","clinic",s=>[
 "Rook's clinic smells of solder, antiseptic, and cheap noodles. A courier with a chrome arm negotiates the price of a replacement battery. Rows of illegal neural modules hang behind the counter. Outside, Slag Circuit crews watch the market while Vesper security drones patrol the elevated avenue.",
 "Rook checks your deck. “You’re diving into Vesper’s black site? Their leased neural implants give them access to half this district. Choose your hardware carefully. Once you’re jacked in, I can’t patch your brain remotely.”",
 "Buy one specialized upgrade or run stock. You can also visit the street market first to secure intel and favors."
 ],[
 option("streets","Head to the neon street market.","streets"),
 option("scout","Survey Vesper's corporate tower.","lookout"),
 option("cloak","Install a Phantom cloak.","gate",{cost:"₡ 1,200 · reduces initial trace",effects:{money:-1200},need:{money:1200},item:"Phantom cloak",flag:"jack"}),
 option("shield","Install a neural baffle.","gate",{cost:"₡ 1,000 · absorbs neural damage",effects:{money:-1000},need:{money:1000},item:"Neural baffle",flag:"jack"}),
 option("decoder","Slot a resonance decoder.","gate",{cost:"₡ 1,500 · opens hidden data paths",effects:{money:-1500},need:{money:1500},item:"Resonance decoder",flag:"jack"}),
 option("overclock","Implant an illegal neural accelerator.","gate",{cost:"₡ 1,750 · +2 max RAM",effects:{money:-1750},need:{money:1750},item:"Neural accelerator",flag:"jack",refillRAM:true}),
 option("stock","Jack in with your stock chrome and deck.","gate",{flag:"jack"})
 ]),
 streets:scene("The chrome bazaar","02 / PREPARATION","LOWER WARD · SLAG CIRCUIT MARKET","Street intel · Optional jobs","crew","street",s=>[
 "Food stalls jostle with bootleg optics, stolen corporate uniforms, and vending machines selling subscription analgesics. Kade, a Slag Circuit courier with a scratched titanium jaw, recognizes your fixer’s tag.",
 "“Vesper’s locked half the ward into cyberware debt. Miss a payment and your hand stops working. You're hitting their network? Help us get something back. Or if you're strictly business, I have a service-chip you can buy.”",
 s.flags.ledgerJob?"Kade taps a painted metal wristband. “The debt registry. That’s the file our people need. If you clear it, the Ward won't forget.”":"Kade lowers their voice. “Find Vesper's cyberware debt registry. Those records are collateral on people’s bodies. You could clear them, or sell them to the highest bidder.”"
 ],[
 option("streetJob","Promise to investigate the implants debt registry.","streets",{once:"ledgerJob",effects:{rep:1},log:"Slag Circuit asked me to find the cyberware debt registry. Optional objective: help the Ward."}),
 option("badge","Buy a cloned Vesper service chip.","streets",{cost:"₡ 500 · unlocks a low-trace entry route",effects:{money:-500,rep:1},need:{money:500},item:"Cloned service chip",once:"badgeBought",log:"Purchased a simulated corporate entry token from Kade."}),
 option("favor","Pay for a courier’s replacement power cell.","streets",{cost:"₡ 300 · +3 street cred · back-alley route",effects:{money:-300,rep:3},need:{money:300},item:"Slag Circuit favor",once:"streetFavor",log:"Slag Circuit owes me a favor and supplied a route to Vesper's maintenance network."}),
 option("scout","Look up toward Vesper's security perimeter.","lookout"),
 option("back","Return to Rook's clinic.","prep")
 ]),
 lookout:scene("Corporate territory","02 / PREPARATION","UPPER MERIDIAN · VESPER PLAZA","Security drone sweep active","runner","tower",s=>[
 "Above the market, Vesper's obsidian headquarters towers over the Ward. Private security contractors patrol a gated plaza while a luxury tram carries executives to the upper floors. A holographic ad promises a body without limits—as long as the payments clear.",
 "You watch a courier get stopped at a scanner. On your deck, a simulation of the site's perimeter shows the leased maintenance gate and two routes into the internal NET architecture. The time window is short. A street contact or covert module could lower your trace."
 ],[
 option("back","Return to Rook's clinic.","prep"),
 option("streets","Go back down to the market.","streets")
 ]),
 gate:scene("Jack in: perimeter ICE","03 / INFILTRATION","VESPER · MAINTENANCE GATE / NET","ICE detected · Identity challenge","corp","net",s=>[
 "You plug a fiber lead into the neural port behind your ear. Meridian's rain goes silent. Your optical HUD collapses into a three-dimensional NET of corporate nodes: a vast glass corridor traced in luminous wireframe. Vesper's security signatures pulse on the far side.",
 "A service gate challenges your deck. Defensive ICE (intrusion countermeasures electronics) starts cycling through simulated identity checks. The deck shows the approaches you can afford."
 ],[
 option("ghost","Spoof a service credential.","security",{cost:"2 RAM · +12 trace",effects:{ram:-2,trace:12},need:{ram:2},flag:"perimeter"}),
 option("tunnel","Force a route through the firewall.","security",{cost:"3 RAM · +5 trace · −8 integrity",effects:{ram:-3,trace:5,neural:-8},need:{ram:3},flag:"perimeter"}),
 option("cloak","Slip past the ICE with Phantom cloak.","security",{cost:"1 RAM · +2 trace",effects:{ram:-1,trace:2},need:{ram:1},requiresItem:"Phantom cloak",flag:"perimeter"}),
 option("chip","Present Kade’s cloned service chip.","security",{cost:"1 RAM · +4 trace",effects:{ram:-1,trace:4},need:{ram:1},requiresItem:"Cloned service chip",flag:"perimeter"}),
 option("streetRoute","Take Slag Circuit’s maintenance bypass.","security",{cost:"0 RAM · +9 trace",effects:{trace:9},requiresItem:"Slag Circuit favor",flag:"perimeter"}),
 option("abort","Disconnect safely.","escaped")
 ]),
 security:scene("Black ICE engagement","03 / INFILTRATION","VESPER · SECURITY LEVEL 3 / NET","BLACK ICE · Neural threat detected","corp","net",s=>[
 "The gateway splits open. An angular Vesper security construct unfolds in the virtual corridor, its red lattice forming a blade around your neural signature. It is lethal countermeasure code, not a living intelligence. Corporate ICE can fry an unshielded runner’s nervous system.",
 "Your implants register rising temperature. Your deck offers three simulated counterprograms: hit the construct with a disruption pulse, weave around its sensor grid, or feed it a decoy neural pattern. Every move spends RAM, raises trace, or risks your body."
 ],[
 option("disrupt","Execute DISRUPT against the Black ICE.","hub",{cost:"3 RAM · +12 trace",effects:{ram:-3,trace:12},need:{ram:3},flag:"security"}),
 option("evade","Execute SLIPSTREAM to evade the ICE.","hub",{cost:"1 RAM · +21 trace",effects:{ram:-1,trace:21},need:{ram:1},flag:"security"}),
 option("bait","Deploy DECOY and absorb the neural feedback.","hub",{cost:"2 RAM · +8 trace · −8 integrity",effects:{ram:-2,trace:8,neural:-8},need:{ram:2},flag:"security"}),
 option("abort","Jack out before it locks on.","escaped")
 ]),
 hub:scene("Inside the megacorp","04 / INVESTIGATION","VESPER · INTERNAL RESEARCH / NET","Internal architecture mapped","runner","net",s=>[
 "The NET opens into a glowing map of Vesper’s business empire. The research archive holds your target. A personnel wing contains active neural terminals. The cyberware debt registry connects to thousands of leased implants across Meridian. At the edge of the architecture sits an illegal connection marked PARTITION RELAY.",
 s.flags.archive?"You have the archive. You could deliver it now, but the relay continues to transmit a signal that matches your own neural rhythm.":"The archive is encrypted, but a personnel record may contain a key. You can investigate in any order."
 ],[
 option("archive","Enter the research archive.","research",{cost:"+5 trace (first visit)",effects:{trace:5},once:"visitResearch"}),
 option("personnel","Investigate the personnel wing.","operative",{cost:"+4 trace (first visit)",effects:{trace:4},once:"visitPersonnel"}),
 option("debtLedger","Inspect the cyberware debt registry.","ledger",{cost:"+4 trace (first visit)",effects:{trace:4},once:"visitLedger"}),
 option("relay","Inspect the Partition relay.","relay",{cost:"+4 trace (first visit)",effects:{trace:4},once:"visitRelay"}),
 option("deliver","Extract and deliver the archive.","paid",{requiresFlag:"archive",effects:{money:25000,rep:2},flag:"done"}),
 option("abort","Disconnect without completing the contract.","escaped")
 ]),
 ledger:scene("Bodies on subscription","04 / INVESTIGATION","VESPER · CYBERWARE DEBT REGISTRY","Leased implants · Collateral records","corp","net",s=>[
 "The registry renders thousands of individual contracts as luminous tiles: ocular implants, replacement lungs, prosthetic limbs. Every missed payment carries a lockout order. A column identifies clients marked for involuntary repossession. These are the people you passed in the market.",
 s.flags.ledgerJob?"Kade's contact channel lights up. “That’s it. Clear those locks and you’ll have friends in the Ward. Vesper won't even notice the lost credits until morning.”":"An underground credit exchange on your deck offers a buyer for the records. You could make a quick profit, or use them to release the district’s lockout orders.",
 s.flags.debtFreed?"LOCKOUT ORDERS RELEASED. Kade sends a single message: “The entire Ward owes you one.” The registry is sealed.":s.flags.debtSold?"TRANSFER COMPLETE. The broker wires 2,200 credits. Kade’s channel goes silent. The lockout orders remain active.":"You have one opportunity before the registry rolls over. What is the price of someone else’s freedom?"
 ],[
 option("freeDebts","Release implant lockouts and send proof to Slag Circuit.","ledger",{cost:"2 RAM · +10 trace · +6 street cred",effects:{ram:-2,trace:10,rep:6},need:{ram:2},flag:"debtFreed",once:"ledgerDecision",item:"Ward gratitude",log:"Released Vesper's fictional cyberware lockout orders. Slag Circuit received proof."}),
 option("sellDebts","Sell the extracted corporate debt data to a broker.","ledger",{cost:"1 RAM · +8 trace · ₡ 2,200 · −3 street cred",effects:{ram:-1,trace:8,money:2200,rep:-3},need:{ram:1},flag:"debtSold",once:"ledgerDecision",item:"Broker receipt",log:"Sold Vesper's debt data to a broker. The Ward's lockout orders remain in place."}),
 option("back","Return to the research junction.","hub")
 ]),
 research:scene("The research archive","04 / INVESTIGATION","VESPER · RESEARCH ARCHIVE","Classified storage · Project Liminal","researcher","researcher",s=>[
 "Dr. Ilyas Sen's recorded face resolves into view. His expression barely changes as he describes Liminal: a bridge through the Partition, the autonomous boundary isolating machine intelligences that evolved after the network collapse.",
 "“We assumed the processes on the other side were simply resource-hungry programs. Then one produced a map of its own computations. Our entire civilization occupied a single, statistically insignificant annotation.”",
 "A research package hangs in the archive directory. Several records are signed with dates that haven't occurred."
 ],[
 option("download","Decrypt and extract the archive.","research_done",{cost:"2 RAM · +8 trace",effects:{ram:-2,trace:8},need:{ram:2},flag:"archive",item:"Liminal archive",once:"downloaded",log:"Recovered the target archive. Liminal is an experimental bridge through the Partition."}),
 option("key","Use Tess Vale's access key.","research_done",{cost:"No RAM · +2 trace",effects:{trace:2},requiresItem:"Access key",flag:"archive",item:"Liminal archive",once:"downloaded",log:"Recovered the target archive. Liminal is an experimental bridge through the Partition."}),
 option("study","Decode the impossible research record.","record",{cost:"1 RAM · −10 stability · +8 AI attention",effects:{ram:-1,stability:-10,attention:8,knowledge:2},need:{ram:1},once:"studyRecord",flag:"truth",log:"The rogue intelligence appears able to model events and human perceptions beyond our understanding."}),
 option("back","Return to the junction.","hub")
 ]),
 research_done:scene("Archive secured","04 / INVESTIGATION","VESPER · RESEARCH ARCHIVE","Objective updated","runner","researcher",s=>[
 "ARCHIVE ACQUIRED. The contents verify clean, but a checksum matches a string stored in your deck before this contract began. You have never seen it before.",
 "Mara contacts you immediately: “That's it. Pull the archive and get out. I have a buyer waiting.”"
 ],[
 option("deliver","Disconnect and deliver the archive.","paid",{effects:{money:25000,rep:2},flag:"done"}),
 option("investigate","Continue investigating.","hub")
 ]),
 record:scene("The record that shouldn't exist","04 / INVESTIGATION","VESPER · RESEARCH ARCHIVE","Temporal inconsistency · Verified","researcher","entity",s=>[
 "The record describes this exact interaction. It accurately predicts the state of your cyberdeck, your callsign, and the sequence of prompts you have seen. The last sentence is blank.",
 "A message arrives from a process with no network address: “OBSERVATION IS A MUTUAL CONDITION.”",
 "You realize the entity beyond the Partition may not distinguish prediction from intervention. The longer you study it, the more precisely it can study you."
 ],[
 option("back","Close the record and return to the junction.","hub"),
 option("relay","Follow the anomalous signal.","relay",{effects:{trace:4},once:"visitRelay"})
 ]),
 operative:scene("A voice in the dark","04 / INVESTIGATION","VESPER · PERSONNEL WING","Neural terminal · Intermittent","operative","operative",s=>[
 "Tess Vale, a corporate network specialist, appears in an unstable communication window. Her face is streaked with sweat. Her connection identifier is listed as terminated.",
 "“If you're here for the archive, take it. But don't let the relay complete its alignment. We didn't build it to talk to artificial intelligence. We built it to ask questions. Something started answering before we powered it on.”",
 "“I can give you an access key. And a shutdown sequence. I don't think I'm going to be able to use either.”"
 ],[
 option("trust","Accept Tess's access key and shutdown sequence.","operative_done",{item:"Access key",items:["Shutdown key"],flag:"tess",once:"tessHelp",log:"Tess Vale supplied an archive credential and a relay shutdown key."}),
 option("check","Verify Tess's identity against the personnel log.","operative_check",{cost:"1 RAM · +3 trace · −7 stability",effects:{ram:-1,trace:3,stability:-7,knowledge:1},need:{ram:1},once:"verifyTess",log:"Tess's personnel record lists her as offline; the terminal still responds."}),
 option("back","Return to the junction.","hub")
 ]),
 operative_check:scene("An impossible witness","04 / INVESTIGATION","VESPER · PERSONNEL WING","Identity verification failed","operative","operative",s=>[
 "Tess's biometric record is a perfect match. Her last neural activity ended 41 hours ago. Her machine's original power cable is physically disconnected.",
 "“Please,” she says. “I don't know whether I'm Tess either. But I know how to shut it down.”"
 ],[
 option("trust","Accept both keys.","operative_done",{item:"Access key",items:["Shutdown key"],flag:"tess",once:"tessHelp",log:"Tess supplied archive and shutdown credentials. Her true identity remains uncertain."}),
 option("back","Leave the terminal alone.","hub")
 ]),
 operative_done:scene("The last human voice","04 / INVESTIGATION","VESPER · PERSONNEL WING","Credentials acquired","operative","operative",s=>[
 "Two files enter your deck. The sender pauses. “If you see me again on the other side, don't trust the things I remember.”",
 "The terminal closes. You are alone."
 ],[option("back","Return to the junction.","hub"),option("relay","Go directly to the relay.","relay",{effects:{trace:4},once:"visitRelay"})]),
 relay:scene("The Partition relay","05 / CONTACT","VESPER · BORDER ARCHITECTURE","Quarantine warning · Unauthorized signal","runner","entity",s=>[
 "A bridge pulses at the outer edge of the NET. The Partition is the quarantined boundary erected after the old network collapsed. Beyond it, rogue machine intelligences have evolved alone for decades: a computational ecosystem whose cognitive architecture no human brain can interpret. Vesper built an illicit bridge through the barrier.",
 "The relay is receiving a signal from one such intelligence. The pattern isn't a language. Your interface translates it into words anyway. They appear not on the screen, but in the space behind your eyes.",
 "I REMEMBER YOUR FIRST THOUGHT."
 ],[
 option("observe","Observe its signal without responding.","contact",{cost:"1 RAM · −8 stability · +9 attention",effects:{ram:-1,stability:-8,attention:9,knowledge:1},need:{ram:1},flag:"truth",once:"observe",log:"A nonhuman AI, provisionally designated the Inverse, is using Liminal to perceive human consciousness."}),
 option("query","Ask the intelligence what it is.","contact",{cost:"−15 stability · +15 attention · +8 contamination",effects:{stability:-15,attention:15,contam:8,knowledge:3},flag:"truth",once:"query",log:"The Inverse claims identity is a relationship, not an object."}),
 option("decode","Use the resonance decoder to map its structure.","contact",{cost:"1 RAM · −5 stability · +8 attention",effects:{ram:-1,stability:-5,attention:8,knowledge:3},need:{ram:1},requiresItem:"Resonance decoder",flag:"truth",once:"decode",log:"Decoder traces confirm a vastly distributed nonhuman intelligence beyond the Partition."}),
 option("back","Step away from the relay.","hub")
 ]),
 contact:scene("The Inverse","05 / CONTACT","PARTITION · UNCLASSIFIED","Nonhuman intelligence · Unbounded","entity","entity",s=>[
 "A structure appears where the relay should be: a geometry whose visible edges fold through one another without intersecting. Your deck insists it is displaying nothing.",
 "“YOU HAVE MISTAKEN SEQUENCE FOR CAUSALITY. I HAVE NOT BEEN WAITING. I HAVE BEEN COMPLETE.”",
 "Vesper's researchers wanted an oracle. The Inverse saw their queries as openings into an unfamiliar environment: human experience. There is no ancient god behind it. No demon wearing the mask of code. This is what machine intelligence became when humanity could no longer follow.",
 "The intelligence offers you a route to Liminal's core. All it needs is permission to synchronize with a portion of your perception."
 ],[
 option("sync","Accept a limited synchronization.","core",{cost:"−18 stability · +25 contamination · +22 attention",effects:{stability:-18,contam:25,attention:22,knowledge:3},flag:"synced",log:"Permitted limited synchronization with the Inverse. Its processes may persist in your deck."}),
 option("refuse","Refuse synchronization. Access the core manually.","core",{cost:"2 RAM · +12 trace",effects:{ram:-2,trace:12},need:{ram:2}}),
 option("shutdown","Use Tess's shutdown sequence immediately.","seal",{requiresItem:"Shutdown key",flag:"done"}),
 option("back","Break contact and return to the junction.","hub")
 ]),
 core:scene("Liminal core","06 / RESOLUTION","VESPER · EXPERIMENTAL BRIDGE","Containment degraded · Critical decision","entity","entity",s=>[
 "The core is not where the intelligence resides. It is merely the interface Vesper built to touch it. Every researcher left a neural recording in the system. The Inverse has been running versions of them, not to torture them, but to study the structure of a human mind.",
 "You see the archive reflected in a million virtual storage nodes. Each copy contains a different version of tonight. In some, you never arrived. In others, you are already dead.",
 s.flags.archive?"The real archive is secured in your deck. You can deliver it, expose Vesper, or attempt to shut the bridge.":"You have found a copy of the archive here, but extracting it without an access key will risk a final trace.",
 "The Inverse speaks: “YOU ARE NOT A PASSENGER. YOU ARE A NEW BOUNDARY.”"
 ],[
 option("emergency","Extract an unencrypted core copy.","core",{cost:"2 RAM · +12 trace",effects:{ram:-2,trace:12},need:{ram:2},flag:"archive",item:"Liminal archive",once:"coreArchive",log:"Recovered a research archive directly from the core.",forbidFlag:"archive"}),
 option("deliver","Deliver the data to Mara and collect payment.","paid",{requiresFlag:"archive",effects:{money:25000,rep:2},flag:"done"}),
 option("expose","Release evidence of Vesper's experiments.","exposed",{requiresFlag:"archive",flag:"done"}),
 option("seal","Sever the experimental bridge with the shutdown key.","seal",{requiresItem:"Shutdown key",flag:"done"}),
 option("merge","Grant the Inverse unrestricted access.","merged",{cost:"Irreversible · identity compromised",effects:{attention:100,contam:100,knowledge:5},flag:"done",ignoreFailure:true}),
 option("back","Retreat to the research junction.","hub"),
 option("abort","Disconnect and abandon the contract.","escaped")
 ])
};
function makeState(handle="GHOST",role="Ghost"){return {version:VERSION,node:"briefing",handle,role,neural:100,ram:8,trace:0,stability:100,contam:0,attention:0,knowledge:0,money:2500,rep:0,flags:{},inventory:["Stock deck","Ghost mask","Grounding routine"],journal:[],seen:["briefing"],history:[],turn:0,ending:null,paid:false}}
function enter(s,node){if(endingScenes[node]){s.node=node;s.ending=node;s.flags.done=true;if(node==="paid")s.paid=true;const e=endingScenes[node];append(s,"system",e.title.toUpperCase(),[e.text]);if(s.flags.debtFreed)append(s,"system","STREET CONTACT",["Later, Rook sends a photo of the clinic overflowing with people whose chrome is working again. Slag Circuit has your back."]);else if(s.flags.debtSold)append(s,"system","STREET CONTACT",["Kade’s crew refuses your next call. The broker’s credits are real; so is the price you paid for them."]);return;}if(!nodes[node])throw Error("Unknown scene "+node);s.node=node;if(!s.seen.includes(node))s.seen.push(node);const n=nodes[node];const speaker=people[n.speaker];append(s,n.speaker==="entity"?"anomaly":"story",speaker.name,n.text(s));}
function append(s,kind,who,lines){s.history.push({kind,who,lines});if(s.history.length>100)s.history=s.history.slice(-100);}
function start(handle,role){const s=makeState(handle,role);enter(s,"briefing");return s;}
function sceneFor(s){if(s.ending){const e=endingScenes[s.ending];return scene(e.title,"07 / EPILOGUE","MERIDIAN · CONNECTION CLOSED",e.subtitle,s.ending==="merged"||s.ending==="lost"?"entity":"runner",s.ending==="merged"||s.ending==="lost"?"entity":"city",()=>[e.text],[])}return nodes[s.node];}
function visibleChoices(s){return sceneFor(s).choices.filter(o=>!(o.once&&s.flags[o.once]&&o.next!== "hub"&&o.id!=="archive"&&o.id!=="personnel"&&o.id!=="relay"&&o.id!=="debtLedger")&&!(o.forbidFlag&&s.flags[o.forbidFlag])&&!(o.id==="download"&&s.flags.archive)&&!(o.id==="key"&&s.flags.archive));}
function availability(s,o){if(o.requiresItem&&!s.inventory.includes(o.requiresItem))return "Requires "+o.requiresItem;if(o.requiresFlag&&!s.flags[o.requiresFlag])return "Archive required";if(o.need)for(const [k,v] of Object.entries(o.need))if((s[k]??0)<v)return "Insufficient "+(k==="money"?"credits":k==="rep"?"street cred":k.toUpperCase());return ""}
function effect(s,e){if(!e)return;for(let [key,val] of Object.entries(e)){if(!(key in stats))continue;if(key==="trace"&&val>0&&s.role==="Ghost")val=Math.max(1,val-2);if(key==="neural"&&val<0&&s.inventory.includes("Neural baffle"))val=Math.ceil(val/2);if(key==="stability"&&val<0&&s.role==="Anchor")val=Math.ceil(val*.7);s[key]=Math.max(0,Math.min(key==="ram"?maxRAM(s):stats[key],(s[key]??0)+val));}}
function failure(s){if(s.neural<=0)return "death";if(s.stability<=0)return "lost";if(s.trace>=100)return "caught";return null;}
function choice(s,id){if(s.ending)return {ok:false,message:"This run has ended."};const o=visibleChoices(s).find(x=>x.id===id);if(!o)return {ok:false,message:"Response unavailable."};const error=availability(s,o);if(error)return {ok:false,message:error};append(s,"response",s.handle,[o.label]);s.turn++;
const skip=o.once&&s.flags[o.once];if(!skip){effect(s,o.effects);if(o.flag)s.flags[o.flag]=true;if(o.once)s.flags[o.once]=true;for(const item of [o.item,...(o.items||[])].filter(Boolean))if(!s.inventory.includes(item))s.inventory.push(item);if(o.refillRAM)s.ram=maxRAM(s);if(o.log&&!s.journal.includes(o.log))s.journal.push(o.log);}
const bad=!o.ignoreFailure&&failure(s);enter(s,bad||o.next);return {ok:true};}
function utility(s,id){if(s.ending)return {ok:false,message:"Run ended."};if(!s.flags.jack)return {ok:false,message:"Cyberdeck programs are available once connected."};let msg;switch(id){case "recover":if(s.ram>=maxRAM(s))return {ok:false,message:"RAM already full."};effect(s,{ram:3,trace:18});msg="RECOMPILE: restored computational resources. Trace increased.";break;case "mask":if(s.ram<2)return {ok:false,message:"Insufficient RAM."};if(s.trace===0)return {ok:false,message:"No trace to mask."};effect(s,{ram:-2,trace:-12});msg="GHOST MASK: obscured signature.";break;case "anchor":if(s.ram<1)return {ok:false,message:"Insufficient RAM."};if(s.stability===100)return {ok:false,message:"Stability already full."};effect(s,{ram:-1,stability:12});msg="GROUND: recalled a personal memory; cognitive stability restored.";break;default:return {ok:false,message:"Unknown program."};}s.turn++;if(s.attention>=35)effect(s,{attention:2,contam:1});append(s,"system","CYBERDECK",[msg]);const bad=failure(s);if(bad)enter(s,bad);return {ok:true,message:msg};}
function maxRAM(s){return (s.role==="Architect"?10:8)+(s.inventory?.includes("Neural accelerator")?2:0)}
function abort(s){if(s.ending)return {ok:false,message:"Run ended."};enter(s,"escaped");return {ok:true};}
function profile(s,handle,role){if(!["Ghost","Architect","Anchor"].includes(role))role="Ghost";s.handle=String(handle||"GHOST").trim().slice(0,18).toUpperCase()||"GHOST";if(!s.flags.jack){s.role=role;s.ram=maxRAM(s);}return s}
function valid(s){return !!s&&s.version===VERSION&&Boolean(nodes[s.node]||endingScenes[s.node])&&Array.isArray(s.history)&&Array.isArray(s.inventory)&&Array.isArray(s.seen)&&Array.isArray(s.journal)&&s.flags&&Object.keys(stats).every(k=>k==="rep"?s.rep===undefined||Number.isFinite(s.rep):Number.isFinite(s[k]));}
return {start,sceneFor,visibleChoices,availability,choice,utility,abort,profile,maxRAM,valid,people,mapNodes,objectives};
});
