// Tutti i contenuti dei progetti stanno qui: le pagine si generano da questo file.
const PROGETTI = {
 sbang:{nome:'SBANG',
  img:['sbang-1','sbang-2','sbang-4','sbang-3'],
  alt:{it:'Orologio SBANG',en:'SBANG watch'},
  it:{breve:'Un orologio analogico ripensato da capo: nome, forma, funzioni e brevetti.',},
  en:{breve:'An analogue watch rethought from scratch: name, form, functions and patents.',}},
 tooa:{nome:'TOOA',
  img:['tooa-1','tooa-3','tooa-2','tooa-4'],
  alt:{it:'Ape Piaggio allestita per TOOA',en:'Piaggio Ape outfitted for TOOA'},
  it:{breve:'Un’Ape Piaggio che consegna, promuove e diventa gelateria.',},
  en:{breve:'A Piaggio Ape that delivers, promotes and turns into a gelato bar.',}},
 'sound-fidelity':{nome:'Sound Fidelity',
  img:['sound-1','sound-2','sound-4','sound-3'],
  alt:{it:'Diffusore ARIA per Sound Fidelity',en:'ARIA loudspeaker for Sound Fidelity'},
  it:{breve:'ARIA, una famiglia di diffusori che parte dai materiali.',},
  en:{breve:'ARIA, a family of loudspeakers that starts from materials.',}},
 agricooltur:{nome:'Agricooltur',
  img:['agri-1','agri-3','agri-4','agri-2'],
  alt:{it:'Hortus Living, orto domestico in cucina',en:'Hortus Living, a kitchen vegetable garden'},
  it:{breve:'Hortus Living, un orto domestico integrato nella cucina.',},
  en:{breve:'Hortus Living, a vegetable garden built into the kitchen.',}}
};
// [area, cliente, progetto, pagina o immagine]
const INDICE = [
['h','Agricooltur','Wellness Grown Indoors','agricooltur'],['h','SBANG Watch','G.M.T. Redefining Time Through Innovation','sbang'],['h','Sound Fidelity','Redefining the Art of Sound','sound-fidelity'],['h','TOOA','Show Serve Delivery Everywhere','tooa'],
['i','Danisi Engineering','Cocktail Magic Cabinet'],['i','Danisi Engineering','Magic Desk'],['i','Pininfarina Extra','Proximo'],['a','Appartamento','a Città del Messico','veramonte'],['a','Cascina','in provincia di Torino','cascina'],['a','Torino','Via Sostegno'],['a','Torino','La Scala Sospesa'],['a','Torino','Casa a Colori'],['a','Torino','San Rocchetto'],['a','Milano','Via Pizzi'],['a','Milano','Androne'],['a','Torino','Facciate Torino'],['a','Milano Bovisa','Nuova Trattoria Gasometro'],['i','Ridisegno','Agenzia di Servizi per il Mercato Immobiliare','ridisegno'],['i','Tecno','Sit-Stand'],
['p','Aurora','Verba Volant'],['p','Brionvega','Plus'],['p','Danisi Engineering','Magic Box'],['p','Domahidy Bike','Snow Bike'],['p','Ferrero','APE Street Food'],['p','Fresco Cycles','Dropout'],['p','Fresco Cycles','Redemption'],['p','Fresco Cycles','Secco'],['p','GTT','Stop Sign'],['p','Hennessy','Cognac V.S.O.P.'],['p','Kiteloose','Jelly Fish'],['p','Kiteloose','Shrimp'],['p','Kuroshiro','ENSO Rims'],['p','Lavazza','I Am Sailing'],['p','Locomotive Cycles','Take The Long Way Home'],['p','Magneti Marelli','TFT FIAT 500'],['p','Niner Bikes','Gravità Zero','gravita-zero'],['p','Nutella / Interni','Stick_It'],['p','Parco Avventura Veglio','Zip Zag Line'],['p','Recreational Vehicles','Kit Off-Road'],['p','Recreational Vehicles','Barcaggio'],['p','Recreational Vehicles','Saleccia'],['p','Recreational Vehicles','Shepherd'],['p','Reikon','Stem'],['p','Technogym','Urban Bike'],['p','Viral Bikes','Off-Road Bicycle'],
['t','Ferrero','Casetta Pop-Up'],['t','Villaggio di Natale','','villaggio-di-natale'],['t','Wonder Ville','','wonder-ville']];
const CLIENTI='Agricooltur, AI Studio, Astor City Car, Aurora, Brionvega, Sumo Design, Chris Bangle Associates, Danisi Engineering, Design Gang, Domahidy Bikes, El Ultimo Grito, Nutella Ferrero, Fresco Cycles, GTT Torino, Hugh Dutton Associates, Hennessy, IED, Juan Navarro Baldeweg Asociados, Kiteloose, Kuroshiro Rims, Lavazza, Locomotive Cycles, Niner Bikes, Magneti Marelli, Pininfarina Extra, Reikon Stem, SBANG Watch, Soema, Sound Fidelity, Technogym, Tecno, TOOA, Studio Benedetto Camerana, Studio Fuksas, Studio Rosental, Viral Bikes';

// Foto gia' disponibili per gli altri progetti (nome progetto: file). Senza foto si vede un riquadro di esempio.
const FOTO={'Magic Box':'magicbox','Snow Bike':'snowbike','Cognac V.S.O.P.':'hennessy','Verba Volant':'aurora','Redemption':'redemption'};
