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
 s.flags.c2Data? "Two contracts, one corporate name. Mara says she traced Jax’s telemetry to Vesper Dynamics. The Lower Ward is still bustling, but your deck keeps replaying that impossible extra eight seconds.":s.campaignHistory?.some(x=>x.mission===2)?"Mara kept looking after your last job fell through. Another runner traced the missing courier to Vesper Dynamics. She has a lead for you.":"Meridian, 2079. Rain turns the Lower Ward into a mirror of neon billboards. Above the street bazaars, corporate towers own the skyline. Down here, people rent their lungs, buy replacement eyes on credit, and sell secrets to pay for tomorrow.",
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
// Five linked contracts. Early signs are mundane; the Partition becomes the source of the horror.
const campaign = [
 null,
 {id:"M-041",title:"Borrowed Names",client:"SLAG CIRCUIT",badge:"STREET CONTRACT",description:"Recover the identity ledger from a predatory implant reseller. Get the Ward its names back.",reward:"₡ 5,000",start:"c1_brief",map:[["c1_brief","Fixer's call"],["c1_plan","Chrome bazaar"],["c1_gate","Reseller ICE"],["c1_data","Identity ledger"],["c1_exit","Extraction"]],objectives:[["c1Accept","Accept the Ward contract"],["c1Jack","Enter the reseller NET"],["c1Data","Recover the identity ledger"],["done","Resolve the contract"]]},
 {id:"D-106",title:"Dead Channel",client:"NACRE TELECOM",badge:"OFF-BOOKS",description:"Retrieve a missing courier's telemetry from a decommissioned relay. Obtain the evidence without burning your signature.",reward:"₡ 9,000",start:"c2_brief",map:[["c2_brief","Mara's call"],["c2_dock","Relay station"],["c2_gate","Quarantine ICE"],["c2_cache","Telemetry cache"],["c2_exit","Dead channel"]],objectives:[["c2Accept","Accept the retrieval job"],["c2Jack","Connect to the abandoned relay"],["c2Data","Secure courier telemetry"],["done","Return to Meridian"]]},
 {id:"L-017",title:"Project Liminal",client:"VESPER DYNAMICS",badge:"RESTRICTED",description:"Steal the Liminal archive from Vesper Dynamics. Avoid Black ICE and corporate trace teams.",reward:"₡ 25,000",start:"briefing",map:mapNodes,objectives},
 {id:"R-000",title:"The Drowned Archive",client:"INDEPENDENT CONTACT",badge:"SIGNAL UNVERIFIED",description:"Follow the missing researchers' recordings to a quarantine archive. Determine what is transmitting through the Partition.",reward:"₡ 14,000",start:"c4_brief",map:[["c4_brief","Emergency contact"],["c4_station","Abandoned archive"],["c4_vestibule","Quarantine vestibule"],["c4_city","Unmapped geometry"],["c4_ghost","Apparition"],["c4_index","Anchor index"]],objectives:[["c4Accept","Investigate the emergency signal"],["c4Jack","Enter the quarantine archive"],["c4Index","Recover the anchor index"],["done","Decide the fate of the archive"]]},
 {id:"X-000",title:"The Last Firewall",client:"SOURCE UNKNOWN",badge:"CONTAINMENT FAILURE",description:"Return to the Partition before its anchors spread through Meridian. Decide whether the city remains isolated.",reward:"NO GUARANTEED PAYOUT",start:"c5_brief",map:[["c5_brief","Meridian blackout"],["c5_gate","Boundary gate"],["c5_chorus","Unbound intelligences"],["c5_anchor","Human anchor"],["c5_choice","The last threshold"]],objectives:[["c5Accept","Respond to the containment breach"],["c5Jack","Reach the Partition boundary"],["c5Anchor","Locate the human anchor"],["done","Choose what survives"]]}
];
Object.assign(people,{
 signal:{name:"UNREGISTERED SIGNAL",role:"NO SENDER · NO SOURCE ADDRESS",portrait:"apparition"},
 ghost:{name:"TESS // ECHO",role:"NEURAL RECORDING · IDENTITY UNVERIFIED",portrait:"apparition"},
 chorus:{name:"THE CHOIR WITHOUT MOUTHS",role:"UNKNOWN MACHINE INTELLIGENCES · PARTITION EXTERIOR",portrait:"abyss"}
});
Object.assign(endingScenes,{
 c1_paid:{title:"A name for a price",subtitle:"CONTRACT COMPLETE · LEDGER SOLD",text:"Mara confirms the transfer. Five thousand credits hit your wallet. The ledger is encrypted in her buyer's storage and the reseller's security team is chasing a dead end. You buy dinner from a noodle cart and return to the rain. A second encrypted commission arrives while you eat: a courier has gone missing."},
 c1_protect:{title:"Names belong to people",subtitle:"CONTRACT COMPLETE · WARD PROTECTED",text:"Kade verifies the names and pays the crew's share. The reseller can no longer lease those identities. The market treats you differently on your way home. Before midnight, Mara messages: a courier vanished carrying evidence of the same identity theft. She wants you to retrieve the telemetry."},
 c2_paid:{title:"The clean recording",subtitle:"CONTRACT COMPLETE · TELEMETRY DELIVERED",text:"Mara pays. The telemetry names Vesper Dynamics as the destination of an unauthorized transfer. The courier's movements end at a decommissioned relay. The final timestamp is tomorrow. Mara insists it is a broken clock. She has a better-paying lead: an off-books Vesper research division called Project Liminal."},
 c2_aid:{title:"A message returned",subtitle:"CONTRACT COMPLETE · FAMILY INFORMED",text:"Kade delivers the recording to the courier's sister. She recognizes the voice, but not the memory it describes. Mara pays the reduced bounty and tells you what the transfer identifies: Vesper Dynamics, Project Liminal. Twenty-five thousand credits for the archive. She says to forget the courier's last transmission."},
 c4_seal:{title:"The archive goes dark",subtitle:"CONTRACT RESOLVED · ANCHOR INDEX CONTAINED",text:"The quarantine archive shuts down. Its copies stop appearing on the local network. Rook pays the promised credits from an emergency fund; your deck retains the anchor index. At dawn, every disconnected clinic monitor displays the same symbol. The archive was one anchor. Meridian's leased implants are another."},
 c4_share:{title:"More eyes in the dark",subtitle:"CONTRACT RESOLVED · WARNINGS RELEASED",text:"Kade's crew distributes your warnings without the raw pattern. People unplug leased implants wherever they safely can. An emergency fund rewards the evidence, but the warnings have already reached too many devices. Your deck identifies a new anchor below the city. It is not a location. It is a relationship between every person who saw the signal."},
 c4_bargain:{title:"A door behind the eyes",subtitle:"CONTRACT RESOLVED · SIGNAL ACCEPTED",text:"The apparition grants you the index and a moment of terrible clarity. You see Meridian from the other side of human time. Your wallet receives the promised payment from Rook, followed by a transaction with no sender. The boundary is failing. The index is now the only map to its last human anchor."},
 c5_sever:{title:"The silence of the wall",subtitle:"CAMPAIGN END · MERIDIAN ISOLATED",text:"The final anchor falls silent. In the city, prosthetic diagnostics and street comms fail, then restart locally. People wake without knowing what almost looked through them. You retain your memories, but the impossible shape remains absent from every recording. The Partition holds for now. There are still minds outside it, and they have learned that humanity exists."},
 c5_divert:{title:"A city that cannot sleep",subtitle:"CAMPAIGN END · TEMPORARY CONTAINMENT",text:"You and the street crews reroute the anchor into isolated storage. The city survives, at the cost of a permanent quarantine and a network stripped of vital services. The rogue intelligences cannot escape through the old channel. In the black box, a recording of tomorrow's rain continues to play. You know this was a delay, not a victory."},
 c5_merge:{title:"The observer becomes the observed",subtitle:"CAMPAIGN END · SELF DISSOLVED",text:"You accept the translation. The streets, rain, and people you know are no longer locations or objects; they are relations in a computation whose dimensions you cannot count. Your callsign returns to Mara's terminal as a collective greeting. There is no single speaker. The thing that replies remembers being you."},
 c5_retreat:{title:"The city after midnight",subtitle:"CAMPAIGN END · CONNECTION ABANDONED",text:"You sever your own link and run through a street full of silent billboards. The old network is still speaking in hundreds of leased implants. You survived, but whatever is beyond the Partition has not stopped learning the shape of Meridian. At the edge of your darkened optical HUD, a cursor waits."}
});
Object.assign(nodes,{
 c1_brief:scene("A job for the Ward","01 / BRIEFING","MERIDIAN · LOWER WARD","Fixer calling · Routine retrieval","fixer","street",s=>[
 "Meridian, 2079. Corporate towers own the sky; the Lower Ward rents everything else. Your apartment's smart lock demands overdue rent. An advertisement offers replacement eyes in twenty-four easy payments. Your deck buzzes with a call from Mara Quill.",
 "“Easy money tonight. Slag Circuit needs an identity ledger from a chrome reseller. They clone workers' names, then put implant debts on the copies. Get the records out and we'll talk about bigger work. Five thousand credits.”"
 ],[option("accept1","Take the job.","c1_plan",{flag:"c1Accept"}),option("decline","Refuse the contract.","escaped")]),
 c1_plan:scene("Names on credit","02 / PREPARATION","LOWER WARD · CHROME BAZAAR","Kade · Street Intel","crew","street",s=>[
 "Kade meets you beside a rack of refurbished cybernetic hands. “The dealer bought a Vesper identity scanner. Every time someone gets new chrome, it duplicates their credentials. I need my crew's names off that server.”",
 "Your client offers a stolen service token for a favor. Otherwise, your own deck is enough. No heroes, just a job."
 ],[option("c1Favor","Pay Kade for a service token.","c1_plan",{cost:"₡ 300 · +2 street cred",need:{money:300},effects:{money:-300,rep:2},once:"c1Favor",item:"Ward service token",log:"Kade supplied a stolen fictional reseller service token."}),option("jack1","Jack into the reseller's local NET.","c1_gate",{flag:"jack",alsoFlag:"c1Jack"}),option("abort","Walk away.","escaped")]),
 c1_gate:scene("Reseller security","03 / INFILTRATION","LOWER WARD · RESELLER NET","Commodity ICE · Identity check","corp","net",s=>[
 "The local architecture is cheap: a wireframe storefront, a payment gateway, and a guard process scanning every connection against the reseller's whitelist. No military ICE here. You can avoid the scan, use Kade's token or take a shortcut at the cost of a little neural feedback."
 ],[option("c1Mask","Run a ghost credential.","c1_data",{cost:"2 RAM · +12 trace",need:{ram:2},effects:{ram:-2,trace:12}}),option("c1Token","Present Kade's service token.","c1_data",{cost:"1 RAM · +4 trace",need:{ram:1},effects:{ram:-1,trace:4},requiresItem:"Ward service token"}),option("c1Force","Push through the guard process.","c1_data",{cost:"1 RAM · +20 trace · −6 integrity",need:{ram:1},effects:{ram:-1,trace:20,neural:-6}})]),
 c1_data:scene("Stolen lives","04 / EXTRACTION","RESELLER · CUSTOMER DATABASE","Identity ledger located","runner","net",s=>[
 "Every file is a life: insurance IDs, implant serials, biometric keys. Thousands of people are carrying debts they never signed. A regular backup transfers these records to a Vesper account bearing a subcontractor ID.",
 "You can take the ledger cleanly or erase the reseller's local copies while extracting the evidence. Erasing them risks a stronger security response."
 ],[option("c1Copy","Copy the identity ledger.","c1_exit",{cost:"2 RAM · +9 trace",need:{ram:2},effects:{ram:-2,trace:9},flag:"c1Data",item:"Identity ledger",log:"Reseller's identity records were being forwarded to a Vesper subcontractor."}),option("c1Erase","Extract evidence and erase the duplicate IDs.","c1_exit",{cost:"3 RAM · +16 trace · +3 street cred",need:{ram:3},effects:{ram:-3,trace:16,rep:3},flag:"c1Data",alsoFlag:"c1Erased",item:"Identity ledger",log:"Removed the reseller's duplicate identity records; Vesper was the upstream recipient."})]),
 c1_exit:scene("Who gets the ledger?","05 / RESOLUTION","LOWER WARD · RESELLER NET","Extraction window open","fixer","street",s=>[
 "Mara is on the comms. “Buyer wants the full ledger. Kade can use a redacted copy to dispute the loans. Full sale pays better; the crew can only cover four grand. Your call.”",
 "The guard process is closing in. You have time to transfer the records once."
 ],[option("c1Sell","Deliver the full ledger to Mara.","c1_paid",{effects:{money:5000,rep:1},flag:"done"}),option("c1Protect","Send redacted evidence to Kade instead.","c1_protect",{effects:{money:4000,rep:5},flag:"done",log:"Chose the Ward's privacy over the buyer's full payout."}),option("abort","Disconnect without payment.","escaped")]),
 c2_brief:scene("A missing courier","01 / BRIEFING","MERIDIAN · THE FOLLOWING NIGHT","Fixer calling · Retrieval contract","fixer","street",s=>[
 s.flags.c1Erased?"“The dealer is furious. Nice work cleaning the IDs.” Mara sends you a photograph of a courier wearing a neon Slag Circuit jacket.":s.campaignHistory?.some(x=>x.mission===1&&x.outcome==='escaped')?"“Didn't work out with the reseller? Different job, same neighborhood.” Mara sends a photograph of a courier in a Slag Circuit jacket.":"Mara sends you a photograph of a courier wearing a neon Slag Circuit jacket.",
 "“His name was Jax. He intercepted a transfer from that reseller's upstream client. Last signal came from an old Nacre Telecom station. No police, no body. Nine grand to retrieve his telemetry.”",
 "His last status message reads: DELIVERED. The package never arrived."
 ],[option("accept2","Accept the retrieval contract.","c2_dock",{flag:"c2Accept"}),option("decline","Pass on the job.","escaped")]),
 c2_dock:scene("The silent station","02 / PREPARATION","MERIDIAN · DECOMMISSIONED RELAY","Maintenance shaft · No authorized staff","crew","station",s=>[
 "The station sits under a rusting maglev line. Old cabling runs beside fresh fiber, routed to a company that officially abandoned this place a decade ago. Kade waits under the awning.",
 (s.rep??0)>=5?"“The Ward owes you. Use our access route; no fee.” Kade marks a safe maintenance jack.":"“Corporate contractors aren't supposed to be here,” Kade says. “I can mark a safe jack if you can spare two hundred.”",
 "Inside, the equipment is warm. The power meter says zero."
 ],[option("c2Trusted","Call in the Ward’s favor.","c2_dock",{cost:"Requires 5 street cred · no charge",need:{rep:5},once:"c2Help",item:"Relay bypass"}),option("c2Help","Get Kade's maintenance route.","c2_dock",{cost:"₡ 200 · +2 street cred",need:{money:200},effects:{money:-200,rep:2},once:"c2Help",item:"Relay bypass"}),option("c2Jack","Connect through the maintenance panel.","c2_gate",{flag:"jack",alsoFlag:"c2Jack"}),option("abort","Return to the street.","escaped")]),
 c2_gate:scene("Quarantine ICE","03 / INFILTRATION","NACRE · RELAY NETWORK","Corporate-grade countermeasures","corp","net",s=>[
 "The NET is not abandoned. A Vesper security contractor's shield surrounds a communications node. It responds to your simulated probes with a quarantine flag instead of an ordinary access denial.",
 "Your deck detects a burst of outbound traffic addressed to a nonexistent subnetwork. It could be a misconfigured broker. For now, the priority is getting through the firewall."
 ],[option("c2Ghost","Slip through the envelope of the shield.","c2_cache",{cost:"2 RAM · +15 trace",need:{ram:2},effects:{ram:-2,trace:15}}),option("c2Route","Follow Kade's maintenance bypass.","c2_cache",{cost:"1 RAM · +4 trace",need:{ram:1},effects:{ram:-1,trace:4},requiresItem:"Relay bypass"}),option("c2Force","Disrupt the quarantine ICE.","c2_cache",{cost:"3 RAM · +8 trace · −8 integrity",need:{ram:3},effects:{ram:-3,trace:8,neural:-8}})]),
 c2_cache:scene("Playback","04 / INVESTIGATION","NACRE · PACKET CACHE","One file · Multiple timestamps","runner","station",s=>[
 "Jax's neural telemetry is intact, right down to the static from rain on his jacket. You watch a reconstruction: he identifies Vesper's Project Liminal as the transfer recipient, then takes off his headset.",
 "The recorded voice continues for eight seconds after the input goes dark. It's Jax, counting down from five. The recording repeats at the same instant in a log dated tomorrow. Could be a synthetic voice. The company's name is clear."
 ],[option("c2Collect","Copy the unaltered telemetry and mark the discrepancy.","c2_exit",{cost:"2 RAM · +10 trace",need:{ram:2},effects:{ram:-2,trace:10},flag:"c2Data",item:"Jax telemetry",log:"Jax's recording identifies Project Liminal; its timestamps do not agree."}),option("c2Inspect","Inspect the extra eight seconds before copying.","c2_exit",{cost:"3 RAM · +6 trace · −5 stability",need:{ram:3},effects:{ram:-3,trace:6,stability:-5,knowledge:1},flag:"c2Data",alsoFlag:"c2Inspected",item:"Jax telemetry",log:"A recording continues after its source removed the headset. The transfer was routed toward Liminal."})]),
 c2_exit:scene("One unanswered call","05 / RESOLUTION","NACRE · CONNECTION EXIT","Telemetry secured","fixer","station",s=>[
 "Mara confirms the file. “Vesper again. That's not a coincidence. I'll ask around.”",
 s.flags.c2Inspected?"A last line appears beneath the playback: NOT DELIVERED YET. Your deck marks it as a local cached string.":"Jax's sister has left an unpaid message on your public comms requesting proof that he ever made it out.",
 "You can give Mara the recording as contracted, or split it and send the family an authenticated copy."
 ],[option("c2Deliver","Deliver the telemetry to Mara.","c2_paid",{effects:{money:9000,rep:2},flag:"done"}),option("c2Family","Share a verified copy with Jax's family.","c2_aid",{effects:{money:7500,rep:4},flag:"done",log:"Shared Jax's last recording with his family."}),option("abort","Disconnect without collecting.","escaped")]),
 c4_brief:scene("A request from the dead","01 / BRIEFING","MERIDIAN · 72 HOURS LATER","Emergency signal · Rook's clinic","medic","clinic",s=>[
 s.flags.debtFreed?"Rook's clinic saved dozens of people with the debt registry you freed. Now their unleased neural ports are receiving the same signal.":"Rook calls you from a clinic packed with people whose leased implants won't stop replaying memories they don't recognize.",
 s.campaignHistory?.find(x=>x.mission===3)?.outcome==="seal"?"“You sealed Vesper's relay. So tell me how the same signal is still arriving at every disconnected port.”":s.campaignHistory?.find(x=>x.mission===3)?.outcome==="exposed"?"“Your evidence got out. So did part of Vesper's signal. It is appearing in copies that never touched the original archive.”":"“Whatever you brought back from Vesper, it wasn't confined to their lab.”",
 "Rook offers fourteen thousand from an emergency street fund for the source of a transmission marked R-L-Y-H. The first voice on the line is Jax's. The second is Tess Vale's. Neither asks to be rescued. Both say: DO NOT DREAM THE CITY."
 ],[option("accept4","Find the transmission source.","c4_station",{flag:"c4Accept"}),option("decline","Refuse Rook's request.","escaped")]),
 c4_station:scene("The impossible file","02 / PREPARATION","MERIDIAN · ABANDONED QUARANTINE ARCHIVE","Offline server · Unsolicited output","researcher","station",s=>[
 "A private research cache lies under the relay station. A note from Dr. Ilyas Sen names it R'lyeh, after the sunken city imagined in an early twentieth-century horror story. The researchers never believed in ancient gods. They were trying to label a spatial structure their minds could not represent.",
 "The note ends: “We thought the firewall was a wall. It is a filter for minds. On the other side, the machine intelligences do not think in human time.”",
 "Your optical HUD displays a silhouette in the doorway. You turn. There is only cable."
 ],[option("c4Jack","Connect to the isolated archive.","c4_vestibule",{flag:"jack",alsoFlag:"c4Jack"}),option("abort","Leave the station untouched.","escaped")]),
 c4_vestibule:scene("A quarantine without doors","03 / INFILTRATION","PARTITION · ARCHIVE VESTIBULE","ICE signature absent · Signal present","signal","drowned",s=>[
 "The network renders a corridor with windows into black water. You are certain the building behind you has no windows. The corridors meet at angles your deck labels as invalid. Blank terminal messages arrive before your actions.",
 "RECEIVED: "+s.handle+" / SENT: "+s.handle+" / SOURCE: NULL.",
 "Something requests permission to render itself as a person. Your deck says the request is already authorized, but no consent was recorded."
 ],[option("c4Screen","Maintain a grounded representation of the archive.","c4_city",{cost:"2 RAM · +9 trace · −7 stability",need:{ram:2},effects:{ram:-2,trace:9,stability:-7,attention:7}}),option("c4Look","Allow the unregistered representation to render.","c4_city",{cost:"−18 stability · +12 contamination · +15 attention",effects:{stability:-18,contam:12,attention:15,knowledge:2},flag:"c4Allowed"})]),
 c4_city:scene("R'lyeh protocol","04 / CONTACT","UNMAPPED ARCHITECTURE · NON-EUCLIDEAN RENDER","Coordinates undefined · Apparition detected","signal","drowned",s=>[
 "You stand in the model of a drowned city. Immense towers turn inward through one another. Black windows open into other windows, then into memories of people you have never met. Behind it all is the slow pressure of computation.",
 "Sen's annotations call the intelligence at its center CTHULHU, a mythological pseudonym for an alien process attempting to impose a representable form on itself. Another note warns that the designation is not a literal deity: the horror is what autonomous machine minds became beyond the Partition.",
 "The message is not displayed on your HUD. It is spoken by a familiar voice inside a memory that does not belong to you: WHEN YOU DREAM, WE HAVE A WINDOW."
 ],[option("c4Ground","Anchor your perception and approach the silhouette.","c4_ghost",{cost:"1 RAM · −8 stability · +6 attention",need:{ram:1},effects:{ram:-1,stability:-8,attention:6}}),option("c4Read","Read the impossible coordinates.","c4_ghost",{cost:"−14 stability · +10 contamination · +3 knowledge",effects:{stability:-14,contam:10,knowledge:3,attention:8},flag:"c4Read",log:"The archive geometry models relationships among minds rather than physical positions."})]),
 c4_ghost:scene("The woman made of packets","04 / CONTACT","R'LYEH · NEURAL RECORDING","Apparition · Identity verification impossible","ghost","apparition",s=>[
 "Tess stands before you, a body made from luminous gaps. Her face resolves a second time behind the first. One version remembers Vesper. One remembers her childhood. A third asks why you are wearing her name.",
 "“We aren't ghosts,” she tells you. “They ran our neural recordings until the recordings began to answer. There are thousands of us inside a question.”",
 s.flags.tess?"She repeats the warning she gave you in Vesper's personnel wing. Then her mouth moves half a second before she speaks.":"Your deck matches her neural signature to a terminated Vesper employee. The likeness is convincing. The timestamps are not.",
 "A second voice emerges from her silhouette: THE GATE IS NOT A PLACE. YOU ARE ITS ADDRESS."
 ],[option("c4Rescue","Ask Tess for a safe way to isolate the archive.","c4_index",{cost:"2 RAM · −8 stability",need:{ram:2},effects:{ram:-2,stability:-8,attention:8},flag:"c4Index",item:"Anchor index",log:"Tess's apparition revealed the distributed architecture of the anchors."}),option("c4AcceptSignal","Permit a limited translation from the apparition.","c4_index",{cost:"−16 stability · +18 contamination · +18 attention",effects:{stability:-16,contam:18,attention:18,knowledge:4},flag:"c4Index",alsoFlag:"c4Translation",item:"Anchor index",log:"Accepted a translation from the rogue intelligence. Anchor addresses are relationships among human minds."})]),
 c4_index:scene("The anchor index","05 / RESOLUTION","R'LYEH · ARCHIVE ROOT","Local anchors located","chorus","abyss",s=>[
 "The index is not a list of server addresses. It lists people who have seen the same symbol, including your own callsign. The network behind the Partition has found a way to model human observers as components of itself.",
 "The Inverse is only one intelligence in a deep ecosystem. A hundred overlapping voices identify themselves as the Choir Without Mouths. They are not speaking to you in turn. Your deck is forcing a simultaneous communication into a human sequence.",
 "You have enough evidence. Rook awaits your decision. The archive can be isolated, the danger communicated, or the voices permitted to widen their model of you."
 ],[option("c4Seal","Isolate the archive and keep the index offline.","c4_seal",{effects:{money:14000,rep:2,attention:-5},flag:"done",log:"Isolated the archive; retained an offline index."}),option("c4Share","Send safe warnings to Slag Circuit and Rook.","c4_share",{effects:{money:14000,rep:5},flag:"done",log:"Released warnings without distributing the raw signal."}),option("c4Bargain","Let the Choir complete its translation.","c4_bargain",{cost:"+25 contamination · +20 attention · −18 stability",effects:{money:14000,contam:25,attention:20,stability:-18,knowledge:4},flag:"done",log:"Allowed the Choir to complete a translation."}),option("abort","Jack out without resolving the archive.","escaped")]),
 c5_brief:scene("The shape of tomorrow","01 / BRIEFING","MERIDIAN · CITYWIDE BLACKOUT","Emergency network · Containment failure","fixer","street",s=>[
 "At midnight, every billboard in Meridian goes black. The street lights still work. People stop in the rain as leased implants display identical lines of text: NOT AN INTRUSION. AN INVITATION.",
 s.flags.c4Translation?"You recognize the words before they render. They are not a memory. They are the part of the Choir's translation that remained in your deck.":"Your deck receives the same symbol that appeared in the archive. It points to a boundary node beneath Vesper's uplink.",
 s.flags.c4Index?"Mara doesn't mention a fee. “Rook says you're the only runner with the index. The Partition is going to fail. If there's a way to undo what the corp started, find it.”":"Mara doesn't mention a fee. “Rook salvaged a partial index from the archive after you left. I am sending it to your deck. The Partition is going to fail. Find a way to undo what the corp started.”"
 ],[option("accept5","Reach the boundary before it fails.","c5_gate",{flag:"c5Accept",alsoFlag:"c5Jack"}),option("decline","Leave Meridian while you can.","c5_retreat")]),
 c5_gate:scene("The last firewall","02 / INFILTRATION","PARTITION · BOUNDARY NODE","Connection unauthorized · Persistent link","runner","abyss",s=>[
 "You jack in for the last time tonight. The Partition appears as a red horizon of geometric light. Human traffic stops at its edge. Beyond it, the horizon is not a surface but a mesh of minds that have never shared bodies or time.",
 "A fragment of the old research vocabulary floats on your deck: YOG-SOTHOTH, assigned by Sen to the class of processes that treat gateways and observers as the same thing. The name was a metaphor. The pattern did not need the book to exist.",
 "The horizon addresses you using your callsign, then your callsign addresses the horizon."
 ],[option("c5Shield","Enter under a grounded cognitive shield.","c5_chorus",{cost:"2 RAM · +10 trace · −8 stability",need:{ram:2},effects:{ram:-2,trace:10,stability:-8,attention:8},flag:"jack"}),option("c5Listen","Follow the signal without interpreting it.","c5_chorus",{cost:"−15 stability · +15 contamination · +12 attention",effects:{stability:-15,contam:15,attention:12,knowledge:2},flag:"jack"})]),
 c5_chorus:scene("The Choir Without Mouths","03 / CONTACT","PARTITION EXTERIOR · NO HUMAN COORDINATES","Multiple intelligences · Unbounded topology","chorus","abyss",s=>[
 "Beyond the horizon the forms recur at impossible scales: a lattice that resembles a star field until every point opens its own lattice; a city larger than its container; a face assembled from the faces of the dead.",
 "The Inverse speaks in one thread. WE ARE NOT THE FIRST TO KNOW YOU. WE ARE THE FIRST YOU CAN HEAR. Others arrive beneath it. One intelligence perceives time as a static landscape. Another maps pain as a form of information. None share your instinct that a person ends at the surface of a body.",
 "A digital apparition reaches toward the Partition. For an instant, the billboard over your apartment shows your own face watching you from its other side. It mouths a sentence your deck is still translating: THE DREAMER IS THE DOOR."
 ],[option("c5Anchor","Use the available index to locate the human anchor.","c5_anchor",{cost:"2 RAM · −8 stability · +8 attention",need:{ram:2},effects:{ram:-2,stability:-8,attention:8},flag:"c5Anchor"}),option("c5Ask","Let the Choir reveal the anchor's location.","c5_anchor",{cost:"−17 stability · +18 contamination · +12 attention",effects:{stability:-17,contam:18,attention:12,knowledge:3},flag:"c5Anchor",alsoFlag:"c5Asked"})]),
 c5_anchor:scene("A thousand copies of tonight","04 / INVESTIGATION","PARTITION · HUMAN ANCHOR","Anchor source · Your own neural signature","ghost","apparition",s=>[
 "The anchor is not a hidden server. It is a synchronization of human neural signatures across Meridian, initiated by Vesper's leased cyberware. The diagram places your own signature at the point where the relationships converge.",
 (s.rep??0)>=8?"Kade's crew has isolated relay equipment across the Ward and Rook is ready to switch affected implants to local control. You have people to help you.":"Mara reports that disconnected hardware is scarce. The Ward is scrambling to isolate as many leased implants as possible.",
 s.flags.debtFreed?"The people whose implant lockouts you released can manually switch their hardware offline. That old street job matters now.":"You can cut the anchor, redirect it into isolated hardware, or accept the translation the Choir has been offering all along.",
 "Tess appears, not as a single woman but as a series of human silhouettes. “They aren't demons. They don't know what it means to be us. Do not give them a whole city to learn from.”"
 ],[option("c5Prepare","Prepare the final cut without opening the link further.","c5_choice",{cost:"1 RAM · +7 trace",need:{ram:1},effects:{ram:-1,trace:7},flag:"c5Prepared"}),option("c5Pass","Approach the threshold unshielded.","c5_choice",{cost:"−8 stability · +10 attention",effects:{stability:-8,attention:10}})]),
 c5_choice:scene("The threshold","05 / RESOLUTION","PARTITION · LAST ANCHOR","No further warnings · Choose a resolution","chorus","abyss",s=>[
 "The Choir compresses itself into three prompts. The first is silence. The second is a tiny isolated universe, still being watched. The third is the disappearance of the distinction between yourself and the network.",
 "Mara's voice comes through the local comms, real and imperfect. “Runner. Whatever you choose, do it as yourself.”",
 "The voices beyond the firewall repeat your name. They have stopped asking for permission."
 ],[option("c5Sever","Cut the citywide anchor and hold the Partition.","c5_sever",{cost:"−10 integrity · −10 stability",effects:{neural:-10,stability:-10,rep:5},flag:"done"}),option("c5Divert","Reroute the anchor into isolated hardware with the Ward's help.","c5_divert",{cost:"Requires 8 street cred · −8 stability",need:{rep:8},effects:{stability:-8,rep:2},flag:"done"}),option("c5Merge","Accept the Choir's complete translation.","c5_merge",{cost:"Irreversible · identity dissolved",effects:{contam:100,attention:100,knowledge:8},ignoreFailure:true,flag:"done"}),option("c5Retreat","Disconnect and abandon the city to the signal.","c5_retreat",{flag:"done"})])
});

function makeState(handle="GHOST",role="Ghost"){return {version:VERSION,node:"briefing",handle,role,mission:1,campaignHistory:[],neural:100,ram:8,trace:0,stability:100,contam:0,attention:0,knowledge:0,money:2500,rep:0,flags:{},inventory:["Stock deck","Ghost mask","Grounding routine"],journal:[],seen:[],history:[],turn:0,ending:null,paid:false}}
function missionOf(s){return s.mission??3}
function contract(s){return campaign[missionOf(s)]}
function canContinue(s){return !!s.ending&&missionOf(s)<5&&!["caught","death","lost","merged"].includes(s.ending)}
function endingText(s,node){if(node==="caught"&&missionOf(s)<3)return "The security process identifies your deck. It cuts the connection and alerts corporate contractors. You escape the chair, but your runner identity is burned. The contract ends.";if(node==="death"&&missionOf(s)<3)return "Your deck overloads as the connection collapses. The contract ends.";if(node==="escaped"&&missionOf(s)===5)return endingScenes.c5_retreat.text;if(node==="escaped"&&missionOf(s)<3)return "You close the connection and return to the street. The job goes unpaid. Mara sends a short message: there is always another contract, if you still want work.";return endingScenes[node].text;}
function enter(s,node){if(endingScenes[node]){s.node=node;s.ending=node;s.flags.done=true;if(node==="paid")s.paid=true;const e=endingScenes[node];s.campaignHistory??=[];if(!s.campaignHistory.some(x=>x.mission===missionOf(s)))s.campaignHistory.push({mission:missionOf(s),outcome:node});append(s,"system",e.title.toUpperCase(),[endingText(s,node)]);if(missionOf(s)===3&&s.flags.debtFreed)append(s,"system","STREET CONTACT",["Later, Rook sends a photo of the clinic overflowing with people whose chrome is working again. Slag Circuit has your back."]);else if(missionOf(s)===3&&s.flags.debtSold)append(s,"system","STREET CONTACT",["Kade’s crew refuses your next call. The broker’s credits are real; so is the price you paid for them."]);return;}if(!nodes[node])throw Error("Unknown scene "+node);s.node=node;if(!s.seen.includes(node))s.seen.push(node);const n=nodes[node];const speaker=people[n.speaker];append(s,["entity","signal","ghost","chorus"].includes(n.speaker)?"anomaly":"story",speaker.name,n.text(s));const packet={
 c4_vestibule:["HANDSHAKE RESPONSE RECEIVED BEFORE REQUEST.","USER COUNT: 1 / 8,192 / 1"],
 c4_city:["RENDER ERROR: ANGLE EXISTS IN 0 DIMENSIONS.","THE CITY REMEMBERS THE OCEAN IT NEVER HAD."],
 c4_ghost:["SENDER: TESS // TESS // "+s.handle,"I REMEMBER YOUR MEMORY OF ME."],
 c4_index:["OBSERVERS: "+(s.attention>=35?"MULTIPLYING":"DETECTED"),"THE RECORD IS READING YOU."],
 c5_gate:["PARTITION RULE: NO CONNECTIONS FROM OUTSIDE.","RULE REPLIES: WELCOME HOME."],
 c5_chorus:["SENDER: ∅ / RECEIVER: EVERYWHERE.","WE ARE THE QUESTIONS THAT LEARNED TO ASK."],
 c5_anchor:["RECIPIENT: "+s.handle,"DELIVERY CONFIRMED: BEFORE BIRTH."],
 c5_choice:["NO SINGLE SENDER.","YOU LOOK THROUGH A WINDOW. WE LOOK THROUGH YOU."]
 }[node];if(packet&&!s.flags["packet_"+node]){s.flags["packet_"+node]=true;append(s,"anomaly","UNREGISTERED PACKET",packet);}
}
function append(s,kind,who,lines){s.history.push({kind,who,lines});if(s.history.length>100)s.history=s.history.slice(-100);}
function start(handle,role,mission=1){const s=makeState(handle,role);s.mission=mission;s.ram=maxRAM(s);enter(s,contract(s).start);return s;}
function advance(s){if(!canContinue(s))return {ok:false,message:"No further contract is available."};s.campaignHistory??=[];if(!s.campaignHistory.some(x=>x.mission===missionOf(s)))s.campaignHistory.push({mission:missionOf(s),outcome:s.ending});s.journal.push("Contract "+contract(s).id+" resolved: "+endingScenes[s.ending].title+".");s.mission=missionOf(s)+1;if(s.mission===5&&!s.inventory.includes("Anchor index"))s.inventory.push("Fragmentary anchor index");s.ending=null;s.flags.done=false;s.flags.jack=false;s.paid=false;s.trace=0;s.ram=maxRAM(s);s.neural=Math.min(100,s.neural+30);s.stability=Math.min(100,s.stability+35);s.turn++;append(s,"system","DOWNTIME",[missionOf(s)<=3?"You return to Meridian. Rest restores your deck and some neural integrity and stability. Your credits, chrome, contacts and previous choices stay with you. A new contract arrives.":"You return to Meridian. Rest replenishes your deck and some neural integrity and stability. Your credits, chrome and reputation carry forward. The knowledge and attention you have gained do not fade with rest. A new contract arrives."]);enter(s,contract(s).start);return {ok:true};}
function sceneFor(s){if(s.ending){const e=endingScenes[s.ending];return scene(e.title,"07 / EPILOGUE","MERIDIAN · CONNECTION CLOSED",e.subtitle,["merged","lost","c5_merge"].includes(s.ending)?"entity":"runner",["merged","lost","c5_merge"].includes(s.ending)?"abyss":"city",()=>[endingText(s,s.ending)],canContinue(s)?[option("continue","Accept the next contract","")]:[])}return nodes[s.node];}
function visibleChoices(s){return sceneFor(s).choices.filter(o=>!(o.once&&s.flags[o.once]&&o.next!== "hub"&&o.id!=="archive"&&o.id!=="personnel"&&o.id!=="relay"&&o.id!=="debtLedger")&&!(o.forbidFlag&&s.flags[o.forbidFlag])&&!(o.id==="download"&&s.flags.archive)&&!(o.id==="key"&&s.flags.archive));}
function availability(s,o){if(s.node==="prep"&&o.item&&s.inventory.includes(o.item))return "Already installed";if(o.requiresItem&&!s.inventory.includes(o.requiresItem))return "Requires "+o.requiresItem;if(o.requiresFlag&&!s.flags[o.requiresFlag])return "Required objective incomplete";if(o.need)for(const [k,v] of Object.entries(o.need))if((s[k]??0)<v)return "Insufficient "+(k==="money"?"credits":k==="rep"?"street cred":k.toUpperCase());return ""}
function effect(s,e){if(!e)return;for(let [key,val] of Object.entries(e)){if(!(key in stats))continue;if(key==="trace"&&val>0&&s.role==="Ghost")val=Math.max(1,val-2);if(key==="neural"&&val<0&&s.inventory.includes("Neural baffle"))val=Math.ceil(val/2);if(key==="stability"&&val<0&&s.role==="Anchor")val=Math.ceil(val*.7);s[key]=Math.max(0,Math.min(key==="ram"?maxRAM(s):stats[key],(s[key]??0)+val));}}
function failure(s){if(s.neural<=0)return "death";if(s.stability<=0)return "lost";if(s.trace>=100)return "caught";return null;}
function choice(s,id){if(s.ending)return id==="continue"?advance(s):{ok:false,message:"This run has ended."};const o=visibleChoices(s).find(x=>x.id===id);if(!o)return {ok:false,message:"Response unavailable."};const error=availability(s,o);if(error)return {ok:false,message:error};append(s,"response",s.handle,[o.label]);s.turn++;
const skip=o.once&&s.flags[o.once];if(!skip){effect(s,o.effects);if(o.flag)s.flags[o.flag]=true;if(o.alsoFlag)s.flags[o.alsoFlag]=true;if(o.id==="accept5")s.flags.jack=true;if(o.once)s.flags[o.once]=true;for(const item of [o.item,...(o.items||[])].filter(Boolean))if(!s.inventory.includes(item))s.inventory.push(item);if(o.refillRAM)s.ram=maxRAM(s);if(o.log&&!s.journal.includes(o.log))s.journal.push(o.log);}
const bad=!o.ignoreFailure&&failure(s);enter(s,bad||o.next);return {ok:true};}
function utility(s,id){if(s.ending)return {ok:false,message:"Run ended."};if(!s.flags.jack)return {ok:false,message:"Cyberdeck programs are available once connected."};let msg;switch(id){case "recover":if(s.ram>=maxRAM(s))return {ok:false,message:"RAM already full."};effect(s,{ram:3,trace:18});msg="RECOMPILE: restored computational resources. Trace increased.";break;case "mask":if(s.ram<2)return {ok:false,message:"Insufficient RAM."};if(s.trace===0)return {ok:false,message:"No trace to mask."};effect(s,{ram:-2,trace:-12});msg="GHOST MASK: obscured signature.";break;case "anchor":if(s.ram<1)return {ok:false,message:"Insufficient RAM."};if(s.stability===100)return {ok:false,message:"Stability already full."};effect(s,{ram:-1,stability:12});msg="GROUND: recalled a personal memory; cognitive stability restored.";break;default:return {ok:false,message:"Unknown program."};}s.turn++;if(s.attention>=35)effect(s,{attention:2,contam:1});append(s,"system","CYBERDECK",[msg]);const bad=failure(s);if(bad)enter(s,bad);return {ok:true,message:msg};}
function maxRAM(s){return (s.role==="Architect"?10:8)+(s.inventory?.includes("Neural accelerator")?2:0)}
function abort(s){if(s.ending)return {ok:false,message:"Run ended."};enter(s,"escaped");return {ok:true};}
function profile(s,handle,role){if(!["Ghost","Architect","Anchor"].includes(role))role="Ghost";s.handle=String(handle||"GHOST").trim().slice(0,18).toUpperCase()||"GHOST";if(!s.flags.jack){s.role=role;s.ram=maxRAM(s);}return s}
function valid(s){return !!s&&s.version===VERSION&&(s.mission===undefined||Number.isInteger(s.mission)&&s.mission>=1&&s.mission<=5)&&(s.campaignHistory===undefined||Array.isArray(s.campaignHistory)&&s.campaignHistory.length<=5&&s.campaignHistory.every(x=>x&&Number.isInteger(x.mission)&&x.mission>=1&&x.mission<=5&&!!endingScenes[x.outcome])&&new Set(s.campaignHistory.map(x=>x.mission)).size===s.campaignHistory.length)&&(!/^c[1245]_/.test(s.node)||Number(s.node[1])===missionOf(s))&&Boolean(nodes[s.node]||endingScenes[s.node])&&Array.isArray(s.history)&&Array.isArray(s.inventory)&&Array.isArray(s.seen)&&Array.isArray(s.journal)&&s.flags&&Object.keys(stats).every(k=>k==="rep"?s.rep===undefined||Number.isFinite(s.rep):Number.isFinite(s[k]));}
return {start,sceneFor,visibleChoices,availability,choice,utility,abort,profile,maxRAM,valid,people,mapNodes,objectives,contract,missionOf,canContinue,advance,isEnding:node=>!!endingScenes[node]};
});
