// Task tuples contain a stable ID, both translations and optional inline help.
// Notes have no checkbox and never count towards completion.
const group = (id, icon, is, en, tasks, note) => ({ id, icon, title: [is, en], tasks, note });
const guide = (is, en, paragraphs, photo, map) => ({ title: [is, en], paragraphs, photo, map });

export const homes = {
  husafell: {
    name: 'Húsafell', street: 'Hraunbrekkur 22', image: 'husafell.webp',
    email: 'hraunbrekkur22@heimkoma.app',
    equipment: group('equipment', 'waves', 'Heitur pottur og sána', 'Hot tub and sauna', [
      ['sauna', 'Slökktu á sánuofninum.', 'Switch off the sauna heater.',
        guide('Rofar sánunnar', 'Sauna controls', [
          ['Tímastillirinn er vinstra megin og hitastillirinn hægra megin. Athugaðu að ofninn sé ekki stilltur á seinkaða ræsingu.',
            'The timer is on the left and the temperature control on the right. Check that the heater isn’t set to start later.'],
        ], { image: 'husafell-sauna.webp', alt: ['Snúningsrofar á sánuofninum', 'The two dials on the sauna heater'] })],
      ['water', 'Lokaðu fyrir vatnið og opnaðu niðurfall heita pottsins.', 'Turn off the water and open the hot tub drain.',
        guide('Hvar eru rofar pottsins?', 'Where are the hot tub switches?', [
          ['Rofarnir eru í geymslunni við enda gestahússins, gegnt baðherberginu með sánunni.',
            'The switches are in the storage room at the end of the guest house, opposite the bathroom with the sauna.'],
          ['Efri rofinn stýrir vatninu og sá neðri niðurfallinu. Láttu aðrar stillingar óbreyttar.',
            'The upper switch controls the water supply and the lower one controls the drain. Leave the other settings as they are.'],
        ], { image: 'husafell-controls.webp', alt: ['Vatnsrofi fyrir ofan rofa niðurfallsins', 'Water switch above the drain switch'] })],
      ['drain-lid', 'Burstaðu hliðarnar þegar potturinn er hálftómur. Láttu hann tæmast alveg og festu lokið.',
        'Brush the sides when the tub is half empty. Let it drain fully and secure the lid.',
        guide('Svona festirðu lokið', 'How to secure the lid', [
          ['Lokið er þungt og best að tveir lyfti því saman. Blautur pallurinn getur verið háll.',
            'The lid is heavy. It’s best to lift it together. The deck can be slippery when wet.'],
          ['Leggið lokið yfir pottinn, rennið því undir handriðið og festið spennuna.',
            'Place the lid over the tub, slide it under the railing and fasten the buckle.'],
        ], { image: 'husafell-lid.webp', alt: ['Ólin og spennan á brún loksins', 'Strap and buckle on the edge of the lid'] })],
    ]),
    drop: ['Skildu sængurverið eftir í geymslunni með stjórnbúnaði heita pottsins við enda gestahússins.',
      'Leave the duvet cover in the storage room with the hot tub controls at the end of the guest house.'],
    waste: ['Taktu allt rusl með þér í gámana við þjónustumiðstöðina.', 'Take all rubbish to the containers at the service centre.'],
    wasteGuide: guide('Hvar eru gámarnir?', 'Where are the containers?', [
      ['Gámarnir eru við þjónustumiðstöðina í Húsafelli. Sorp er ekki sótt við húsið.',
        'The containers are at the Húsafell service centre. There is no rubbish collection at the house.'],
      ['Tunnur eru líka við baðherbergisdyrnar úti á neðri hæðinni. Flokka má pappír, plast og skilagjaldsumbúðir sérstaklega.',
        'There are also bins outside the downstairs bathroom. You can separate paper, plastic and deposit containers.'],
    ], null, 'https://maps.app.goo.gl/5nqYzo6vTptNQiCT8'),
    lock: ['doors', 'Læstu aðalhúsinu og gestahúsinu. Skilaðu lyklinum í lyklaboxið.',
      'Lock all outside doors of both houses. Return the key to the lockbox.'],
  },
  akureyri: {
    name: 'Akureyri', street: 'Hafnarstræti 45', image: 'akureyri.webp',
    email: 'hafnarstraeti45@heimkoma.app',
    equipment: group('equipment', 'waves', 'Pottar og arinn', 'Hot tub, cold plunge and fireplace', [
      ['fire', 'Hafðu auga með eldinum í arninum þar til hann er alveg slokknaður.', 'Stay with the fire until it’s completely out.'],
      ['water', 'Stilltu lykilrofa heita pottsins á OFF og athugaðu að potturinn tæmist alveg.',
        'Turn the hot tub key switch to OFF and check that the tub drains fully.',
        guide('Lykilrofi og tæming', 'Key switch and drainage', [
          ['Potturinn tæmist sjálfkrafa þegar þú snýrð lyklinum á OFF. Skilaðu rofalyklinum í lyklaboxið við pottinn.',
            'The tub drains automatically when you turn the key to OFF. Return the switch key to the lockbox beside the tub.'],
        ], { image: 'akureyri-switch.webp', alt: ['Lykilrofi heita pottsins', 'Hot tub key switch'] })],
      ['cover-key', 'Settu málmkrossinn og ábreiðuna á pottinn. Skilaðu lyklinum í boxið við pottinn.',
        'Replace the metal cross and cover. Return the switch key to the lockbox by the tub.'],
      ['cold', 'Ef þú notaðir kalda pottinn skaltu tæma hann og setja trélokið á.',
        'If you used the cold plunge, drain it and replace the wooden lid.',
        guide('Tæming kalda pottsins', 'Draining the cold plunge', [
          ['Skrúfaðu fyrir vatnið og taktu tappann úr botninum. Kaldi potturinn er aðeins í notkun á sumrin.',
            'Turn off the tap and pull the plug in the bottom. The cold plunge is only in use during summer.'],
        ])],
    ]),
    drop: ['Skildu sængurverið eftir í geymslunni við ruslatunnurnar.',
      'Leave the duvet cover in the storage room near the outdoor bins.'],
    waste: ['Tæmdu ruslaföturnar og flokkaðu í tunnurnar þrjár úti.', 'Empty the bins and sort the rubbish into the three bins outside.'],
    wasteGuide: guide('Hvað fer í hverja tunnu?', 'What goes in each bin?', [
      ['Plast fer í fyrstu tunnuna, pappír og pappi í aðra og lífrænn og blandaður úrgangur í þá þriðju.',
        'Plastic goes in the first bin, paper and cardboard in the second, and organic and mixed waste in the third.'],
    ]),
    lock: ['lock', 'Læstu öllum útidyrum. Skilaðu húslyklinum í lyklaboxið hægra megin við húsið.',
      'Lock all outside doors. Return the house key to the lockbox on the right side of the house.'],
  },
  reykjavik: {
    name: 'Reykjavík', street: 'Laugavegur 170', image: 'reykjavik.webp',
    illustration: true, email: 'laugavegur170@heimkoma.app',
    drop: ['Skildu sængurverið eftir í geymslunni.', 'Leave the duvet cover in the storage room.'],
    waste: ['Tæmdu ruslaföturnar í ruslarennuna.', 'Empty the bins into the rubbish chute.'],
    wasteNote: ['Það er vel þegið ef þú setur ruslið í ruslarennuna.', 'We’d appreciate it if you put the rubbish down the rubbish chute.'],
    outside: ['balcony', 'Taktu eigur þínar af svölunum og skildu þær eftir snyrtilegar.', 'Collect your belongings and leave the balconies tidy.'],
    lock: ['lock', 'Lokaðu svalahurðum og læstu íbúðinni. Skilaðu lyklinum í lyklaboxið fyrir utan dyrnar.',
      'Close the balcony doors and lock the apartment. Return the key to the lockbox outside the door.'],
  },
};

const kitchenHelp = guide('Hvað þarf að þrífa?', 'What needs cleaning?', [
  ['Þrífðu vask, borðplötur, helluborð og borðstofuborð. Athugaðu ofn, ísskáp, frysti og önnur tæki sem þú notaðir. Það þarf aðeins að þrífa þau ef eitthvað hefur hellst niður eða þau eru óhrein.',
    'Clean the sink, worktops, hob and dining table. Check the oven, fridge, freezer and other appliances you used. Only clean them if there are spills or dirt.'],
]);
const livingHelp = guide('Frágangur inni og úti', 'Tidying up indoors and out', [
  ['Settu húsgögn, púða, teppi og spil aftur á sinn stað. Ef gæludýr var með í för skaltu fjarlægja hár og önnur ummerki inni og úti.',
    'Put furniture, cushions, throws and games back where they belong. If you brought a pet, remove hair and any other traces indoors and outside.'],
]);
const floorHelp = guide('Hvenær þarf að skúra?', 'When should I mop?', [
  ['Eftir stutta dvöl dugar oft að ryksuga og þurrka upp bletti. Skúraðu ef gólfin eru óhrein. Eftir lengri dvöl getur líka þurft að þurrka af húsgögnum og gluggakistum.',
    'After a short stay, vacuuming and wiping up marks is often enough. Mop if the floors are dirty. After a longer stay, furniture and windowsills may also need dusting.'],
]);
const bathroom = group('bath', 'shower-head', 'Baðherbergi og þvottahús', 'Bathrooms and laundry', [
  ['bathroom', 'Þrífðu salerni, vaska og sturtur. Fjarlægðu hár úr niðurföllum.',
    'Clean the toilets, sinks and showers. Remove hair from the drains.',
    guide('Nánar um baðherbergið', 'Bathroom cleaning tips', [
      ['Þrífðu líka krana, spegla og baðkar eftir þörfum. Taktu snyrtivörurnar þínar með þér.',
        'Clean taps, mirrors and the bath as needed. Pack your toiletries.'],
    ])],
  ['laundry', 'Tæmdu vélarnar og hreinsaðu lósíuna ef þú notaðir þurrkarann.',
    'Empty the washer and dryer. Clean the lint filter if you used the dryer.'],
]);

export function checklist(home, mode) {
  const self = mode === 'self';
  const wasteNote = home.wasteNote ?? ['Það er vel þegið ef þú ferð með ruslið.', 'We’d appreciate it if you took out the rubbish.'];
  return [
    ...(home.equipment ? [home.equipment] : []),
    group('kitchen', 'utensils', 'Eldhús og borðstofa', 'Kitchen and dining area', [
      ['food', 'Fjarlægðu matarleifar. Þú mátt skilja eftir mat sem aðrir geta nýtt.',
        'Remove leftovers. You’re welcome to leave food others can use.'],
      ['dishes', 'Gakktu frá leirtaui. Síðasta umferðin í uppþvottavélinni má klárast eftir að þú ferð.',
        'Wash the dishes. You can leave the last dishwasher load running.'],
      ...(self ? [['kitchen-check', 'Þrífðu vask og borð. Athugaðu hvort þrífa þurfi ofn, ísskáp eða frysti.',
        'Clean the sink and counters. Check the oven, fridge and freezer for spills.', kitchenHelp]] : []),
    ]),
    group('beds', 'bed-double', 'Rúmföt og handklæði', 'Bed linen and towels', [
      ['linen', 'Taktu eigin rúmföt og handklæði heim ef þú notaðir þau. Leigulín fer í eitt sængurver.',
        'If you used your own linen and towels, take them home. Put rented linen in one duvet cover.',
        guide('Hvar skil ég leigulínið eftir?', 'Where do I leave rented linen?', [
          ['Settu öll notuð rúmföt og handklæði sem þú leigðir hjá Heimkomu saman í eitt sængurver.',
            'Put all used bed linen and towels rented from Heimkoma together in one duvet cover.'],
          home.drop,
        ])],
      ...(self ? [['fold', 'Brjóttu saman sængurnar og snyrtu rúmin.', 'Fold the duvets and tidy the beds.']] : []),
    ]),
    ...(self ? [bathroom] : []),
    group('living', 'sofa', 'Inni og úti', 'Indoors and outdoors', [
      ['tidy', 'Taktu eigur þínar með þér og settu húsgögn og lausamuni á sinn stað.',
        'Pack your belongings and put furniture and other items back in place.', livingHelp],
      ...(self ? [['floors', 'Ryksugaðu gólf, mottur og sófa. Þurrkaðu af og skúraðu eftir þörfum.',
        'Vacuum the floors, rugs and sofas. Dust and mop as needed.', floorHelp]] : []),
      home.outside ?? ['deck', 'Slökktu á grillinu og þrífðu eftir notkun. Snyrtu pallinn og innganginn.',
        'Turn off and clean the grill after use. Tidy the deck and entrance.'],
    ]),
    group('finish', 'key-round', 'Áður en þú ferð', 'Before you leave', [
      ...(self ? [['waste', ...home.waste, home.wasteGuide]] : []),
      ['windows', 'Lokaðu öllum gluggum og slökktu á ljósum.', 'Close every window and turn off the lights.'],
      home.lock,
    ], self ? null : [...wasteNote, home.wasteGuide]),
  ];
}
