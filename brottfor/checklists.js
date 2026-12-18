// Each task has a stable ID and one instruction in each language.
// A home supplies its own equipment, linen, waste and locking instructions.
const group = (id, icon, is, en, tasks) => ({ id, icon, title: [is, en], tasks });

export const homes = {
  husafell: {
    name: 'Húsafell', street: 'Hraunbrekkur 22', image: 'husafell.webp',
    email: 'hraunbrekkur22@heimkoma.app', guide: 's1h1gb',
    equipment: group('equipment', 'waves', 'Heitur pottur og sána', 'Hot tub and sauna', [
      ['sauna', 'Slökktu á sánuofninum.', 'Switch off the sauna heater.'],
      ['water', 'Lokaðu fyrir vatnið og opnaðu niðurfallið í heita pottinum. Rofarnir eru í geymslunni við enda gestahússins, gegnt baðherberginu með sánunni.', 'Turn off the water supply and open the hot tub drain. The controls are in the storage room at the end of the guest house, opposite the bathroom with the sauna.'],
      ['brush', 'Burstaðu hliðar pottsins þegar hann er hálftómur. Láttu hann tæmast alveg.', 'Brush the sides when the tub is half empty. Let it drain completely.'],
      ['lid', 'Settu lokið á og festu spennuna. Lokið er þungt og best að tveir gangi frá því saman.', 'Replace the lid and fasten the buckle. The lid is heavy, so it’s best to lift it together.'],
    ]),
    drop: ['Skildu sængurverið eftir í geymslunni með stjórnbúnaði heita pottsins við enda gestahússins.', 'Leave the duvet cover in the storage room with the hot tub controls at the end of the guest house.'],
    waste: [
      ['bins', 'Tæmdu ruslafötur inni og tunnurnar við baðherbergisdyrnar á neðri hæðinni. Þú getur flokkað pappír, plast og skilagjaldsumbúðir sérstaklega.', 'Empty the indoor bins and the bins outside the downstairs bathroom. You can separate paper, plastic and deposit containers.'],
      ['take', 'Taktu allt sorp með þér. Skilaðu því í gámana við þjónustumiðstöðina á heimleiðinni. Sorp er ekki sótt við húsið.', 'Take all rubbish with you and use the containers at the service centre on your way home. There is no collection at the house.'],
    ],
    map: 'https://maps.app.goo.gl/5nqYzo6vTptNQiCT8',
    finish: [
      ['master', 'Slökktu á aðalrofa rafmagns við innganginn, fyrir ofan öryggiskerfið. Ekki stilla öryggiskerfið.', 'Turn off the main power switch by the entrance, above the alarm panel. Leave the alarm settings alone.'],
      ['doors', 'Læstu öllum útidyrum í aðalhúsi og gestahúsi. Skilaðu lyklinum í lyklaboxið.', 'Lock every outside door of the main house and guest house. Return the key to the lockbox.'],
    ],
  },
  akureyri: {
    name: 'Akureyri', street: 'Hafnarstræti 45', image: 'akureyri.webp',
    email: 'hafnarstraeti45@heimkoma.app', guide: 's1h2gb',
    equipment: group('equipment', 'waves', 'Pottar og arinn', 'Hot tub, cold plunge and fireplace', [
      ['fire', 'Gakktu úr skugga um að eldurinn í arninum sé alveg slokknaður. Skildu aldrei logandi eld eftir án eftirlits.', 'Make sure the fire is completely out. Never leave a burning fire unattended.'],
      ['water', 'Stilltu lykilrofa heita pottsins á OFF. Potturinn tæmist sjálfkrafa. Athugaðu að hann sé tómur.', 'Turn the hot tub key switch to OFF. The tub drains automatically. Check that it is empty.'],
      ['cover', 'Settu málmkrossinn og ábreiðuna aftur á heita pottinn.', 'Replace the metal cross and cover on the hot tub.'],
      ['tubkey', 'Skilaðu rofalyklinum í lyklaboxið við heita pottinn.', 'Return the switch key to the lockbox by the hot tub.'],
      ['cold', 'Taktu tappann úr kalda pottinum, láttu hann tæmast og settu trélokið á.', 'Pull the plug in the cold plunge, let it drain and replace the wooden lid.'],
    ]),
    drop: ['Skildu sængurverið eftir í geymslunni við ruslatunnurnar.', 'Leave the duvet cover in the storage room near the outdoor bins.'],
    waste: [
      ['bins', 'Tæmdu allar ruslafötur og flokkaðu sorpið í tunnurnar þrjár úti.', 'Empty all bins and sort the rubbish into the three bins outside.'],
      ['sort', 'Settu plast í fyrstu tunnuna, pappír og pappa í aðra og lífrænan og blandaðan úrgang í þá þriðju.', 'Put plastic in the first bin, paper and cardboard in the second, and organic and mixed waste in the third.'],
    ],
    finish: [
      ['doors', 'Læstu öllum útidyrum. Þær eru nokkrar, svo farðu milli hæða og athugaðu hverja hurð.', 'Lock all outside doors. There are several, so check each one on every floor.'],
      ['key', 'Skilaðu húslyklinum í lyklaboxið hægra megin við húsið.', 'Return the house key to the lockbox on the right side of the house.'],
    ],
  },
  reykjavik: {
    name: 'Reykjavík', street: 'Laugavegur 170', image: 'reykjavik.webp',
    illustration: true, email: 'laugavegur170@heimkoma.app',
    drop: ['Skildu sængurverið eftir í geymslunni.', 'Leave the duvet cover in the storage room.'],
    waste: [
      ['bins', 'Tæmdu allar ruslafötur og settu ruslið í ruslarennuna.', 'Empty all bins and put the rubbish down the rubbish chute.'],
    ],
    outside: group('outside', 'sun', 'Svalir', 'Balconies', [
      ['balcony', 'Taktu eigur þínar af svölunum og gakktu frá þeim.', 'Collect your belongings and leave the balconies tidy.'],
    ]),
    finish: [
      ['doors', 'Lokaðu svalahurðum og læstu íbúðinni.', 'Close the balcony doors and lock the apartment.'],
      ['key', 'Settu lykilinn aftur í lyklaboxið fyrir utan dyrnar.', 'Return the key to the lockbox outside the door.'],
    ],
  },
};

const deepClean = {
  kitchen: [
    ['counters', 'Þrífðu vask, borðplötur, borðstofuborð og stóla.', 'Clean the sink, worktops, dining table and chairs.'],
    ['appliances', 'Þrífðu helluborð og tæki sem þú notaðir, líka ofn, örbylgjuofn, loftsteikingarpott og kaffivél.', 'Clean the hob and appliances you used, including the oven, microwave, air fryer and coffee machine.'],
    ['fridge', 'Þurrkaðu úr ísskáp og athugaðu hvort eitthvað hafi lekið í frystinn.', 'Wipe out the fridge and check the freezer for spills.'],
  ],
  beds: [
    ['bedding', 'Athugaðu dýnur, sængur og kodda. Láttu okkur vita af blettum eða skemmdum.', 'Check mattresses, duvets and pillows. Let us know about stains or damage.'],
    ['tidy', 'Snyrtu rúmin og þurrkaðu af náttborðum og hillum.', 'Tidy the beds and dust bedside tables and shelves.'],
  ],
  bath: group('bath', 'shower-head', 'Baðherbergi', 'Bathrooms', [
    ['wc', 'Þrífðu og sótthreinsaðu salerni, vaska og krana.', 'Clean and disinfect toilets, sinks and taps.'],
    ['shower', 'Þrífðu sturtur og baðkör þar sem þau eru til staðar. Fjarlægðu hár úr niðurföllum.', 'Clean showers and any baths. Remove hair from the drains.'],
    ['mirror', 'Pússaðu spegla, þurrkaðu af flötum og taktu allar snyrtivörur þínar.', 'Polish mirrors, wipe surfaces and pack your toiletries.'],
  ]),
  laundry: group('laundry', 'washing-machine', 'Þvottahús', 'Laundry room', [
    ['empty', 'Tæmdu þvottavél og þurrkara og taktu allan eigin þvott.', 'Empty the washing machine and dryer. Take your own laundry with you.'],
    ['clean', 'Hreinsaðu lósíuna ef þú notaðir þurrkarann og þurrkaðu af vélum og vinnuflötum.', 'Clean the lint filter if you used the dryer. Wipe down the machines and worktops.'],
  ]),
  floors: group('floors', 'brush-cleaning', 'Gólf og yfirborð', 'Floors and surfaces', [
    ['dust', 'Þurrkaðu af húsgögnum, gluggakistum, hurðarhúnum og rofum.', 'Wipe furniture, windowsills, door handles and switches.'],
    ['vacuum', 'Ryksugaðu gólf, mottur og sófa. Mundu eftir hornum og undir rúmum.', 'Vacuum floors, rugs and sofas. Check corners and under beds.'],
    ['mop', 'Skúraðu hörð gólf og fjarlægðu bletti.', 'Mop hard floors and remove marks.'],
  ]),
};

export function checklist(home, mode) {
  const self = mode === 'self';
  const [is, en] = home.drop;
  return [
    ...(home.equipment ? [home.equipment] : []),
    group('kitchen', 'utensils', 'Eldhús og borðstofa', 'Kitchen and dining area', [
      ['food', 'Taktu eigin mat úr ísskáp, frysti og skápum. Fjarlægðu matarleifar.', 'Take your food from the fridge, freezer and cupboards. Remove leftovers.'],
      self
        ? ['dishes', 'Þvoðu allt leirtau og eldhúsáhöld. Tæmdu uppþvottavélina og raðaðu öllu á sinn stað.', 'Wash the dishes and cookware. Empty the dishwasher and put everything away.']
        : ['dishes', 'Settu óhreint leirtau í uppþvottavélina og ræstu hana ef hún var notuð. Þvoðu það sem fer ekki í vélina.', 'Load and start the dishwasher if used. Hand-wash anything that cannot go in it.'],
      ...(self ? deepClean.kitchen : [['wipe', 'Þurrkaðu upp það sem hefur hellst niður og gakktu frá borðum.', 'Wipe up spills and clear the tables.']]),
    ]),
    group('living', 'sofa', 'Stofa og sameiginleg rými', 'Living and shared spaces', [
      ['return', 'Settu húsgögn, púða, teppi, spil og aðra lausamuni aftur á sinn stað.', 'Put furniture, cushions, throws, games and other items back where they belong.'],
      ['belongings', 'Taktu persónulega muni úr öllum herbergjum, líka af baðherbergjum. Kíktu í skúffur, skápa og undir rúm.', 'Pack your belongings from every room, including bathrooms. Check drawers, cupboards and under beds.'],
      ['pets', 'Ef gæludýr var með í för skaltu fjarlægja hár og önnur ummerki bæði inni og úti.', 'If you brought a pet, remove hair and any other traces indoors and outside.'],
    ]),
    group('beds', 'bed-double', 'Svefnherbergi og lín', 'Bedrooms and linen', [
      ['own', 'Taktu eigin rúmföt og handklæði með þér heim.', 'Take your own bed linen and towels home.'],
      ['rental', 'Ef þú leigðir lín hjá Heimkomu skaltu setja öll notuð rúmföt og handklæði saman í eitt sængurver. ' + is, 'If you rented linen from Heimkoma, put all used bed linen and towels together in one duvet cover. ' + en],
      ...(self ? deepClean.beds : []),
    ]),
    ...(self ? [deepClean.bath, deepClean.laundry, deepClean.floors] : []),
    home.outside ?? group('outside', 'trees', 'Útisvæði', 'Outside', [
      ['grill', 'Gakktu úr skugga um að slökkt sé á grillinu og þrífðu það eftir notkun.', 'Make sure the grill is off and clean it after use.'],
      ['patio', 'Settu útihúsgögn á sinn stað og taktu eigur þínar af pallinum og við innganga.', 'Put outdoor furniture back and collect your belongings from the deck and entrances.'],
      ...(self ? [['sweep', 'Sópaðu við innganga og snyrtu pallinn og svæðið við pottinn.', 'Sweep the entrances and tidy the deck and the area around the tub.']] : []),
    ]),
    group('waste', 'recycle', 'Sorp og flokkun', 'Waste and recycling', [
      ...home.waste,
      ...(self ? [['bags', 'Settu nýja poka í ruslaföturnar.', 'Put fresh liners in the bins.']] : []),
    ]),
    group('finish', 'key-round', 'Áður en þú læsir', 'Before you lock up', [
      ...(self ? [['stock', 'Athugaðu hvort vanti sápu, pappír, ruslapoka eða uppþvottatöflur. Sendu ábendingu ef eitthvað vantar.', 'Check the supply of soap, paper, bin liners and dishwasher tablets. Let us know if anything is missing.']] : []),
      ['check', 'Farðu síðasta hring um öll rýmin. Athugaðu að allt sé í lagi og láttu okkur vita af skemmdum eða bilunum.', 'Walk through each room one last time. Check everything is in order and report any damage or faults.'],
      ['windows', 'Lokaðu öllum gluggum og slökktu á ljósum.', 'Close every window and turn off the lights.'],
      ...home.finish,
    ]),
  ];
}
