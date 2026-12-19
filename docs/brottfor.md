# Brottför eigenda

[Gátlistinn](https://lp.heimkoma.app/brottfor/) var birtur 19. desember 2026 fyrir Húsafell, Akureyri og Reykjavík. Eigendur og fjölskyldur geta opnað hann án innskráningar. Síðan er merkt `noindex`. [Birting #4](https://github.com/hordur-hardarson/landing-pages/pull/4) fór í gegnum [GitHub Actions](https://github.com/hordur-hardarson/landing-pages/actions/runs/50483184711). Allar 36 samsetningar vafraprófsins stóðust á birtu síðunni.

Á [eigendasvæðinu](https://innri.heimkoma.app/) er hlekkur við hverja tengda eign, undir „Um eignina“, við næstu eða yfirstandandi dvöl og í [Bókunum mínum](https://innri.heimkoma.app/#bokanir). „Brottför í dag“ heldur hlekknum sýnilegum út brottfarardaginn. Eigendur velja þrifaleið sjálfir. Birting gátlista opnar ekki fyrir bókanir í Reykjavík. Móttaka valfrjálsra staðfestinga á frágangi bíður sérstakrar yfirferðar.

## Viðmið við brottför eigenda

| Eign | Pöntuð þrif | Sjálfsþrif |
|---|---:|---:|
| Húsafell | 10 | 16 |
| Akureyri | 11 | 17 |
| Reykjavík | 7 | 13 |

- Eigendur taka til það helsta þótt þeir hafi pantað þrif. Þá er vel þegið að fara með ruslið og það telst ekki með í framvindunni. Við sjálfsþrif þarf að fara með ruslið.
- Skilja má eftir mat sem aðrir geta nýtt og láta uppþvottavélina ljúka síðustu umferð eftir brottför. Ganga skal frá eigin líni og leigulíni eftir því sem við á.
- Við sjálfsþrif er miðað við góða aðkomu. Brjóta skal saman sængur og ryksuga. Þurrka skal af og skúra eftir þörfum. Athuga skal ofn, ísskáp og frysti og þrífa ef þarf.
- Fyrirmæli um aðalrofa í Húsafelli eiga ekki heima á eigendagátlistanum. Breytingarnar gilda eingöngu um eigendadvöl. Sjá Þ1 í skjali 02 og CH-20261219-BROTTFOR í skjali 04 í Master Sources.
- Nánari leiðbeiningar opnast við atriðið. Myndir af rofum og festingu loks eru úr gestahandbókunum og vistast með síðunni fyrir notkun án nets. Kort af gámunum í Húsafelli opnast sérstaklega í Google Maps. Við breytingar á búnaði þarf að samræma skýringar og myndir í báðum útgáfum.

## Slóðir fyrir eigendur og fjölskyldur

| Eign | Íslenska | English |
|---|---|---|
| Eignaval | [Gátlisti](https://lp.heimkoma.app/brottfor/) | [Checklist](https://lp.heimkoma.app/brottfor/?lang=en) |
| Hraunbrekkur 22 | [Húsafell](https://lp.heimkoma.app/brottfor/?eign=husafell) | [Húsafell](https://lp.heimkoma.app/brottfor/?eign=husafell&lang=en) |
| Hafnarstræti 45 | [Akureyri](https://lp.heimkoma.app/brottfor/?eign=akureyri) | [Akureyri](https://lp.heimkoma.app/brottfor/?eign=akureyri&lang=en) |
| Laugavegur 170 | [Reykjavík](https://lp.heimkoma.app/brottfor/?eign=reykjavik) | [Reykjavík](https://lp.heimkoma.app/brottfor/?eign=reykjavik&lang=en) |

Hlekkur á eign opnar val á þrifaleið. Nota má `&thrif=booked` eða `&thrif=self` ef leiðin er staðfest. Engar persónuupplýsingar, bókunarnúmer eða kóðar fara í slóðina. Beiðni um þrif jafngildir ekki staðfestri pöntun. Hver fjölskyldumeðlimur sér eigin merkingar í sínum vafra.

## Sjálfvirkir eigendapóstar

[Innri vefur og póstsniðmát](https://github.com/hordur-hardarson/hk-dashboard/pull/59) nota sömu eignasértæku slóðirnar. Í Húsafelli og á Akureyri fylgir gátlistinn staðfestingu nýrrar eigendabókunar, komuáminningu fimm dögum fyrir komu kl. 10 og póstinum daginn fyrir brottför kl. 17. Reykjavík er tengd á eigendasvæðinu og hefur enga virka póströð.

Við stuttan fyrirvara fylgja komuupplýsingar staðfestingunni. Fyrir eina nótt fylgja brottfararleiðbeiningar komuupplýsingunum. Hver póstur inniheldur einn gátlistahlekk án þrifavals. Handbókin hefur eigin hlekk. Við breytingu á slóð þarf að uppfæra eigendasvæði og póstsniðmát saman. Sjá [verk #56](https://github.com/hordur-hardarson/hk-dashboard/issues/56).

## Tillaga að kynningarpósti

**Efni** — Nýr gátlisti fyrir brottför

Sæl öll,

Nú getið þið opnað [gátlista fyrir brottför](https://lp.heimkoma.app/brottfor/) beint í símanum. Veljið eignina og hvort þið hafið pantað þrif eða sjáið um þau sjálf. Þá sjáið þið hvað þarf að gera, meðal annars hvar á að skilja eftir leigulín og hvernig á að ganga frá búnaðinum.

Þið getið merkt við jafnt og þétt og deilt hlekknum með fjölskyldunni. Engin innskráning er nauðsynleg. Ef eitthvað vantar eða þarfnast viðgerðar er einfalt að senda okkur ábendingu af síðunni.

Takk fyrir að ganga vel frá svo næsta fjölskylda komi að öllu eins og þið vilduð sjálf finna það.

Kær kveðja,<br>
Hörður og Þorkell<br>
Heimkoma

## Viðhald og birting

- Samræma við gildandi verklag í Master Sources, húsreglur, [gátlista þrifafólks](https://lp.heimkoma.app/thrif/) og gestahandbækur [Húsafells](https://lp.heimkoma.app/s1h1gb/is/#checkout) og [Akureyrar](https://lp.heimkoma.app/s1h2gb/is/#checkout). Ný staðfest fyrirmæli um leigulín eigenda ganga framar eldri gestabréfum. Ekki setja á gesti skyldur eigenda eða öfugt.
- Ný eign fær stöðugt auðkenni í `brottfor/checklists.js`, ljósmynd, viðtakanda, skilastað líns, sérbúnað, sorp og lokafrágang. Bæta mynd í `sw.js`, uppfæra próf og samþykkta viðtakendalista á bakenda. Halda verkefnaauðkennum stöðugum milli tungumála. Reykjavík notar merkta sýnimynd þar til ljósmynd er samþykkt.
- Aðeins auðkenni merktra atriða og gildistími vistast í localStorage. Eftir 24 klst. án breytingar er framvindu hafnað og hún hreinsuð við næsta lestur. „Byrja aftur“ hreinsar eina leið. Engar mælingar. Pósthnappur opnar tölvupóstforrit með netfangi eignar og efnislínu. Notandinn sendir sjálfur.
- Ljósmynd Húsafells er úr `luxury-villa/images/Hraunbrekkur-49.jpg`. Mynd Akureyrar og sýnimynd Reykjavíkur eru úr eignasafni Heimkomu. Merki og snjalltákn fylgja öðrum síðum Heimkomu. DM Sans, DM Mono og Lucide fylgja með leyfisskrám.
- Fyrir hverja birtingu skal keyra prófin og ganga úr skugga um að handbókarbreytingin í Actions eigi enn við. Eftir sameiningu skal staðfesta `Deploy internal pages`, HTTP 200 fyrir grunnslóð og eignahlekki, noindex, nýja skyndiminnisútgáfu og óbreyttar handbækur og þrifasíðu. Engin ný skilgreining þarf að fara í deploy.yml.

## Valfrjáls staðfesting

Staðfesting er óvirk í útgáfu fyrir lp.heimkoma.app þar til sérstök móttaka er tilbúin. Í lokaðri forskoðun er `endpoint` sett á `'preview'`. Þá er hægt að prófa athugasemdir, myndaval og myndvinnslu án sendingar. Í raunútgáfu má aldrei sýna móttökukvittun úr forskoðunarham.

`integrations/brottfor.mjs` er prófuð tillaga að aðskilinni Netlify Function fyrir innri vefinn. Hún er utan birtingarmöppu. Engin WordPress-tenging. Ekki afrita hana inn í `brottfor/`. Sjálfvirkir eigendapóstar innihalda opna eignarhlekkinn án kóða eða heimildar til innsendingar.

1. Yfirfara aðgang og varðveislu pósts og mynda í pósthólfi og Trello. Nota aðeins eignanetfang viðkomandi eignar. Engin viðbótarafrit. Tenging og heimildir bíða yfirferðar innri vefsins.
2. Tillagan gerir ráð fyrir einum 12 stafa staðfestingarkóða fyrir hverja eign á brottfarardegi samkvæmt íslenskum tíma. Kóðinn er eingöngu fyrir valfrjálsa sendingu. Kalla á `departureCode` á þjóni fyrir staðfesta dvöl í áminningu, aldrei í vafra. Ákveða fyrir virkjun hvort binda skuli kóða við einstaka bókun með afturköllun. Núverandi tillaga gerir ráð fyrir einni staðfestingu á dag fyrir eign og getur ekki afturkallað útsendan kóða við afbókun.
3. Innri þjónn þarf Node 24, sharp sem ytri einingu í Netlify-pökkun, virka takmörkun á beiðnum, aðgang að Resend og sérstakt slembigildi fyrir `DEPARTURE_CODE_SECRET` sem er minnst 32 bæti. Raunsending krefst `DEPARTURE_ENABLED=true` í production. Nota eingöngu hermdan viðtakanda í prófum. Prófa uppruna, stærð beiðni, tegundir mynda og villusvör á hýstum prófunarþjóni áður en vefslóð er stillt í `confirmation.js`.
4. Aðeins jákvætt svar með kvittun frá póstþjónustu telst staðfest sending. Endurtilraun notar sama sendingarauðkenni. Staðfesta móttöku í innhólfi og á réttu Trello-borði með sérstaklega heimilaðri prófun fyrir opnun. Flytja þrifaskýrslur starfsfólks í sérstöku [verki #3](https://github.com/hordur-hardarson/landing-pages/issues/3).

## Endurtekning prófa

Nota Node 24 og Chrome. Í einni skel, frá rót verkefnis, keyra `python3 -m http.server 8931 --bind 127.0.0.1`. Í annarri skel keyra eftirfarandi í tímabundinni afritun til að halda vefnum lausum við smíðatól.

```sh
scratch=$(mktemp -d)
cp -R tests integrations brottfor "$scratch/"
cd "$scratch"
npm install --no-audit --no-fund playwright-core axe-core sharp
node tests/brottfor.cjs
node tests/confirmation.mjs
```

Vafraprófið fer yfir 36 samsetningar á 390, 768 og 1440 punkta breidd, fleiri skjástærðir, lyklaborð, tungumál, vistun, fyrningu, vinnu án nets og aðgengi. Það sannreynir einnig að leiðbeiningar hafi ekki áhrif á framvindu, réttur skilastaður líns birtist, myndir opnist án nets og að ruslið telji aðeins við sjálfsþrif. Sendingarprófið notar gervigögn, les raunverulegt multipart-snið og myndir en stöðvar allan póst áður en hann fer á netið. Það prófar sex samsetningar sjálfstætt. Í rekstri er aðeins ein staðfesting á eign og dag í þessari tillögu.
