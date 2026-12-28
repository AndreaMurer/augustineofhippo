// ABOUT, CLIENTI, NOME, CONSULTING: i testi dello studio, in italiano e in inglese
const KEYCLIENTS=['Agricooltur','AI Studio','Astor City Car','Aurora','Brionvega','Sumo Design','Chris Bangle Associates','Danisi Engineering','Design Gang','Domahidy Bikes','El Ultimo Grito','Nutella Ferrero','Fresco Cycles','GTT Torino','Hugh Dutton Associates','Hennessy','IED','Juan Navarro Baldeweg Asociados','Kiteloose','Kuroshiro Rims','Lavazza','Locomotive Cycles','Niner Bikes','Magneti Marelli','Pininfarina Extra','Reikon Stem','SBANG Watch','Soema','Sound Fidelity','Technogym','Tecno','TOOA','Studio Benedetto Camerana','Studio Fuksas','Studio Rosental','Viral Bikes'];
const STUDIO={
it:{
 w:'Progetti di Architettura, Interior, Product e Temporary Design.',
 wl:'Vedi tutti i progetti', wc:'Scopri',
 lt:'Leggi tutto',
 pc:'L’approccio e due esempi',
 pi:'Lo studio e il nome',
 a1:'<b>Augustine of Hippo è uno studio di progettazione e consulenza</b>, attivo nei settori Architettura, Interior, Product e Temporary Design.',
 a2:'Lo studio collabora con realtà che operano in diversi ambiti, entrando rapidamente in sintonia e apportando soluzioni innovative.',
 a3:'Con un approccio fuori dagli schemi, trasferisce competenze maturate in altri settori a beneficio dell’intero processo progettuale.',
 a4:'Nato nel 2021 dall’idea di <b>Andrea Murer</b> e <b>Paolo Quirico</b>, collabora con realtà che operano in diversi ambiti, entrando rapidamente in sintonia e apportando soluzioni innovative. Con un approccio fuori dagli schemi, trasferisce competenze maturate in altri settori a beneficio dell’intero processo progettuale. Dispone di un network eterogeneo e qualificato, in grado di gestire ogni fase del progetto, dalla concezione alla realizzazione.',
 vc:'Dal film Il Santo (The Saint), regia di Phillip Noyce, Paramount Pictures, 1997',nf:'“Fa’ che anche io veda le cose come tutti gli altri, purché sia il più tardi possibile”',nt:'Perché Augustine of Hippo',
 n:'<p>L’Agenzia rende omaggio a Sant’Agostino (“Augustine”), Vescovo d’Ippona (“Hippo”). L’uomo, non il Santo, diventa <b>“Augustine of Hippo”</b>.</p><p>L’invocazione che era solito ripetere, “O Signore, dammi la castità e la costanza, ma non darmele adesso”, riletta in chiave laica, dichiara la volontà di continuare a pensare fuori dalla scatola: <b>“Lead me inside the box, I told You, but not yet”</b>, “Fa’ che anche io veda le cose come tutti gli altri, purché sia il più tardi possibile”.</p><p>E un “Hippopotămus”, il comune ippopotamo, si eleva a stemma episcopale.</p>',
 c1:'Oltre a portare avanti progetti in autonomia, Augustine of Hippo ha sviluppato la capacità di operare come consulente esterno.',
 c2:'Non influenzato dalle logiche interne aziendali, AOH adotta un approccio “out of the box”, proponendo nuove chiavi di lettura e soluzioni innovative, con tecnologie e metodologie non convenzionali volte all’ottimizzazione del processo produttivo.',
 mt:'AOH può affiancare i Clienti attraverso',
 m:[['Consulenze occasionali','come ad esempio concorsi di idee'],['Consulenze periodiche “part time”','con incontri programmati'],['Consulenze a progetto “full time”','affiancando le aziende per il periodo concordato']],
 et:'Tra le ultime collaborazioni, due esempi significativi',
 e:[['Startup di citycar elettrica','AOH ha proposto soluzioni alternative per volante, strumentazione, comandi e plancia, con particolare attenzione a ergonomia e sicurezza. Per la movimentazione dei sedili, è stato ideato un modulo che all’occorrenza scompare, ottimizzando lo spazio e incrementando la versatilità del veicolo.'],['Allestimento di mezzi speciali (street food e simili)','AOH ha progettato per il mercato “after-market” un cassone in vetroresina da installare sul pianale dell’Ape Piaggio, trasformandola in un veicolo di lavoro versatile, durevole e intuitivo. Il progetto ha colmato un vuoto di mercato nell’ambito after-market, offrendo una soluzione pratica e modulare.']]},
en:{
 w:'Architecture, Interior, Product and Temporary Design projects.',
 wl:'See all projects', wc:'Discover',
 lt:'Read more',
 pc:'Our approach and two examples',
 pi:'The studio and the name',
 a1:'<b>Augustine of Hippo is a design and consultancy studio</b>, specializing in Architecture, Interior, Product, and Temporary Design.',
 a2:'The studio collaborates with companies across various sectors, quickly establishing synergy and offering innovative solutions.',
 a3:'With an unconventional approach, it applies skills and expertise gained in other fields to enrich the entire design process.',
 a4:'Founded in 2021 by <b>Andrea Murer</b> and <b>Paolo Quirico</b>, the studio collaborates with companies across various sectors, quickly establishing synergy and offering innovative solutions. With an unconventional approach, it applies skills and expertise gained in other fields to enrich the entire design process. Augustine of Hippo relies on a diverse and highly qualified network capable of managing every stage of a project, from concept to completion.',
 vc:'From the film The Saint, directed by Phillip Noyce, Paramount Pictures, 1997',nf:'“Lead me inside the box, I told You, but not yet”',nt:'Why Augustine of Hippo',
 n:'<p>The Agency pays homage to Saint Augustine (“Augustine”), Bishop of Hippo (“Hippo”). Man, not the Saint, becomes <b>“Augustine of Hippo”</b>.</p><p>The invocation that he used to repeat, “Lord, make me chaste, but not yet”, reread in a secular key, declares the desire to continue thinking outside the box: <b>“Lead me inside the box, I told You, but not yet”</b>.</p><p>And a “Hippopotămus”, the common hippopotamus, rises to an episcopal coat of arms.</p>',
 c1:'In addition to carrying out independent projects, Augustine of Hippo has developed the ability to operate as an external consultant.',
 c2:'Uninfluenced by internal corporate dynamics, AOH adopts an “out of the box” approach, offering fresh perspectives and innovative solutions through unconventional technologies and methodologies aimed at optimizing the production process.',
 mt:'AOH can support clients through',
 m:[['Occasional consultancy','such as idea competitions'],['Periodic “part-time” consultancy','with scheduled meetings'],['Project-based “full-time” consultancy','working alongside companies for the agreed period']],
 et:'Among the most recent collaborations, two notable examples',
 e:[['Electric citycar startup','AOH proposed alternative solutions for the steering system, instrumentation, controls, and dashboard, with particular attention to ergonomics and safety. For seat movement, a removable module was designed, optimizing space and increasing the vehicle’s versatility.'],['Special-purpose vehicles (street food and similar)','AOH designed an aftermarket fiberglass box to be installed on the Piaggio Ape chassis, transforming it into a versatile, durable, and intuitive working vehicle. The project addressed a gap in the aftermarket sector, providing a practical and modular solution.']]}
};

// Siti dei clienti: chi non e' in questo elenco resta come nome, senza link
const CLIENTILINK={
'Agricooltur':'https://www.agricooltur.it/','Aurora':'https://www.aurorapen.it/','Brionvega':'https://www.brionvega.com/','Chris Bangle Associates':'https://www.chrisbangleassociates.com/','Danisi Engineering':'https://www.danisieng.com/','Domahidy Bikes':'https://www.facebook.com/domahidydesigns/','Nutella Ferrero':'https://www.ferrero.it/','GTT Torino':'https://www.gtt.to.it/','Hugh Dutton Associates':'https://www.hda-paris.com/','Hennessy':'https://www.hennessy.com/en-int','IED':'https://www.ied.it/','Lavazza':'https://www.lavazza.it/it','Locomotive Cycles':'https://www.locomotivecycles.com/','Niner Bikes':'https://www.ninerbikes.eu/','Magneti Marelli':'https://www.marelli.com/','Pininfarina Extra':'https://pininfarina.it/it','SBANG Watch':'https://sbangwatch.com/','Soema':'https://soema.it/','Sound Fidelity':'https://www.soundfidelity.it/','Technogym':'https://www.technogym.com/it-IT/','Tecno':'https://www.tecnospa.com/','TOOA':'https://www.tooa.com/','Studio Benedetto Camerana':'https://www.camerana.com/','Studio Fuksas':'https://www.fuksas.com/','Viral Bikes':'https://viral.bike/','Fresco Cycles':'https://www.facebook.com/frescocycles/','Kiteloose':'https://www.facebook.com/kiteloose/','Kuroshiro Rims':'https://www.raceware.it/kuroshiro-bike/','Reikon Stem':'https://reikon.it/','Design Gang':'https://www.designgang.net/design/','El Ultimo Grito':'https://elultimogrito.website/','Juan Navarro Baldeweg Asociados':'http://www.navarrobaldeweg.net/','AI Studio':'https://www.aigroup.it/'};
