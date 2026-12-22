# Muutosloki

Kaikki merkittävät muutokset kirjataan tähän. Muoto noudattaa löyhästi
[Keep a Changelog](https://keepachangelog.com/) -periaatetta. Versiointi: [SemVer](https://semver.org/).

## [0.24.0] – 2026-12-22

### Lisätty
- **Versionumero avaa muutoslokin.** Linkki on aloitusnäytön versiossa. Kun peli on päivittynyt,
  version ympärillä on purppura kehys, kunnes loki on avattu. Sama tapa kuin
  Anti-Backgammonissa ja DG Androidissa.

## [0.23.7] – 2026-12-22

### Korjattu
- **Offline toimii heti ensimmäisen avauksen jälkeen.** Sovellus tallentui kokonaan vasta
  toisella verkkokäynnillä, ja sitä ennen offline-avaus oli tyhjä ruutu.

## [0.23.6] – 2026-12-22

### Korjattu
- **Säännöt-napin merkki on 📜.** Säännöt (`i`) ja Tietoja (`ℹ`) olivat yläpalkissa vierekkäin
  lähes samalla merkillä. Sama merkki on Itun Säännöt-napissa.

## [0.23.5] – 2026-10-25

### Korjattu
- **Yksi piste on "1 piste".** Ruudunlukija luki solun nimen muodossa "Kirjaa Ykköset, sarake
  II: 1 pistettä", ja tuloksessa oli sama virhe. Nyt suomeksi "1 piste" ja englanniksi
  "1 point". Ruotsin "1 poäng" oli jo oikein. Havainto Lausu-lisäosan NVDA-ajosta 25.10.2026.

## [0.23.4] – 2026-10-20

### Muutettu
- **Tietoja kertoo, miten Tilanne toimii NVDA:lla.** NVDA:n selaustilassa H on NVDA:n oma
  otsikkonäppäin eikä mene pelille. Silloin tilanne kuuluu Tilanne-napista Enterillä, ja
  kohdistustilassa (NVDA+välilyönti) H toimii. Tommin mittaus NVDA:lla 20.10.2026.

## [0.23.3] – 2026-10-15

### Korjattu
- **Heiton numero järjestyslukuna.** TalkBackin suomen puhe taivutti numeron, ja "Heitto 1
  kolmesta" kuului "Heitto yhdestä kolmesta". Nyt "Ensimmäinen heitto", "Toinen heitto" ja
  "Kolmas heitto" (Tommin valinta, SJ-5). Ruotsi ja englanti pysyvät muodossa "Slag 1 av 3" ja
  "Roll 1 of 3".

## [0.23.2] – 2026-10-15

### Korjattu
- **Kohdistus säilyy renderin yli.** Näkymä rakennetaan joka toiminnon jälkeen uusiksi, joten
  kohdistettu nappi tuhoutui ja TalkBack putosi koko sivulle ("verkkonäkymä"). Nyt kohdistus
  palaa samaan noppaan, soluun tai nappiin, ja kadonneen kohdan tilalle heittonappiin
  (`docs/AUDITOINTI-RUUDUNLUKIJA.md` › SJ-4).
- **Heiton numero ei ole murtoluku.** "Heitto 1/3" luettiin "kolmasosaksi", nyt "Heitto 1
  kolmesta" (ruotsiksi "Slag 1 av 3", englanniksi "Roll 1 of 3"), SJ-5.

## [0.23.1] – 2026-10-14

### Muutettu
- **Pistetaulukko on ruudunlukijalle taulukko.** Sarakeotsikot ja rivien nimet ovat taulukon
  otsikoita, joten taulukkonavigoinnissa solu kertoo rivin ja sarakkeen. Kirjattavat solut ja
  napautettavat selitteet ovat solun sisällä olevia natiiveja nappeja. Ennen otsikot ja solut
  olivat painikkeita, ja täytetty solu sanoi pelkän luvun (`docs/AUDITOINTI-RUUDUNLUKIJA.md`
  › SJ-1 ja SJ-2).
- Lukittu noppa kerrotaan napin tilana (*painettu*) eikä nimessä, joten nimi pysyy samana
  (SJ-3).

## [0.23.0] – 2026-10-14

### Lisätty
- **Ruudunlukijatuki** (Näkövammaisten liiton Ville Lammisen neljä kohtaa,
  `DGAndroid/docs/YHTEYDENOTTO_NKL.md` › Grillaus 14.10.2026). Live-alue `document.body`n
  lapsena ilmoittaa heiton (nopat suuruusjärjestyksessä, lukitut erikseen), lukituksen ja
  vapautuksen, odottavan kirjauksen, vahvistetun kirjauksen yhteispisteineen, perumisen ja
  pelin tuloksen. Viestit kuuluvat yksi kerrallaan tauon kanssa, sama malli kuin Jaossa ja
  Itussa. Tilanne-nappi (näkyy vain ruudunlukijalle ja näppäinkohdistuksella) tai H-näppäin
  kertoo heiton, parhaat vaihtoehdot sijainti edellä (sarake, rivi, pisteet), tyhjät ruudut
  ja yhteispisteet. Sama rivi samoilla pisteillä usealla sarakkeella sanotaan kerran.
  Tekstit ovat kolmella kielellä `a11y`-ryhmässä; ruotsin ja englannin muotoilut ovat
  Clauden eikä kielen osaaja ole tarkistanut niitä.

### Korjattu
- Nopan ruudunlukijanimi oli kovakoodattu suomeksi (*noppa 3, lukittu*) myös ruotsin ja
  englannin kielellä. Nimi tulee nyt localesta.

## [0.22.0] – 2026-10-08

### Lisätty
- Aloitusnäytön nimi valitaan valikosta, jos laitteella on jo pelattu. Valikossa ovat kaikki
  nimet joilla on pelattu (`AverageStore.names()`, kummastakin variantista,
  aakkosjärjestyksessä), ja viimeksi pelannut on valmiiksi valittuna. Viimeinen valinta
  "Uusi nimi…" tuo tekstikentän. Ilman aiempia pelejä näkyy pelkkä tekstikenttä kuten ennen.
  Viimeksi pelannut pysyy valikossa, vaikka ennätykset ja keskiarvot olisi tyhjennetty.
  Nimet escapetaan ennen HTML:ää, koska ne ovat pelaajan kirjoittamia.

## [0.21.1] – 2026-09-03

### Lisätty
- Sivun meta-kuvaus ja PWA-manifest seuraavat pelaajan kieltä. 0.21.0 jätti ne suomeksi;
  nyt `setLang` vaihtaa `<meta name="description">`-tekstin ja manifest-linkin
  (`/manifest.webmanifest` suomeksi, `/manifest.sv.webmanifest` ja `/manifest.en.webmanifest`
  muille), joten asennettu sovellus saa nimen ja kuvauksen valitulla kielellä. Tekstit ovat
  localeissa (`metaDescription`, `manifestName`), ja koska manifest on staattinen tiedosto,
  testi vartioi että tiedostot, index.html ja localet sanovat samaa. Manifestin nimi
  kiertää Yatzy-sanan (erisnimipäätös on auki, `TODO.md`): ruotsiksi tärningsspel,
  englanniksi dice game. Service workerin app shell kattaa kielimanifestit, jotta nimi
  seuraa kieltä myös offline.
- Staattinen index.html on yhä suomeksi (hakukone ja jakoesikatselu näkevät sen), vaikka
  tuntematon selainkieli putoaa pelissä englantiin. Oletuskielen valinta on `TODO.md`:ssä
  päätettävänä.

## [0.21.0] – 2026-09-03

### Lisätty
- **Kielituki, ruotsi ja englanti, koe** (Tommin päätös 3.9.2026: mekanismi + ruotsi, sitten
  englanti samalla kaavalla; ei vielä julkaisua eikä päätöstä laajemmasta kielituesta). Mekanismi on portattu Jakon
  `i18n.jsx`:stä porttaa-skillin periaatteella (mekanismi jaetaan, data ei): moduulitason
  aktiivinen kieli ja elävä `T` (`src/ui/strings.ts`, Proxy), suomi totuuden lähteenä
  (`src/ui/locales/fi.ts`, tyyppi `Strings`) ja ruotsi sen toteutuksena
  (`src/ui/locales/sv.ts`) ja englanti toisena (`en.ts`). Pariteetti on tsc:n työ, ei ajonaikaisen vertailun. Pois jäi
  React-hook, lazy-chunkit ja monikkoapurit: ne olivat 23 kielen taakkaa. Kielen vaihto
  renderöi sovelluksen uusiksi ilman sivun latausta.
- Kielivalinta asetuksiin (sama valitsinkuvio kuin teemoilla) ja aloitusnäytön
  versioleiman alle, koska ratas on vasta pelinäkymässä. Persistointi `LangPrefs`
  (`superjatsi:lang`); puuttuva valinta päätellään selaimesta (fi- ja sv-etuliitteet, kaikki
  muu on englanti, Tommin päätös 3.9.2026), ja `?lang=sv`-parametri voittaa tallennetun muttei tallennu (Jakon linjaus).
  Dokumentin `lang`-attribuutti seuraa valintaa.
- Rivien nimet ja selitteet siirtyivät domainista (`categories.ts`) localeen (`rows`),
  koska ne ovat kieltä eivätkä sääntöä; `RowDef` on nyt vain id, osa, silmäluku ja
  sixOnly. Nopan tyhjäpaikan aria-label oli ainoa kovakoodattu teksti komponenteissa.
- Termistö: Maxi Yatzyn vakiintuneet nimet ruotsiksi (Kåk, Villa, Torn, Chans, stege) ja
  englanniksi (Full house, Villa, Tower, Chance, straight). Erisnimet Superjatsi ja Jatsi
  pysyvät kielestä riippumatta (brändi ja tavaramerkkipinta, `Kaanon/HAUTAKIVET.md`).
  Sarakkeet NER/UPP ja DOWN/UP ovat termejä ja samalla kielten yleisimpiä sanoja, joten
  sääntöteksti käyttää suuntasanoja nedåt/uppåt ja downwards/upwards (sama ansa kuin
  suomen alas/ylös); testi vartioi osumat. Pelin sisäinen muutosloki jää suomeksi ja
  kummankin kielen esittelyrivi sanoo sen.
- Testit: 16 uutta (`test/i18n.test.ts`: LangPrefs, alkukielen päättely, elävä T,
  localejen pariteetti, suuntasarakkeiden osumat) ja termistötestit ajetaan nyt kaikille
  kolmelle kielelle (`describe.each`). Yhteensä 160.
- Kaksi hautakiveä `Kaanon/HAUTAKIVET.md` › Superjatsi: Jakon koneiston loput osat ei
  tuoda, muutoslokia ei käännetä. Kielivalikoimaa ei lukittu ja erisnimet päätetään
  erikseen (`TODO.md`).
- *Mitä ei tehty:* natiivitarkistusta ei ole (sama varaus kuin Jakossa), manifest ja
  index.html:n meta-kuvaus ovat yhä suomeksi, tuloskuvan päiväys ja ennätysten päiväys
  ovat kielineutraaleja ISO-muotoja.

## [0.20.0] – 2026-09-02

### Muutettu
- **Kuuden nopan yläbonus: kynnys 84 → 76, arvo +100 → +50** (Tommin päätös 2.9.2026,
  `SUPERJATSI.md` › Yläbonus). Mittaus `docs/ylabonus-mittaus.md` osoitti että 84 on noin
  viisi kertaa viiden nopan 63:a vaikeampi (paras tahko -mallissa 4 % vs 23 % sarakkeista);
  76 on 63 skaalattuna per noppa (75,6). +100:n peruste oli vaikeus (`SUBSTANSSI.md`
  kohta 19), joten se putosi kynnyksen mukana. Viisi noppaa ennallaan (63, +50).
- **Poikkeaman rivitahti** on nyt `round(silmäluku × kynnys / 21)` (`Scorecard.upperPace`):
  kuudella nopalla 4, 7, 11, 14, 18, 22, summa täsmälleen 76, joten poikkeama pysyy
  kokonaislukuna ja on lopussa ≥ 0 täsmälleen silloin kun bonus tulee. Viidellä nopalla
  sama kuin ennen (3 × silmäluku). Yläsumman selite näyttää tahdin "3,6".
- Sääntöteksti, termimoduulin Yläbonus-termi, bonusrivin selite ja README päivitetty.
  Testit: 3 uutta tai muutettua scorecard-testiä, simulaation ja juhlan kynnykset.
- *Mitä ei tehty:* kuuden nopan vanhat ennätykset jäävät listaan sellaisenaan
  (migraatiokoneistoa ei rakenneta, `Kaanon/HAUTAKIVET.md`). Kesken oleva tallennettu
  kuuden nopan peli saa uuden kynnyksen latauksessa, koska bonus lasketaan lennossa.

## [0.19.1] – 2026-08-30

### Muutettu
- **Huutomerkki pois ennätysten tyhjätekstistä** (Tommin kirjoitustyylilinjaus 30.8.2026,
  `Kaanon/TYÖTAVAT.md`: Clauden kirjoittama käskylause tai kehote ei pääty huutomerkkiin).
  "Ei vielä ennätyksiä: pelaa peli loppuun." päättyy nyt pisteeseen.

## [0.19.0] – 2026-08-28

### Lisätty
- **Noppateema asetuksiin** (TODO-kohta, sama valitsinkuvio kuin ääniteemalla 0.10.0:ssa).
  Viisi teemaa: Jalometalli (nykyinen ilme, oletus) sekä uudet Puu (yhtenäinen vaalea
  puusävy, gradientilla piirretty syykuvio, tummat pipit), Norsunluu (klassinen vaalea,
  tummat pipit), Kivi (graniitinharmaa, pilkkutekstuuri radial-gradienteilla) ja Yö
  (obsidiaanintumma, vaaleat pipit); ei kuvatiedostoja. Persistointi `DiceThemePrefs`
  (`superjatsi:dice-theme`, SoundPrefsin kaava: puuttuva tai rikkinäinen tallennus antaa
  oletuksen), teema sovelletaan `sj-app`-elementin data-attribuuttina jonka styles.css
  lukee; validit arvot yhdestä `DICE_THEMES`-listasta, josta myös valitsimen napit ja
  testien round-trip generoituvat. Lukituksen kultareuna voittaa kaikkien teemojen reunan.
  3 uutta testiä (129 yht.). Uuden teeman lisäysresepti: skill `noppateema`
  (Projects/.claude/skills).

## [0.18.0] – 2026-08-28

### Lisätty
- **Pelin sisäinen muutosloki** (Jakon malli: mekanismi jaettu, data oma). Data
  `src/ui/changelog.ts` pelaajan kielellä, vain suomeksi; ei CHANGELOG.md:n kopio vaan
  pelaajalle näkyvät muutokset perusteluineen, vanhat julkaisut koottu jälkikäteen.
  Avataan Tietoja-näkymän versioleiman vierestä (linkinnäköinen nappi), oma overlay
  jossa Takaisin palaa Tietoja-näkymään. TODO:n versionäyttökohta todettiin samalla
  jo tehdyksi 0.16.0:ssa (versioleima aloitusnäytöllä ja Tietoja-näkymässä).

## [0.17.0] – 2026-08-16

### Lisätty
- **Termimoduuli sääntöikkunaan** (`Kaanon/TERMIMODUULI.md`, TERM_SCHEMA_VERSION 1).
  Superjatsi on kolmas peli jossa moduuli on, Jaon ja Itun rinnalla. Neljä osaa:
  moottori `src/ui/glossary.ts` (puhdas, ei DOM-viittauksia), sääntöteksti dataksi
  `strings.ts`:n `rulesLines`-taulukkoon, renderöijä `src/ui/glossary-view.ts`
  (vanilla-DOM, HTML-merkkijonoina kuten muut overlayt) ja 23 testiä.
- **24 termiä kolmessa kategoriassa** (Tulokortti, Vuoro, Kombot). Selitteet on todennettu
  käsin `SUPERJATSI.md`:tä vasten, eli niitä ei ole johdettu koodista. Termi näkyy
  säännöissä katkoviiva-alleviivattuna, napautus avaa selitteen rivin alle, ja toinen
  termi korvaa avoimen (jaettu UX-konventio sisarpelien kanssa).
- **Sanasto-listanäkymä** sääntöikkunan lopussa, kategorioittain ryhmiteltynä. Lista on
  suljetun `details`-lohkon takana, jotta säännöt mahtuvat paneeliin ilman rullausta.

### Poistettu
- **Pass-and-play-ajan jäänteet.** 0.16.0 poisti vuoronvaihdon käyttöliittymästä, mutta osa
  sen jäljistä jäi: vuoronvaihdon huomioääni `sfx.handoff()` ilman yhtäkään kutsujaa (ja sen
  rivit `efektit.html`-kehitystyökalusta), vuoronvaihtoruudun ja monen pelaajan
  tulostaulukon CSS-säännöt ilman vastaavaa merkintää, sekä näkymämallin kentät `winners` ja
  `lastMove` ilman lukijaa. Domain pysyy N-pelaajakykyisenä verkkomoninpeliä varten, eli
  `GameState.winners()` ja `GameState.lastMove` ovat ennallaan; `lastMove` on yhä käytössä
  kirjausäänen valinnassa, ja sen selite kertoo nyt sen eikä vuoronvaihtoa.

### Muutettu
- **Sääntöteksti ja README eivät enää lupaa voittajaa.** "Loppusumma = sarakkeiden summa,
  suurin voittaa" oli tosi vain monen pelaajan pelissä; nyt loppusumma on pelin tulos.
- Sääntötekstiin uusi Kombot-rivi, joka luettelee alaosan neljätoista kategoriaa. Muu
  sääntöteksti on sisällöltään ennallaan; siirto kovakoodatusta HTML-templaatista dataksi
  oli muodon muutos. Poikkeus: "täytetään ylhäältä alas" on nyt "ylhäältä alaspäin", koska
  moottori on tarkoituksella case-insensitive ja suuntasana olisi korostunut ALAS-sarakkeen
  nimenä.

## [0.16.2] – 2026-07-26

### Korjattu
- **Metateksti vastaa yksinpeliä.** `index.html`-metakuvaus, `manifest.webmanifest`in
  `description`, `package.json`in `description`, `README.md` ja `CLAUDE.md` lupasivat yhä
  pass-and-play-moninpeliä, jonka 0.16.0 poisti käyttöliittymästä. Uusi muotoilu:
  "Web-pohjainen maxi-jatsi yksinpelinä. Offline, ei mainoksia eikä tiliä." Domain on yhä
  N-pelaajakykyinen verkko-moninpeliä varten, ja se sanotaan nyt siellä missä se on totta
  (kehittäjädokumentit), ei siellä missä se on lupaus (metakuvaus).
- Sama vanhentunut lupaus poistettiin Pelit-portaalin alatunnisteesta.

## [0.16.1] – 2026-07-25

### Korjattu
- Ajatusviivapassi: `index.html`-metakuvauksen ja `manifest.webmanifest`in `name`-kentän
  ajatusviiva vaihdettu välipisteeksi. Manifestin nimi näkyy PWA-asennuksessa ja
  kotivalikossa, joten se on käyttäjälle näkyvää tekstiä siinä missä UI-stringitkin.
  `src/ui/strings.ts` oli jo puhdas 12.7.2026 korjauksen jäljiltä.

### Tiedossa
- Metakuvaus ja manifestin `description` lupaavat yhä pass-and-play-moninpeliä, vaikka
  0.16.0 teki pelistä yksinpelin. Sanamuoto odottaa päätöstä (`Kaanon/TYOJONO.md`).

## [0.16.0] – 2026-07-16

### Muutettu
- **Superjatsi on nyt yksinpeli.** Pass-and-play (hot-seat) poistettiin, koska yksi kuuden
  nopan peli kestää 20-25 minuuttia, joten monen pelaajan hot-seat ei tullut loppuun pelatuksi.
  Aloitusnäytöltä poistui pelaajamäärävalinta (jäljellä yksi nimikenttä), ja pelistä poistuivat
  vuoronvaihtoruutu sekä loppunäytön voittaja/tulostaulukko. Domain säilyy monipelikykyisenä
  tulevaa verkko-moninpeliä varten; palautettavissa git-historiasta. (ks. SUPERJATSI.md)
- Tagline: "Noppapeli yhdelle pelaajalle".

### Lisätty
- **Tietoja-näkymä** (headerin ℹ-nappi): selkokielinen esittely + saavutettavuustieto,
  palaute- ja Ko-fi-linkit, "Muut pelit" -nosto (Itu, Jako) ja PWA-asennusohje
  ("Lisää Superjatsi aloitusnäytölle").
- **Versioleima** aloitusnäytön alalaitaan ja Tietoja-näkymään.

## [0.15.0] – 2026-07-12

### Muutettu
- **Pystymobiilissa koko peli mahtuu näytölle ilman vieritystä.** Kapeilla pystynäytöillä
  (leveys enintään 560 px) kaikki viisi noppaa asettuvat yhdelle riville, lukitustagit
  jäävät pois (kultareunus ja alarivi kertovat lukituksen) ja paddingit tiivistyvät, jolloin
  tulokortti Ykkösistä Lopputulokseen ja Heitä-nappi näkyvät kerralla. Matalille näytöille
  (korkeus enintään 700 px) vielä tiiviimpi taso. Todennettu 375x812 ja 360x640: nolla
  pystyvieritystä.

### Korjattu
- **Ajatusviivat pois käyttäjälle näkyvästä tekstistä.** Vuoron statusrivi ("Vuorossa: Pelaaja 1
  · 2 heittoa jäljellä") käytti ajatusviivaa erottimena, nyt luetelmapiste; ennätysnäkymän
  tyhjä-teksti käyttää kaksoispistettä. Ajatusviiva karsitaan suomenkielisestä UI-tekstistä.

## [0.14.0] – 2026-07-07

### Muutettu
- **Loppunäytön "Pelaa uudelleen" aloittaa nyt heti uuden pelin** samoilla pelaajilla
  ja noppamäärällä (ei enää kierrätä aloitusnäytön kautta). Rinnalle lisätty erillinen
  **"Valikkoon"**-nappi, joka vie aloitusnäyttöön, jossa pelaajat, noppamäärän ja nimet
  voi vaihtaa. Aiemmin ainoa nappi vei aina aloitusnäyttöön, mikä oli epäintuitiivista
  (odotus: uusinta alkaa suoraan). Ennätykset kirjataan yhä pelin päättyessä, joten
  kumpikaan reitti ei kadota tulosta.

### Lisätty
- **Napautettavat selitteet tulokortissa (kosketusnäytöt).** Sarakeotsikot (I/II/III),
  Yläsumma- ja Bonus-rivit sekä alaosan yhdistelmärivit näyttivät selitteensä vain
  `title=`-hover-tooltipissä, joka ei toimi kosketusnäytöllä. Nyt näitä voi napauttaa
  (sama napauta-paljastaaksesi-malli kuin Jaossa ja Itussa): napautus avaa kelluvan
  selitekuplan, uusi napautus tai napautus muualle / Esc sulkee sen. Pisteviiva vihjaa
  napautettavuudesta, ja selite kulkee myös `aria-label`issa ruudunlukijalle. Hover
  säilyy työpöytäbonuksena.

### Korjattu
- **Heitä-napin vahinko-tuplaklikkaus ei enää syö heittoa.** Tabletilla nopea
  kaksoisnapautus Heitä-nappiin laukaisi kaksi erillistä click-eventtiä, jolloin
  toinen napautus kulutti heiton vahingossa (molemmat heitot ovat domainissa laillisia,
  joten sääntölogiikka ei sitä estänyt). Peräkkäiset heittopyynnöt 400 ms:n ikkunan
  sisällä ohitetaan nyt (ROLL_COOLDOWN_MS, kytketty heittoanimaation kestoon); harkittu
  uusintaheitto ei ehdi näin nopeasti, joten laillinen peli ei kärsi. Lisäksi napeille
  `touch-action: manipulation`, joka poistaa kosketusnäytön kaksoisnapautus-zoomauksen
  ~300 ms viiveen.

## [0.13.0] – 2026-07-06

### Muutettu
- **Torvi & kantele -teema: synteesistä oikeisiin ääninäytteisiin.** Aiempi Web Audio
  -synteesi (sahalaita+alipäästösuodin torvelle, Karplus-Strong-kohinapurske kanteleelle)
  kuulosti käyttäjän mukaan "80-luvun tietokonepelin latausäänille" eikä oikealta
  soittimelta. Tilalle kaksi lyhyttä, vapaasti käytettävää ääninäytettä per soitin
  (matala + korkea ankkuri, `public/sfx/*.wav`): kantele on aito 5-kielinen DIY-kantele
  (Wikimedia Commons, CC0 1.0), torvi oikea käyrätorvi (University of Iowa Electronic
  Music Studios, vapaa käyttö). Koodi valitsee kutakin nuottia varten lähimmän ankkurin
  ja pitch-shiftaa sen, ei koko sävelalaa yhdestä näytteestä, ettei ääripäissä kuulostaisi
  epäluonnolliselta. Kutsupaikat (hold/release/confirm/win/jne.) koskemattomia, vain
  torvi/kantele-ääntä tuottava sisäosa vaihtui. Lähteet ja lisenssit: `public/sfx/CREDITS.md`.

## [0.12.0] – 2026-07-07

### Muutettu
- **Aloitusnäyttö olettaa 5 noppaa kapealla näytöllä.** Puhelimessa (leveys ≤ 560px, sama
  raja kuin CSS:n portrait-breakpoint) noppavariantin oletus on nyt 5 noppaa aiemman 6:n
  sijaan, koska 6 noppaa ahtautuu pienelle ruudulle (noppatarjotin rivittyy, tulokortti
  korkeampi). Valinnan alle ilmestyy hienovarainen suositusvihje. 6 noppaa on yhä yhden
  napautuksen päässä, ja aiemmin tallennettu valinta voittaa oletuksen aina. Leveällä
  näytöllä oletus säilyy 6:na. Ei sääntömuutosta, vain UI-oletus.

## [0.11.0] – 2026-07-07

### Lisätty
- **`efektit.html` pysyväksi kehitystyökaluksi** (ent. tilapäinen `aanet.html`):
  äänet + visuaaliset efektit (`starStorm`, `glowCells`) yhdellä sivulla, teemavalinta
  ja pikamykistys mukana. Ei osa tuotantobuildia.
- **"🔊 Kokeile ääniä" -paneeli Asetuksiin**: pelaaja voi kokeilla kaikkia 13 äänta-
  pahtumaa paikan päällä (respektoi valittua teemaa) ja hiljentää äänet yhdellä
  napilla ilman että täytyy etsiä erillistä asetusriviä.

## [0.10.0] – 2026-07-07

### Lisätty
- **Ääniteema: Torvi & kantele.** Asetukset-overlayn äänet-riviin uusi valinta (näkyy
  vain kun äänet ovat päällä): Oletus / Torvi & kantele. Uusi `kantele()`-ääneke
  (Karplus-Strong-nypäisysynteesi: kohinapurske DelayNode-silmukan läpi, paluuhaarassa
  alipäästösuodin + gain-häipymä) täydentää olemassa olevaa torviääntä (`horn()`).
  Torvi-kannel-teemassa ydinsilmukan äänet (lukitus/vapautus/kuittaus/poltto/peru/
  GREAT-kimallus/bonus/vuoronvaihto/ennätys) ovat kantele-nypäisyjä; harvinaiset
  fanfaarit (TOP-tähtimyrsky, Superjatsi-signature, voitto) pysyvät torvena
  kummassakin teemassa. `SoundPrefs` laajeni `theme`-kentällä (taaksepäinyhteensopiva:
  vanha tallenne ilman kenttää → oletusteema). Sama torvi/kannel-suunnittelukuvio
  toteutettiin myös Jakoon ja Ituun (kolme erillistä toteutusta, ei jaettua koodia).

## [0.9.0] – 2026-07-05

### Lisätty
- **Äänet**: kevyt SFX-moduuli (`sfx.ts`), kaikki äänet syntetisoidaan Web
  Audiolla ajonaikaisesti, ei äänitiedostoja. Ydinsilmukka lyhyenä ja hiljaisena
  (heiton rämähdys satunnaisvariaatiolla, lukitus/vapautus eri suuntiin,
  kirjauskuittaus, peru käänteisenä), merkkihetket näyttävämpinä (tähtimyrskyn
  TOP-fanfaari ja GREAT-kimallus, Superjatsi-kirjauksen oma signature,
  yläbonuksen varmistumisen kilahdus, voittofanfaari + ennätyshelähdys,
  vuoronvaihdon huomiomerkkiääni).
  - **Poltolla oma matala laskeva sävy** (toteava, ei rankaiseva). Tietoinen
    poikkeama visuaalisesta linjasta, jossa polttoa ei erotella värillä,
    päätetty erikseen 5.7.
  - Yksi ääni per kirjaus tärkeysjärjestyksessä: Superjatsi > bonuksen
    varmistuminen > kuittaus/poltto.
  - **Torvisointi** (Tommin palaute 6.7 kuuntelun jälkeen): TOP-tähtimyrsky,
    Superjatsi-signature ja voittofanfaari käyttävät nyt vaskimaista
    torviääntä (kaksi hieman detunettua sahalaita-oskillaattoria alipäästö-
    suodattimen läpi + lyhyt attack-ramppi) siniaaltopiippausten sijaan.
  - **Ennätysääni vasta kokeneelle pelaajalle** (Tommin linjaus 6.7): uuden
    ennätyksen helähdys soi vain kun listalle päässeellä pelaajalla on
    vähintään 15 peliä takanaan (samassa variantissa), muuten aloittelijan
    lähes joka peli olisi "ennätys" ja ääni jankuttaisi. ★-korostus näkyy
    listalla silti aina, vain ääni on portitettu.
- **Asetukset-overlay palasi**: ratasnappi (⚙) headerissa, sisältönä äänet
  päälle/pois. Valinta persistoituu (`superjatsi:sound`, **oletus pois**:
  äänet ovat valinnainen lisä, jonka pelaaja kytkee itse); päälle kytkeminen
  soittaa ääninäytteen.
- **Noppavariantti muistetaan**: aloitusnäyttö esivalitsee edellisen pelin
  5/6-variantin (sama `superjatsi:setup`-avain kuin nimillä ja pelaajamäärällä;
  vanha tallenne ilman varianttia kelpaa yhä).

## [0.8.0] – 2026-07-05

### Lisätty
- **Keskiarvoseuranta** (esikuva: ystävän VBScript-jatsi): jokainen aloitettu
  peli lasketaan pelaajan keskiarvoon. Loppuun pelattu kirjautuu lopputuloksella,
  kesken jätetty (Uusi peli kesken pelin) siihen asti kertyneellä summalla.
  Keskeyttäminen ei siis koskaan tuota enempää kuin loppuun pelaaminen. Top 10
  mittaa huippuja, keskiarvo johdonmukaisuutta.
  - Kirjaus per pelaajan nimi + variantti (5/6 noppaa erikseen, kuten ennätykset).
  - Näkyy Ennätykset-overlayssa top 10:n alla: koko historian keskiarvo,
    pelimäärä sekä viimeisten 20 pelin liukuva keskiarvo (näytetään kun pelejä
    on yli 20, kertoo trendin suunnan).
  - Vahingossa aloitettu tyhjä peli (ei yhtään kirjausta) ei kirjaudu.
  - Tyhjennysnappi tyhjentää nyt sekä ennätykset että keskiarvot (teksti
    päivitetty vastaavasti).

## [0.7.0] – 2026-07-04

### Lisätty
- **Loppunäytön tulostaulukko**: monipelin päätyttyä kaikki pelaajat listataan
  pistejärjestyksessä (sija, nimi, lopputulos), voittajarivi(t) korostettuna.
  Tasapisteet jakavat saman sijan. Yksinpelissä näytetään edelleen vain
  "Tulos: N pistettä".
- **Näppäimistösaavutettavuus**: tulokortin kirjattavat solut ovat nyt
  fokusoitavia (`role="button"` + `tabindex`) ja aktivoitavissa Enterillä tai
  välilyönnillä; saavutettavuusnimi kertoo rivin, sarakkeen ja pisteet
  ("Kirjaa Sattuma, sarake III: 22 pistettä" / poltossa "Polta ..."). Napeille,
  nopille ja soluille näkyvä `:focus-visible`-fokusrengas (accent-väri).
  Kirjauksen jälkeen fokus siirtyy Vahvista-nappiin, jottei se katoa kortin
  uudelleenpiirrossa.

## [0.6.0] – 2026-07-04

### Lisätty
- **Vuoronvaihtoruutu pass-and-playhin**: monipelissä kirjauksen vahvistuksen
  jälkeen näytetään väliruutu "Anna laite pelaajalle X" ja Aloita vuoro -nappi.
  Estää vahinkoklikkaukset laitteen vaihtaessa kättä. Yksinpelissä ruutua ei näytetä.
- **Edellisen siirron kuittaus vuoronvaihtoruudussa**: esim. "Tommi kirjasi Talo
  28 p sarakkeeseen II" tai poltossa "Tommi poltti rivin Talo sarakkeessa I".
  Domain tallettaa viimeisimmän vahvistetun kirjauksen (`lastMove`, transientti:
  ei persistoidu, kuittaus näkyy vain heti vahvistuksen jälkeen).
- **Bonusrivin hover-selite**: kertoo variantin mukaisen ehdon, esim.
  "Sarakkeen yläosa yhteensä vähintään 84 p → +100 p". Kynnys ja arvo tulevat
  domainista (Scorecard), eivät kovakoodattuna UI:hin.
- **Yläsumman hover-selite**: selittää +/- -tahtiluvun (ero bonustahtiin,
  keskimäärin 3 tai 4 samaa per rivi variantin mukaan).
- **Tähtimyrsky erinomaisesta heitosta, kaksi porrasta.** Rajat kalibroitu
  simulaatiolla (300 yksinpeliä, ~74 000 heittoa) niin ettei pelistä tule
  jatkuvaa myrskyshowta; porras määräytyy käden harvinaisuuden, ei kombon
  nimen mukaan:
  - **Huippu** (tähtisade + ★-solujen hehku, ~6 krt/yksinpeli): Täyssuora,
    Jatsi, Superjatsi, Huvila, Torni sekä maksimeina Täyskäsi (666 55),
    Neljä samaa (6666) ja Kolme paria (66 55 44).
  - **Erinomainen** (pelkkä hehku, ~10 krt/yksinpeli): Pieni tai Suuri suora,
    Kolme paria, yläbonuksen varmistava kirjaus tai vähintään 3 ★-maksimiriviä
    samassa heitossa. Hehku kohdistuu juhlan aiheuttaneisiin soluihin.
  - Laukeaa vain heitosta (kerran per heitto), väri on ★-merkin accent (kulta
    pysyy lukituksen värinä), `prefers-reduced-motion` kytkee efektin pois.

### Muutettu
- Sarakeotsikoiden tekstit (I/II/III/ALAS/YLÖS) keskitetty `strings.ts`:ään
  (aiemmin kovakoodattu tulokorttikomponenttiin).

## [0.5.0] – 2026-07-04

### Lisätty
- **Kategorioiden hover-selitteet**: alaosan rivien nimillä (Pari, Huvila, Torni,
  suorat, ym.) on nyt hover/title-tooltip joka kertoo lyhyesti kombivaatimuksen.
- **Maksimipisteapuri**: kirjattavissa oleva ruutu saa pienen tähtimerkinnän kun
  ehdotuspisteet ovat kategorian teoreettinen maksimi: erityisen näkyvä suorilla,
  joissa ainoa mahdollinen pistemäärä on aina tämä maksimi.
- **Sarakeotsikoiden selitteet**: I/II/III/ALAS/YLÖS-otsikoilla on nyt
  hover/title-tooltip joka kertoo sarakkeen heittorajan tai täyttöjärjestyksen.
- **Heittoanimaatio**: heitetyt nopat "laskeutuvat" pöytään lyhyellä pyörähdyksellä
  ja pienellä porrastuksella. Lukituksen toggle ei käynnistä animaatiota, ja
  `prefers-reduced-motion` kytkee sen pois.
- **Ennätysoverlayn varianttivälilehdet**: 5 ja 6 nopan listat ovat nyt molemmat
  katsottavissa välilehdistä, myös aloitusnäytön 🏆-napista.

### Muutettu
- **Varmistukset teeman mukaisiksi**: Uusi peli- ja ennätysten tyhjennys
  -varmistukset käyttävät nyt pelin omaa overlay-dialogia selaimen
  `window.confirm`in sijaan.
- **Vahvista/Peru kiinteänä alapalkkina pystymobiilissa**: vahvistusnapit pysyvät
  ruudun alalaidassa käden ulottuvilla, vaikka noppatarjotin olisi vierinyt
  näkyvistä pending-solua valittaessa. Tarjottimen korkeus ei muutu (vakiokorkuinen
  actions-slot).
- **Sarakeotsikot pysyvät näkyvissä vaakamobiilissa**: tulokortin otsikkorivi on
  sticky vieritettäessä (border-collapse → separate vain tässä leiskassa, jotta
  sticky toimii ilman reunojen tuplaantumista).
- **Nimi palautettu Täysi → Superjatsi**: brändi, otsikko, manifest ja URL
  (https://tommi-superjatsi.vercel.app) vaihdettu takaisin. Nimitörmäys pistekategorian
  "Superjatsi" (6 samaa) kanssa hyväksytty tietoisesti, ei muutosta pelilogiikkaan.
- **Täyssuora 21 → 25** (+4 harvinaisuusbonusta): kuuden nopan täyssuora on niin
  harvinainen, että se palkitaan nyt erikseen.
- **Yläbonus 6 nopalla 50 → 100**: kynnyksen (84) täyttyessä 6 nopan variantissa
  bonus on nyt 100 (5 nopan 63/+50-sääntö ennallaan).
- **Heitä/Vahvista/Peru-napit venytetty tulokortin levyisiksi**: ohjaimet ja
  pisteruudukko rajautuvat nyt samaan reunaan sen sijaan että napit olisivat
  kapeampia ja keskitettyjä.

### Korjattu
- **Puuttuva `main`-landmark** (Lighthouse-accessibility-huomautus): `sj-app`:in
  sisältö kääritään nyt `<main>`-elementtiin sekä setup- että peli-/game-over-näkymässä.

## [0.4.2] – 2026-07-02

### Korjattu
- **Tarjottimen hyppiminen heittojen välissä**: noppa-alue ("pöytä") ja lukkorivi
  renderöidään nyt aina (vaikka tyhjänä) reservoidulla korkeudella, eivät enää
  mountaudu/unmountaudu heiton mukaan, pelialue ei enää hyppää ensimmäisen heiton
  tai "kaikki lukossa" -tilanteen kohdalla. Jäljelle jäänyt pienempi hyppy (pöydän
  `min-height` oli 12 px liian pieni todelliseen 2-rivin noppasisältöön nähden,
  150→162 px) korjattu myös: Heitä uudelleen- ja Vahvista-napit pysyvät nyt
  täsmälleen samalla korkeudella heiton yli.
- **Ennätykset eivät näkyneet aloitusnäytöllä**: `sj-header` (ja sen 🏆-nappi)
  puuttui kokonaan aloitusnäytöltä, joten ennätyksiä pääsi katsomaan vain kesken
  pelin tai pelin päätyttyä. Aloitusnäytölle lisätty oma 🏆-nappi.
- **PWA-service worker jäi tarjoilemaan vanhaa devissä**: cache-first SW rekisteröityi
  myös `npm run dev` -ympäristössä ja jätti vanhat `/src/*`-lähdetiedostot välimuistiin
  jokaisen koodimuutoksen yli. SW rekisteröidään nyt vain tuotannossa (ei localhost).

### Lisätty
- **"Lataa kuva tuloksesta"** peli päättyessä: Canvas-piirretty PNG-yhteenveto
  (pelaajat paremmuusjärjestyksessä + loppusumma), ei ulkoisia riippuvuuksia
  (`src/ui/recap-image.ts`). Ei tallennu pysyvästi ennätyslistalle, vain
  ladattavissa/jaettavissa pelin päättyessä.
- **Kaksi uutta maxi-yhdistelmää** (vain 6 nopan Superjatsi-variantti), sijoitettu
  Täyssuoran ja Sattuman väliin (kanoninen Maxi-Yatzy-järjestys): **Huvila**
  (2 eri kolmikkoa, pisteet = kaikkien 6 nopan summa) ja **Torni** (nelikkö + eri
  silmäluvun pari, pisteet = kaikkien 6 nopan summa). Sopimus päivitetty ensin
  `SUPERJATSI.md`:hen.

### Muutettu
- **Poltto-erotteluväri poistettu**: 0 p:n kirjattavissa olevat solut (ml. anti-jumi-poltto)
  ovat yhä klikattavia, mutta eivät enää saa mitään korostusväriä eikä numerotekstiä
  (ei vihreää eikä vanhaa punertavaa `.cell.avail.burn`-tyyliä). Vain pisteellinen solu
  (`score > 0`) merkitään vihreällä ja näyttää ehdotuspisteet, selkeyspäätös: yksi
  väri erottuu yksiselitteisesti "tästä saa pisteitä".

## [0.4.1] – 2026-07-02

### Lisätty
- **PWA-asennettavuus**: `manifest.webmanifest` + service worker (`public/sw.js`,
  network-first navigointi / cache-first assetit, offline-appishell) + noppa-aiheiset
  ikonit (`build/gen_icons.mjs`, 192/512/512-maskable). Asennettavissa työpöydälle ja
  mobiiliin, toimii ilman verkkoyhteyttä lataamisen jälkeen.

## [0.4.0] – 2026-07-02

### Lisätty
- **Jalometallinopat**: nopan sävy tummasta puusta kultaan silmäluvun mukaan
  (`.die.v1`–`.v6`), pipit vaaleat tummilla sävyillä ja tummat vaaleilla. Lukituksen
  kultareuna säilyy erottuvana (määrittelyjärjestys varmistettu).
- **ALAS/YLÖS-indikaattori**: järjestyksen seuraava täytettävä rivi näkyy nuolena
  (↓/↑) jo ennen heittoa, vuoron voi suunnitella etukäteen.
- **Uusi peli -varmistus**: ↺ kysyy vahvistuksen kun peli on kesken (symmetrisesti
  ennätysten tyhjennyksen kanssa). Päättyneen pelin jälkeen ei kysytä.
- Projektin `CLAUDE.md` (arkkitehtuuri- ja työtapaohjeet agenttisessioille).

### Muutettu
- **Poltto erottuu kirjauksesta**: 0 pisteen klikattava solu piirretään punertavana ja
  vaisumpana, pisteellinen vihreänä kuten ennen. Sääntö-overlayn poltto-kohta päivitetty.
- **Sarakehimmennys**: sarake jonka heittoraja on ylittynyt tällä vuorolla (I 2. heiton
  jälkeen, I+II 3:n) himmennetään otsikkoa myöten, näkee heti mitä heitto maksoi.
- **Yksinpelin loppuruutu**: "Voittaja: X" → "Tulos: N pistettä".
- ⚙ Asetukset-nappi piilotettu kunnes asetuksia oikeasti on (oli "tulossa"-placeholder).

## [0.3.1] – 2026-07-02

### Korjattu
- **Soft-lock**: peli saattoi jumittua pysyvästi, jos avoinna oli enää vain I/II-sarakkeen
  soluja ja heittoraja ylittyi (ei kirjattavaa, ei heittoja, tila myös persistoitui).
  Nyt avoimet solut saa tällöin polttaa heittorajasta riippumatta; pelaajalla on aina
  vähintään yksi laillinen siirto (anti-jumi-sääntö kirjattu SUPERJATSI.md:hen).
- **Viimeinen kirjaus ohitti Vahvista/Peru-vaiheen**: pelin viimeisen solun klikkaus
  päätti pelin ja kirjasi ennätyksen heti ilman vahvistusmahdollisuutta. Nyt `isOver()`
  ei ole tosi pending-tilassa → myös viimeinen kirjaus vahvistetaan tai perutaan.
- **Ennätyspäivä oli UTC-päivä**: `toISOString()` kirjasi Suomessa klo 00–03 pelatut
  pelit edelliselle päivälle. Nyt paikallinen päivä (`localToday`).
- **Heitetyt nopat saattoivat mennä päällekkäin** pöydällä (%-ankkurit vs. px-kokoiset
  nopat kapealla pöydällä). Pöytä on nyt 3-palstainen gridi: jokainen noppa omassa
  ruudussaan + pieni deterministinen kierto/siirtymä ("heitetty" ilme säilyy), lukitun
  nopan tilalle jää näkymätön haamupaikka → muut nopat eivät liiku lukittaessa.
- 5 uutta testiä (yht. 61); package.json-versio synkattu muutoslokiin.

## [0.3.0] – 2026-06-10

### Lisätty
- **Aloitusnäytön muisti**: pelaajien nimet ja pelaajamäärä tallentuvat localStorageen
  (`domain/prefs.ts`, SetupPrefs) ja esitäytetään seuraavalla kerralla. 5 uutta testiä (yht. 56).

### Muutettu
- Heitettyjen noppien pöytäalue kavennettu puoleen tarjottimen leveydestä (keskitetty).

## [0.2.1] – 2026-06-10

### Muutettu
- **Noppatarjotin kahteen vyöhykkeeseen**: heitetyt nopat asettuvat hajalleen omalle
  "pöytäalueelleen" (deterministiset ankkuripaikat + arvosta riippuva siirtymä ja kierto),
  lukitut nopat siirtyvät suoraan riviin pöydän alle. Aiemmin kaikki olivat samassa rivissä.

## [0.2.0] – 2026-06-10

### Lisätty
- **Ennätykset (top 10)**: pelin loppusummat tallentuvat paikalliseen ennätyslistaan
  (localStorage, ei mitään verkkoon). Lista per variantti (5 ja 6 noppaa erikseen),
  merkintä = nimi + pisteet + päivä. Uudet ennätykset korostetaan ★:llä loppunäytössä.
  Headerin 🏆-nappi avaa listan kesken pelin; listan voi tyhjentää (vahvistuskysymys).
- 9 uutta testiä (`highscores.test.ts`): yhteensä 51.

## [0.1.0] – 2026-06-05

Ensimmäinen julkaisu. Pelattavissa: https://tommi-taysi.vercel.app

### Lisätty
- **Pelimoottori (domain)**: nopat, pisteytys, sarakerajoitteet (strategiakuvio:
  `ThrowLimitColumn` I/II/III, `OrderedColumn` ALAS/YLÖS), tulokortti yläbonuksineen
  (kynnys 63 / 84, +50) ja juokseva poikkeama, `GameState`-vuorologiikka.
- **Variantit**: 5 nopan jatsi ja 6 nopan Superjatsi, valinta aloitusnäytöllä.
- **Pelaajat**: 1–6 hot-seat (pass-and-play).
- **Kategoriat**: yläosa Ykköset–Kutoset; alaosa Pari, Kaksi paria, Kolme paria (6 noppaa),
  Kolme/Neljä samaa, Täyskäsi, Pieni suora (15), Suuri suora (20), Täyssuora (21, 6 noppaa),
  Sattuma, Jatsi (50), Superjatsi (100, 6 noppaa).
- **Kaksivaiheinen kirjaus**: ruudun klikkaus = väliaikainen, Vahvista siirtää vuoron, Peru peruu.
- **Polttaminen**: minkä tahansa avoimen rivin saa merkitä nollaksi.
- **UI** (Web Components): aloitusnäyttö, header (i-info + asetukset), vuorotila,
  noppatarjotin, matriisitulokortti. Heitetyt nopat "sekamelskana", lukitut suorassa rivissä.
- **Responsiivinen layout**: pysty = pino, vaaka (puhelin) = kaksipalstainen (ohjaimet + vierivä tulokortti).
- **Persistointi**: kesken jäänyt peli tallentuu localStorageen ja palautuu (turvallinen lataus).
- **Testit**: 42 Vitest-testiä (pisteytys, sarakkeet, tulokortti, peli, tallennus).
- **Julkaisu**: GitHub-repo + Vercel-tuotanto + GitHub-auto-deploy (push → deploy).

### Tekniikka
- Vite + TypeScript + Web Components, ei Reactia/raskaita kirjastoja. Tuotantobundle ~7 kB gzip.
