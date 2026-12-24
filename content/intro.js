/* All on-screen text for the scroll intro (intro.html).
   Source for the clouds, the ages and the rooms: CDC, "Signs and Symptoms of Autism Spectrum Disorder"
   https://www.cdc.gov/autism/signs-symptoms/index.html (reviewed by CDC Dec 3, 2026; read Dec 23, 2026).
   The Filipino wording is ours, so every card is still  status: 'draft'  until the group checks it.
   src: 'cdc'   = the facts are on that page
        'who'   = WHO fact sheet "Autism" (Sep 17, 2025; read Dec 23, 2026): https://www.who.int/news-room/fact-sheets/detail/autism-spectrum-disorders
        'group' = kept from the prototype; the facts are NOT on that CDC page and still need a source
   Text levels: title, then class="lead" = the one sentence to remember, then plain <p> = details, small = source.
   Loaded as a plain script so intro.html also opens straight from the folder, with no server. */
window.INTRO = {
  title: {
    name: 'Sa Mata ni Andi',
    sub: 'Unawain ang autism sa isang Sabadong umaga.',
    lede: 'Isang interactive na kuwento para sa mga magulang at kaanak.',
    cue: 'Mag-scroll pababa',
    warning: '<b>Paalala:</b> may malalakas na tunog at gumagalaw na epekto sa bahaging interactive. Mas mainam kung naka-headphones.',
    skip: 'Laktawan ang intro'
  },
  chapters: { clouds: 'Ano ang ASD?', ages: 'Maagang senyales', house: 'Sa loob ng bahay', gate: 'Bago lumabas' },
  of: 'sa', // "1 sa 5"

  /* ---------- clouds: what ASD is ---------- */
  clouds: [
    { status: 'draft', src: 'cdc', title: 'Ano ang autism?',
      body: '<p class="lead">Ang autism spectrum disorder (ASD) ay isang developmental disability, o kapansanan sa <span class="nb">pag-unlad</span>, na dulot ng mga pagkakaiba sa utak.</p><p>Maaaring iba rin ang paraan ng pagkatuto, paggalaw, o pagbibigay-pansin ng taong may autism.</p>',
      small: 'Batay sa CDC' },
    { status: 'draft', src: 'cdc', title: 'Dalawang pangunahing bahagi',
      body: '<ul class="ab"><li><i>A</i><span class="lead">Hirap sa pakikipag-usap at pakikisalamuha</span>Halimbawa, umiiwas sa tingin o hindi ito napapanatili.</li><li><i>B</i><span class="lead">Limitado o paulit-ulit na kilos at interes</span>Halimbawa, inihahanay ang mga laruan, kailangang sundin ang routine, o kakaiba ang reaksyon sa tunog, amoy, lasa, itsura o hawak.</li></ul>',
      small: 'Batay sa CDC at <span class="nb">DSM-5-TR</span>' },
    { status: 'draft', src: 'cdc', title: 'Iba pang maaaring kasama',
      body: '<ul><li>Naantalang pagsasalita, paggalaw o pagkatuto</li><li>Sobrang likot, padalos-dalos, o hirap magpokus</li><li>Kakaibang gawi sa pagkain at pagtulog; problema sa tiyan, tulad ng pagtitibi</li><li>Pagkabalisa, kakaibang mood, o sobra o kulang na takot</li><li>Epilepsy o seizure</li></ul>',
      small: 'Batay sa CDC' },
    { status: 'draft', src: 'cdc', title: 'Iba-iba ang bawat bata',
      body: '<p class="lead">Maaaring wala sa isang batang may autism ang lahat, o kahit alin, sa mga halimbawang makikita mo rito.</p><p>May mga taong walang autism na may ganito ring katangian. Pero sa taong may autism, maaaring maging napakahirap ng buhay dahil sa mga ito.</p>',
      small: 'Batay sa CDC' },
    { status: 'draft', src: 'who', title: 'Hindi ito kasalanan ng magulang',
      body: '<p class="lead">Hindi ito dulot ng maling pagpapalaki o ng bakuna.</p><p>Malaki ang naitutulong ng maagang pagkilala at tamang suporta, kaya mahalagang makita ang mga senyales.</p>',
      small: 'Batay sa WHO (bakuna at maagang suporta)' }
  ],

  /* ---------- in front of the house: one stop per age on the CDC page ---------- */
  ages: [
    { status: 'draft', src: 'cdc', stamp: ['9', 'buwan'], tag: '9 buwan', title: 'Hindi tumutugon sa pangalan',
      body: '<p class="lead">Pagsapit ng 9 na buwan, hindi tumutugon kapag tinatawag ang pangalan.</p><p>Hindi rin makita sa mukha kung masaya, malungkot, galit o nagulat.</p>' },
    { status: 'draft', src: 'cdc', stamp: ['12', 'buwan'], tag: '12 buwan', title: 'Hindi nakikipaglaro o kumakaway',
      body: '<p class="lead">Pagsapit ng 12 buwan, hindi nakikisali sa simpleng laro tulad ng pat-a-cake.</p><p>Kaunti o walang senyas. Halimbawa, hindi kumakaway ng “ba-bye.”</p>' },
    { status: 'draft', src: 'cdc', stamp: ['15', 'buwan'], tag: '15 buwan', title: 'Hindi ibinabahagi ang gusto niya',
      body: '<p class="lead">Pagsapit ng 15 buwan, hindi ibinabahagi sa iba ang interes niya.</p><p>Halimbawa, hindi ipinapakita sa iyo ang bagay na gusto niya.</p>' },
    { status: 'draft', src: 'cdc', stamp: ['18', 'buwan'], tag: '18 buwan', title: 'Hindi tumuturo para ipakita',
      body: '<p class="lead">Pagsapit ng 18 buwan, hindi tumuturo para ipakita sa iyo ang isang bagay na nakakatuwa.</p>' },
    { status: 'draft', src: 'cdc', stamp: ['2', 'taon'], tag: '2 taon', title: 'Hindi napapansin ang nasaktan',
      body: '<p class="lead">Pagsapit ng 24 na buwan <span class="nb">(2 taon)</span>, hindi napapansin kapag may ibang nasaktan o malungkot.</p>' },
    { status: 'draft', src: 'cdc', stamp: ['3', 'taon'], tag: '3 taon', title: 'Hindi sumasali sa ibang bata',
      body: '<p class="lead">Pagsapit ng 36 na buwan <span class="nb">(3 taon)</span>, hindi napapansin ang ibang bata at hindi sumasali sa laro nila.</p>' },
    { status: 'draft', src: 'cdc', stamp: ['4', 'taon'], tag: '4 taon', title: 'Hindi naglalaro ng “kunwari”',
      body: '<p class="lead">Pagsapit ng 48 na buwan <span class="nb">(4 taon)</span>, hindi nagkukunwaring iba habang naglalaro, tulad ng pagiging teacher o superhero.</p>' },
    { status: 'draft', src: 'cdc', stamp: ['5', 'taon'], tag: '5 taon', title: 'Hindi kumakanta o sumasayaw para sa iyo',
      body: '<p class="lead">Pagsapit ng 60 buwan <span class="nb">(5 taon)</span>, hindi kumakanta, sumasayaw o umaarte para sa iyo.</p>' }
  ],
  agesSource: 'Batay sa CDC',
  andi: { status: 'draft', src: 'group', stamp: ['6', 'taon'], tag: 'Si Andi, 6 taon', title: 'Ito si Andi, anim na taon',
    body: '<p class="lead">Sumama tayo sa loob ng bahay para makita ang ilang senyales sa mas malaking bata.</p>' },

  /* ---------- inside the house: one sign from the CDC page per scene ---------- */
  house: {
    r0a: { status: 'draft', src: 'cdc', title: 'Hindi tumutugon kapag tinatawag', tag: ['A', 'A · Pakikisalamuha'],
      body: '<p class="lead">Ilang beses nang tinawag ni Nanay si Andi, pero hindi siya tumutugon.</p>' },
    r0b: { status: 'draft', src: 'cdc', title: 'Kakaibang reaksyon sa tunog at ilaw', tag: ['B', 'B · Pandama (sensory)'],
      body: '<p class="lead">Biglang umilaw at tumunog ang TV.</p><p>Tinakpan ni Andi ang mga tenga niya at umugoy-ugoy.</p>' },
    r1: { status: 'draft', src: 'cdc', title: 'Gulong lang ang pinapansin', tag: ['B', 'B · Paulit-ulit'],
      body: '<p class="lead">Hindi ang buong laruang jeepney ang pinaglalaruan ni Andi, kundi ang gulong nito.</p><p>Ganito rin siya maglaro sa bawat pagkakataon.</p>' },
    r1b: { status: 'draft', src: 'cdc', title: 'Dapat nakahanay', tag: ['B', 'B · Paulit-ulit'],
      body: '<p class="lead">Inihahanay ni Andi ang mga laruang jeepney.</p><p>Nang galawin ng nakababatang kapatid ang isa, nabahala si Andi at ibinalik ito sa pila.</p>' },
    r2: { status: 'draft', src: 'cdc', title: 'Inuulit ang mga salita', tag: ['B', 'B · Paulit-ulit'],
      body: '<p class="lead">“Gusto mo ng saging?” tanong ni Nanay. “Gusto mo ng saging?” ulit ni Andi, nang hindi tumitingin.</p><p><b>Echolalia</b> ang tawag dito.</p>' },
    r3: { status: 'draft', src: 'cdc', title: 'Umiikot, pumapagaspas ang kamay', tag: ['B', 'B · Paulit-ulit'],
      body: '<p class="lead">Paikot-ikot si Andi at ipinapagaspas ang mga kamay.</p><p>Puno ng guhit ng jeepney ang dingding, ang paborito niyang paksa.</p>' },
    r4: { status: 'draft', src: 'cdc', title: 'Kailangang pareho ang ruta', tag: ['B', 'B · Routine'],
      body: '<p class="lead">Iisang ruta ang nilalakad ni Andi.</p><p>Nang may nakaharang na labahan, nabahala siya kahit maliit lang ang nabago.</p>' },
    cav: { status: 'draft', src: 'group', warn: true, title: 'Hindi sapat ang isang senyales',
      body: '<p class="lead">Maraming bata ang gumagawa ng mga ito paminsan-minsan.</p><p>Tingnan kung ilan, gaano kadalas, at kung nakakaapekto sa araw-araw na buhay ng bata.</p>' }
  },

  /* ---------- out the gate ---------- */
  gate: [
    { status: 'draft', src: 'group', title: 'Napapansin mo ba ito sa iyong anak?', // "talk to the doctor" is on the CDC page; the rest is not
      body: '<p class="lead">Hindi ito diagnosis.</p><p>Kung may alalahanin ka sa <span class="nb">pag-unlad</span> ng bata, kausapin ang <b>pediatrician o developmental pediatrician</b>. Sa edad 18 at 24 na buwan, may screening para sa autism <span class="nb">(M-CHAT-R/F)</span>.</p><p>Kapag <b>nawala ang dating salita, babbling o pakikisalamuha</b> sa kahit anong edad, kumonsulta agad.</p>' }, // a list of clinics and support groups can go here as  small: '...'  once it is ready
    { status: 'draft', src: 'group', title: 'Tungkol sa website',
      body: '<p class="lead">Sasamahan mo si Andi at si Nanay papunta sa palengke.</p><p>Makikita mo ang mundo sa mata ni Andi, at ikaw ang pipili kung paano tutugon si Nanay.</p><p>Isa lang itong paglalarawan. Iba-iba ang bawat batang may autism.</p>' },
    { status: 'draft', src: 'group', title: 'Bantayan ang pakiramdam ni Andi',
      meter: ['Kalmado', 'Balisa', 'Sobra na', 'Meltdown'],
      body: '<ul><li>Lumalabas bilang salita ang mga tunog.</li><li>Gamitin ang mouse o keyboard.</li></ul>',
      start: 'Simulan ang lakad',
      small: 'Sanggunian: CDC, Signs and Symptoms of ASD (2026); WHO, Autism (2025); DSM-5-TR; Nelson Textbook of Pediatrics (ASD)' }
  ],

  /* ---------- words inside the drawings ---------- */
  words: { // draft
    name: 'Andi!', clap: 'Palakpak!', bye: 'Ba-bye!', what: 'Ano ’yan?', kite: 'Ano’ng nakita mo?', cry: 'Huhu!',
    play: 'Laro tayo!', hero: 'Ako si Superhero!', sing: 'Kanta tayo!',
    tv1: 'BIP! BIP!', tv2: 'TIRIRIT!', call: 'Andi! Andi!', ask: 'Gusto mo ng saging?',
    rooms: ['Sala', 'Laruan', 'Kusina', 'Pasilyo', 'Bakuran']
  }
};
