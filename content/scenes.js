/* All on-screen story text for "Sa Mata ni Andi".
   Source: the group's plan, "Group 9 PEDIATRIC SUMMIT - STORY" (Dec 22, 2026).
   The group's sentences are kept as submitted; only typing slips were fixed.
   In a senses line, | marks where one thing ends and the next begins, so each part can light up while it is shown
   or heard (js/senses.js). The mark itself is never seen on screen.
   Lines marked  // draft  did not come from the group's plan and still need their check.
   Loaded as a plain script so story.html also opens straight from the folder, with no server. */
window.STORY = {

  /* ---------- Scene 1: the gate (not in the group's plan, kept from the prototype) ---------- */
  opening: [ // draft
    'Sabado ng umaga sa isang barangay.',
    'Papunta sa palengke si Nanay at si Andi, anim na taong gulang.',
    'Para sa karamihan, ordinaryong lakad lang ito.',
    'Pero si Andi ay may autism.',
    'Silipin natin ang mundo sa mata ni Andi.'
  ],
  povStart: 'Mainit ang kamay ni Nanay. Dito, ligtas si Andi.', // draft

  /* ---------- small on-screen words ---------- */
  ui: { // draft
    sound: 'Tunog: bukas', muted: 'Tunog: naka-mute', next: 'Magpatuloy',
    levels: ['Kalmado', 'Balisa', 'Sobra na', 'Meltdown'],
    senses: 'Ang nararanasan ni Andi', sees: 'Nakikita', hears: 'Naririnig', smells: 'Naaamoy', feels: 'Nararamdaman',
    good: 'Nakatulong', bad: 'Hindi nakatulong', better: 'Mas makakatulong', worse: 'Lalong lumala', again: 'Subukan ulit.', againBtn: 'Pumili ulit',
    source: 'Pinagmulan',
    walk1: 'Pindutin nang matagal ang ↑ o W para maglakad · ← → para lumingon', walk: '↑ o W para ituloy ang lakad',
    walkTouch: 'Pindutin nang matagal ang “Lakad”'
  },
  toasts: { // draft, kept from the prototype
    sabay: 'Tiktilaok... bzzzz... brrrm... Sabay-sabay na naririnig ni Andi ang lahat.',
    filter: 'Hindi kayang “i-filter” ng utak ni Andi ang mga tunog na madaling balewalain ng iba.',
    tita: 'Malapit na sa tindahan ni Tita Baby.', jeep: 'May paparating na jeep...'
  },
  /* sound words that float over the picture */
  words: {
    kurot: 'KUROT!', mano: 'MANO!', horn: 'PEEEEP!', horn2: 'PEEEEP!!', rooster: 'tiktilaok!', para: 'Para po!', count: 'Jeepney!',
    taho: 'Tahooo!', icecream: '♪ ting-ting-ting ♪', dog: 'Aw! Aw!', tilaok: 'Tiktilaok!', pabili: 'Pabili!', // draft, for the recorded street sounds
    sense: { piip: 'Piiip! Piiip!', brrm: 'BRRRM!', uy: 'Uy, Andi!', kling: 'kling! kling!', magkano: 'Magkano po?', tok: 'TOK! TOK! TOK!', drill: 'BZZZZZT!', laro: 'Laro tayo!' }, // draft, heard while the senses are shown
    handaan: ['♪ LA LA LA! ♪', 'TOK! TOK!', 'Happy birthday!', 'BZZZZT!', 'Kain na!', 'KLANG!', '♪ ♪ ♪'],
    daan: ['BRRRR-DT-DT-DT!', 'Dito na lang dumaan!', 'KLANG!', 'BRRRRM', 'DT-DT-DT!'],
    palengke: ['Sariwa, bili na!', 'Tabi po, dadaan!', 'KALABOG!', 'Magkano ’to?', 'Tawad pa!', 'Bili na, suki!'],
    isda: ['Bili na kayo, sariwa!', 'TSK-TSK', 'TSK-TSK-TSK'],
    shed: ['BRRMMM!', 'PEEEEEP!'],
    bilang: ['Isa!', 'Dalawa!', 'Tatlo!', 'Apat!', 'Lima!', 'Anim!', 'Pito!', 'Walo!', 'Siyam!', 'Sampu!'],
    meltdown: ['ANDI!', 'Ano ba ’yan?', 'PEEEP!', 'Hala!', 'Tingnan mo!', 'BRRRM', 'Bakit?', 'Aw! Aw!', 'Tumahan ka!']
  },

  /* ---------- between the scenes ---------- */
  links: { // draft: joins between the scenes, added on Dec 23, 2026; the wording did not come from the group's plan
    tuloy: 'Nagpatuloy sina Nanay at Andi sa kaliwang bangketa.', // draft, scene 6 to 7
    tawid: 'Tumawid sina Nanay at Andi sa kaliwang bangketa at nagpatuloy sa paglalakad.', // draft, scene 6 to 7
    nanay: 'Dito lang tayo sa gilid, anak. Malapit na tayo sa palengke.', // draft, scene 6 to 7
    siksikan: 'Dahan-dahang dumaan sina Nanay at Andi sa pagitan ng mga tao, papunta sa isdaan.', // draft, scene 8 to 9
    saging: { // draft, scene 9 to 10
      punta: 'Nakabili na ng isda si Nanay. Isa na lang ang kulang: ang saging na hiniling ni Andi.',
      andi: 'Nay, saging po!',
      nanay: 'Oo, anak, hindi ko nakalimutan. Ate, isang piling po ng saging.',
      bayad: 'Nagbayad si Nanay, at iniabot ng tindera ang isang piling ng saging.',
      tinderaName: 'Tindera ng prutas',
      tindera: 'Ito na ang saging mo. Salamat po!',
      hawak: 'Hawak na ni Andi ang saging na gusto niyang bilhin.'
    }
  },

  scenes: {
    mata: {
      n: 2, title: 'Pagtingin sa mata', status: 'final', first: 'A',
      happens: [
        'Habang naglalakad papuntang palengke, tinanong ni Nanay si Andi kung ano ang gusto niyang bilhin.',
        'Nakatingin si Andi sa mga dumaraang sasakyan habang nakikinig sa kaniyang nanay.'
      ],
      struggle: 'Nahihirapan siyang tumingin nang diretso sa mga mata ni Nanay dahil hindi siya komportable.',
      senses: {
        sees: 'Mga dumaraang sasakyan,| tindahan,| at mukha ni Nanay.',
        hears: 'Busina ng mga sasakyan| at boses ni Nanay.',
        smells: 'Usok mula sa kalsada| at bagong lutong pandesal.',
        feels: 'Hindi komportable kapag kailangang tumingin nang diretso sa mata| habang nakikinig.'
      },
      dialogue: [
        { who: 'Nanay', line: 'Andi, anong gusto mong bilhin sa palengke?' },
        { who: 'Andi', line: 'Saging po.', note: 'Habang nakatingin sa ibang direksyon' }
      ],
      q: 'Napansin ni Nanay na hindi siya tinitingnan ni Andi. Paano kaya siya tutugon?',
      A: {
        label: 'Hayaan si Andi na tumingin kung saan siya komportable, at kausapin siya nang mahinahon',
        action: 'Hinahayaan ni Nanay si Andi na tumingin kung saan siya komportable habang kinakausap siya nang mahinahon.',
        line: 'Sige, anak. Ayos lang kahit hindi ka nakatingin sa akin. Bibili tayo ng saging.',
        after: ['Gumagaan ang pakiramdam ni Andi dahil hindi siya pinipilit. Mas nakakapagpokus siya sa sinasabi ni Nanay at nagiging komportable siyang makipag-usap.']
      },
      B: {
        label: 'Pilitin si Andi na tumingin sa kaniyang mga mata, at pagalitan siya',
        action: 'Pinipilit ni Nanay si Andi na tumingin sa kaniyang mga mata at pinapagalitan siya.',
        line: 'Andi! Tumingin ka sa akin kapag kinakausap kita. Napakabastos naman kung hindi ka nakatingin!',
        after: ['Lalong nababalisa si Andi at nahihirapang magpokus sa sinasabi ni Nanay. Yumuyuko siya at pansamantalang tumatahimik dahil sa nararamdamang pressure.']
      },
      why: 'Para sa ilang batang may autism, maaaring hindi komportable at nakaka-stress ang direktang pakikipagtinginan. Ang hindi pagtingin sa mata ay hindi nangangahulugang hindi sila nakikinig o walang respeto. Sa pamamagitan ng hindi pamimilit, natutulungan silang makipag-usap sa paraang komportable para sa kanila.',
      cite: ['apa'],
      takeaway: 'Hindi kailangang magtagpo ang ating mga mata upang magkaintindihan. Ang mahalaga ay ang pakikinig at pag-unawa sa isa’t isa.'
    },

    busina: {
      n: 3, title: 'Busina ng jeepney', status: 'final', first: 'B',
      happens: [
        'Nagulat si Andi at agad niyang tinakpan ang kaniyang mga tainga. Huminto siya sa paglalakad dahil sa lakas ng tunog.'
      ],
      senses: {
        sees: 'Mga jeepney,| sasakyan,| at mga taong naglalakad.',
        hears: 'Malakas na busina at ingay ng mga makina.', // no | here: S wants the horn and the engines as one animation
        smells: 'Usok mula sa mga sasakyan.',
        feels: 'Pagkagulat,| kaba,| at hindi komportableng pakiramdam dahil sa malakas na tunog.'
      },
      dialogue: [
        { who: 'Andi', line: 'Nanay, ang ingay po! Ayoko po!', note: 'Habang nakatakip ang mga kamay sa kaniyang tainga' },
        { who: 'Nanay', line: 'Anak, nagulat ka ba sa busina?' }
      ],
      q: 'Hindi komportable si Andi at tila kinakabahan. Ano ang gagawin ni Nanay?',
      A: {
        label: 'Akayin si Andi sa mas ligtas at tahimik na lugar, at bigyan siya ng oras na kumalma',
        action: 'Inakay ni Nanay si Andi patungo sa mas ligtas at tahimik na lugar. Hinayaan niya itong takpan ang mga tainga at binigyan ng oras na kumalma.',
        line: 'Nandito lang si Nanay. Dito muna tayo sa mas tahimik na lugar hanggang maging okay ang pakiramdam mo.',
        after: ['Unti-unting kumakalma si Andi dahil nabawasan ang ingay sa paligid. Mas nararamdaman niyang ligtas siya at nauunawaan ni Nanay.']
      },
      B: {
        label: 'Balewalain ang nararamdaman ni Andi, at pilitin siyang magpatuloy sa paglalakad',
        action: 'Binalewala ni Nanay ang nararamdaman ni Andi at pinilit siyang magpatuloy sa paglalakad.',
        line: 'Busina lang naman ’yan! Ang arte mo. Halika na, bilisan mo!',
        after: ['Lalong kinakabahan si Andi at mas mahigpit niyang tinatakpan ang kaniyang mga tainga. Maaari siyang maiyak at mahirapang magpatuloy sa paglalakad.']
      },
      why: 'Ang mga taong may ASD ay maaaring magkaroon ng kakaibang pagtugon sa mga pandamang stimuli, tulad ng malalakas na tunog. Ang paglipat sa mas tahimik na lugar at pagbibigay ng oras upang kumalma ay mga paraan upang matugunan ang pandamang pangangailangan ni Andi nang may pag-unawa.',
      cite: ['apa'],
      takeaway: 'Ang ingay na karaniwan para sa atin ay maaaring napakahirap tiisin para sa iba. Piliing umunawa kaysa manghusga.'
    },

    tita: {
      n: 4, title: 'Si Tita Baby sa sari-sari store', status: 'final', first: 'B',
      happens: [
        /* draft: since Dec 23 Tita Baby stays inside her store. The plan said "Tuwang-tuwang lumapit si Tita Baby kay Andi." */
        'Napadaan sina Andi at Nanay sa sari-sari store ni Tita Baby. Mula sa loob ng tindahan, tuwang-tuwang binati ni Tita Baby si Andi.' // draft
      ],
      struggle: 'Napaatras si Andi, hinawakan ang kanyang pisngi, at nagtago sa likod ni Nanay.',
      senses: {
        sees: 'Makukulay na pakete ng sitsirya,| nakangiting mukha ni Tita Baby,| at kamay na papalapit sa kaniyang mukha.',
        hears: 'Malakas na pagbati ni Tita Baby,| kalansing ng mga barya,| at mga taong bumibili sa tindahan.',
        smells: 'Matapang na pabango ni Tita Baby| at amoy ng mga bagong inihaw na banana cue.', // S changed "pritong" to "inihaw", to match the vendor who grills them on the street
        feels: 'Pagkagulat| at pananakit ng pisngi dahil sa biglaang pagkurot.| Naiilang din siya dahil inaasahang magmano at makipagtinginan kay Tita Baby.'
      },
      dialogue: [
        { who: 'Tita Baby', line: 'Uy, Andi! Ang laki-laki mo na! Ang cute-cute mo talaga!' },
        { who: 'Tita Baby', line: 'O, mano ka muna kay Tita!' },
        { who: 'Andi', line: 'Ayoko po, Nay…' }
      ],
      q: 'Inabot ni Tita Baby ang kanyang kamay upang magmano si Andi. Paano kaya siya tutulungan ni Nanay?',
      A: {
        label: 'Si Nanay muna ang babati, at hahayaan si Andi na bumati sa sarili niyang paraan',
        action: 'Si Nanay muna ang bumati kay Tita Baby. Ipinaliwanag niya nang mahinahon na hindi komportable si Andi kapag bigla siyang hinahawakan at hinayaan siyang bumati sa sarili niyang paraan.',
        after: [
          'Unti-unting lumuwag ang pagkakahawak ni Andi sa damit ni Nanay. Sumilip siya mula sa likod nito at bahagyang kumaway kay Tita Baby.',
          'Gumaan ang kanyang pakiramdam dahil nakabati siya nang hindi napipilitang magpahawak o makipagtinginan.'
        ]
      },
      B: {
        label: 'Hawakan ang kamay ni Andi at ilapit sa kamay ni Tita Baby, para maging magalang siya',
        action: 'Dahil nais ni Nanay na maging magalang si Andi, hinawakan niya ang kamay nito at inilapit sa kamay ni Tita Baby kahit umiiwas na siya.',
        after: [
          'Lalong hinigpitan ni Andi ang pagkakahawak sa damit ni Nanay at pilit na binabawi ang kanyang kamay. Nagsimula siyang umiyak at paulit-ulit na sinabing, “Ayoko po!”',
          'Nadagdagan ang kanyang pagkabalisa mula sa mga nauna niyang naranasan sa daan.'
        ]
      },
      why: 'Ang ilang batang may autism ay sensitibo sa paghipo, kaya ang simpleng pagkurot sa pisngi o biglaang paghawak ay maaaring magdulot ng matinding pagkailang o pananakit. Ang pagbibigay ng ibang paraan ng pagbati, tulad ng pagkaway, ay nakatutulong upang makisalamuha ang bata nang komportable. Sa ganitong paraan, natututo siyang magpakita ng paggalang habang iginagalang din ang kanyang personal na hangganan.',
      cite: ['nas'],
      takeaway: 'Maraming paraan upang magpakita ng paggalang. Minsan, sapat na ang isang simpleng pagkaway.'
    },

    ingay: {
      n: 6, title: 'Konstruksiyon at videoke', status: 'final', first: 'A',
      happens: [
        'Habang naglalakad si Andi at ang kaniyang nanay sa sidewalk, napadaan sila sa isang bahay na nagse-celebrate ng birthday. Ang mga lamesa at bisita ay nakaharang sa sidewalk, habang sinasabayan pa ng malakas na karaoke.',
        'Bukod pa rito, ang katabing bakuran ay may construction site na gumagawa ng building. Rinig na rinig ang mga makina at martilyo na ginagamit sa konstruksiyon.'
      ],
      senses: {
        sees: 'Maraming hindi kilalang tao.| Napakaraming nangyayari,| tulad ng mga bisitang nagkakainan| at mga batang naglalaro sa kalsada.',
        hears: 'Titong kumakanta sa karaoke.| Malalakas na pagpukpok ng martilyo| at pag-drill ng semento.',
        feels: 'Hindi mapakali si Andi| dahil sa samo’t saring ingay na naririnig at sa dami ng nangyayari sa kaniyang paligid.'
      },
      dialogue: [
        { who: 'Nanay', line: 'Naku, anak, may pa-bertdey kina Aling Tessa! Dito pa sila sa sidewalk naghandaan. Si Manong Junjun, sige ang pagkanta sa karaoke!' },
        { who: 'Andi', line: 'Nanay, ayaw ko po dito dumaan.' }
      ],
      q: 'Ayaw dumaan ni Andi sa handaan. Ano ang gagawin ni Nanay?', // draft: the plan has no question line here
      A: {
        label: 'Tumawid sa mas tahimik na gilid ng bangketa',
        action: 'Tumawid sina Andi at ang kaniyang nanay sa mas tahimik na gilid ng bangketa.',
        after: ['Mas ligtas at mas payapa ang pakiramdam ni Andi sa bahaging ito ng kalsada, malayo sa ingay at sa dami ng tao.']
      },
      B: {
        label: 'Dumaan pa rin, at kumustahin sina Aling Tessa sa kanilang handaan',
        action: 'Hindi pinakinggan ni Nanay ang kahilingan ni Andi, at kinumusta pa sina Aling Tessa sa kanilang handaan.',
        after: ['Sobrang nao-overwhelm si Andi dahil sa ingay at sa dami ng tao.']
      },
      why: 'May sensory sensitivity ang maraming batang may autism, kaya ang malakas na karaoke, martilyo, drill, at dami ng tao ay puwedeng magdulot ng sensory overload. Nang pinakinggan ni Nanay si Andi at inilipat siya sa mas tahimik na bahagi ng bangketa, nabawasan ang mga stimulus na nagpapahirap sa kaniya. Ipinakita rin nito na mahalaga ang sinasabi at nararamdaman ni Andi, kaya mas panatag siya at mas nagtitiwala kay Nanay.',
      /* Same paragraph in the present tense, because on this path Nanay did not cross. */
      whyB: 'May sensory sensitivity ang maraming batang may autism, kaya ang malakas na karaoke, martilyo, drill, at dami ng tao ay puwedeng magdulot ng sensory overload. Kapag pinakinggan ni Nanay si Andi at inilipat siya sa mas tahimik na bahagi ng bangketa, nababawasan ang mga stimulus na nagpapahirap sa kaniya. Ipinapakita rin nito na mahalaga ang sinasabi at nararamdaman ni Andi, kaya mas panatag siya at mas nagtitiwala kay Nanay.',
      cite: ['dsmB4'],
      takeaway: 'Para sa batang may autism, malaking tulong ang pakikinig sa kaniyang sinasabi at ang paglayo sa sobrang ingay, dahil dito siya nagiging mas kalmado at ligtas.'
    },

    daan: {
      n: 7, title: 'Saradong daan', status: 'final', first: 'B',
      happens: [
        'Nakasara ang kanto na lagi nilang dinaraanan dahil may inaayos na kalsada. May nakaharang na orange na harang at signboard na “Bawal Dumaan.”',
        'Biglang huminto si Andi at kumapit nang mahigpit sa kamay ni Nanay dahil ito ang nakasanayan niyang daan araw-araw.'
      ],
      senses: {
        sees: 'Mga orange na road barrier,| signboard na “Road Under Repair,”| at mga manggagawang may suot na helmet.',
        hears: 'BRRRR-DT-DT-DT! ng jackhammer,| malakas na sigaw ng “Dito na lang dumaan!”,| at ingay ng mga sasakyang umiikot.',
        smells: 'Amoy ng bagong semento,| alikabok,| at usok ng mga sasakyan.',
        /* draft: since Dec 23 this leaves out the stiff shoulders ("Naninigas ang kaniyang mga balikat") and shows only the hand */
        feels: 'Pagkalito,| kaba,| at pagkabalisa dahil nagbago ang nakasanayan niyang daan.| Mahigpit ang hawak niya kay Nanay.' // draft
      },
      dialogue: [
        { who: 'Andi', line: 'Nay, hindi dito! Diyan tayo dumadaan palagi!', note: 'Habang hinihila si Nanay patungo sa nakasarang kanto' },
        { who: 'Nanay', line: 'Oo, anak, alam ko. Inaayos nila ang daan ngayon kaya kailangan nating mag-iba ng ruta.' },
        { who: '', line: 'Nagsisimula nang umiyak at mataranta si Andi dahil sa biglaang pagbabago.' }
      ],
      q: 'Ano ang gagawin ni Nanay?',
      A: {
        label: 'Tumigil muna, at ipaliwanag ang mangyayari gamit ang “una-tapos” (first-then) na paalala',
        action: 'Tumigil muna si Nanay sa ligtas na gilid, yumuko para magkapantay sila, at mahinahong ipinaliwanag ang mangyayari gamit ang “una-tapos” (first-then) na paalala.',
        line: 'Anak, nakasara ang daan. Una, liliko tayo sa kabilang kanto. Tapos, diretso na tayo sa palengke para bumili ng saging.',
        card: { una: 'Liliko sa kabilang kanto', tapos: 'Palengke, bili ng saging' },
        after: ['Huminga nang malalim si Andi. Kahit may kaunting alinlangan pa rin, mas naiintindihan niya kung ano ang mangyayari kaya dahan-dahan siyang sumunod kay Nanay papunta sa bagong daan.']
      },
      B: {
        label: 'Hilahin na lang si Andi papunta sa kabilang kanto nang walang pasabi',
        action: 'Dahil nagmamadali at pagod na si Nanay, hinila na lang niya si Andi papunta sa kabilang kanto nang walang pasabi.',
        line: 'Halika na, Andi! Sarado diyan, bilisan na natin at baka magtaas pa ang presyo sa palengke!',
        after: ['Lalong nagulat at nataranta si Andi dahil hindi niya inaasahan ang pagliko. Mas malakas siyang umiyak, humiga o umupo sa bangketa, at lalong nahirapang kumilos.']
      },
      why: 'Para sa mga batang may autism, ang biglaang pagbabago sa nakasanayang routine o daan ay maaaring magdulot ng matinding pagkabalisa (extreme distress at small changes). Kapag binibigyan ni Nanay si Andi ng paunang babala at malinaw na hakbang (tulad ng first-then na paliwanag), nababawasan ang pagkabigla at mas nararamdaman ng bata na ligtas at may kontrol siya sa nangyayari.',
      cite: ['dsmB2', 'nelson'],
      takeaway: 'Kapag magbabago ang nakasanayan, magbigay muna ng babala at ipaliwanag nang simple ang susunod na mangyayari. Malaking tulong ito para maging panatag ang bata.',
      bridge: 'Lumiko sina Nanay at Andi sa kabilang kanto.' // draft
    },

    palengke: {
      n: 8, title: 'Siksikang pasukan ng palengke', status: 'final', first: 'A',
      happens: [
        'Nakarating na sina Andi at Nanay sa pasukan ng palengke, ngunit napakaraming tao dahil rush hour na ng pamimili. Nagsisiksikan ang mga mamimili sa makipot na daan sa ilalim ng matitingkad at nakakasilaw na ilaw at tolda.',
        'Halo-halo ang amoy ng karne, isda, prutas, at pawis ng mga tao sa paligid.'
      ],
      struggle: 'Biglang napapikit si Andi, itinakip ang mga kamay sa kaniyang tainga, at sumiksik sa likod ni Nanay.',
      senses: {
        sees: 'Siksikang mga tao,| nakakasilaw na sikat ng araw na tumatama sa puting tolda,| at iba’t ibang kulay ng mga paninda na nakalilitong tingnan nang sabay-sabay.',
        hears: '“Sariwa, bili na!”,| “Tabi po, dadaan!”,| kalabog ng mga banyera,| at sabay-sabay na tawaran ng mga mamimili.',
        smells: 'Matapang at halo-halong amoy ng malansang isda,| karne,| basang semento,| hinog na mangga,| at pawis.',
        feels: 'Mainit,| malagkit,| at parang nasisikipan.| Nabibigatan siya sa dami ng taong dumaraang halos dumidikit na sa kaniya.'
      },
      dialogue: [
        { who: 'Tindera sa bungad', line: 'Ate, bili na po kayo ng gulay! Masarap at mura!' },
        { who: 'Andi', line: 'Nay... mainit po... masikip!', note: 'Habang nakapikit at nakahawak nang mahigpit kay Nanay' }
      ],
      q: 'Sobrang dami ng nangyayari sa pasukan ng palengke. Ano ang gagawin ni Nanay?',
      A: {
        label: 'Harangan si Andi para hindi masagi, at dalhin siya sa gilid na maluwag at may lilim',
        action: 'Hinarangan ni Nanay si Andi gamit ang kaniyang katawan upang hindi ito masagi ng mga tao, at dinala niya ito sa gilid, sa mas maluwag at may lilim na bahagi ng entrada.',
        line: 'Dito muna tayo sa gilid, anak, maluwag dito. Huminga ka lang nang malalim, dito lang si Nanay.',
        after: ['Nabawasan ang nakakasilaw na liwanag at hindi na siya nasasagi ng mga dumaraan. Dahan-dahang ibinaba ni Andi ang kaniyang mga kamay mula sa tainga at naging mas handang pumasok kapag kalmado na siya.']
      },
      B: {
        label: 'Hilahin si Andi diretso sa gitna ng siksikan para mabilis na makabili',
        action: 'Dahil gusto ni Nanay na makabili agad at makauwi na, hinila niya si Andi diretso sa gitna ng siksikan.',
        line: 'Dali, Andi, makisiksik na lang tayo para mabilis tayong makalabas dito!',
        after: ['Lalong nao-overwhelm si Andi sa biglaang pagdikit ng mga tao, malalakas na sigaw, at matatapang na amoy. Nagsisimula siyang mag-panic, sumigaw, o magpilit na tumakbo palayo para makatakas sa siksikan.']
      },
      why: 'Maraming batang may autism ang sensitibo sa sabay-sabay na sensory input tulad ng siksikan, nakakasilaw na ilaw, at matatapang na amoy, na madaling humantong sa sensory overload. Sa pagpuwesto sa gilid at pagprotekta kay Andi mula sa dagsa ng tao, binabawasan ni Nanay ang sobrang estimulasyon nang hindi pinipilit ang bata. Nagbibigay ito ng pakiramdam ng kaligtasan at nagpapatibay sa tiwala ni Andi sa kaniyang nanay.',
      cite: ['dsmB4', 'nelson'],
      takeaway: 'Hindi kailangang makipagsiksikan kung nahihirapan na ang bata. Ang pagtigil muna sa gilid o sa mas tahimik na sulok ay malaking ginhawa para sa kaniya.'
    },

    isda: {
      n: 9, title: 'Sa isdaan', status: 'final', first: 'B',
      happens: [
        'Habang namimili si Nanay ng isda sa isdaan, lumapit ang anak ng tindera kay Andi at nagyayang maglaro.'
      ],
      struggle: 'Sa halip na sumali, nagtuloy-tuloy lang si Andi sa pagkukuwento tungkol sa paborito niyang jeepney. Nagtaka ang bata dahil hindi siya sinasagot ni Andi tungkol sa laro, pero hindi naman ito nang-aasar.',
      senses: {
        sees: 'Makikinang na isda sa yelo,| malaking timbangan,| at ang batang nakatingin sa kaniya.',
        hears: '“Bili na kayo, sariwa!”,| “TSK-TSK” ng kutsilyong nagkakaliskis ng isda,| at “Laro tayo!” ng bata.',
        smells: 'Malansang amoy ng isda| at malamig na amoy ng yelo.',
        feels: 'Basa at malamig na sahig sa paanan.| Masaya siya habang nagkukuwento tungkol sa jeepney,| pero bahagyang nalilito dahil may biglang lumapit at kumausap sa kaniya.'
      },
      dialogue: [
        { who: 'Anak ng tindera', line: 'Hi! Laro tayo ng habulan!' },
        { who: 'Andi', line: 'Alam mo ba, may jeepney na kulay pula sa kanto? Malakas ang busina noon. PEEEP!' },
        { who: 'Anak ng tindera', line: 'Ha? Ayaw mo maghabulan?', note: 'Nagtaka' },
        { who: 'Andi', line: 'Tapos may walong pasahero sa loob, tapos nag-aabot sila ng bayad...' }
      ],
      q: 'Napansin ni Nanay na nagtataka na ang kalaro ni Andi. Ano ang gagawin ni Nanay?',
      A: {
        label: 'Ngumiti, at imungkahi sa dalawang bata na maglaro ng jeep-jeep',
        action: 'Ngumiti si Nanay at mahinahong kinausap ang bata.',
        line: 'Mahilig kasi si Andi sa jeepney! Gusto n’yo, maglaro na lang kayo ng jeep-jeep? Ikaw ang pasahero, siya ang driver.',
        after: ['Ngumiti ang anak ng tindera at sumakay sa laro (“Para po!”). Masayang nag-abot ng kunwaring sukli si Andi, at nagkaroon sila ng maikli pero masayang laro.']
      },
      B: {
        label: 'Patigilin si Andi sa pagkukuwento tungkol sa jeep, at hilahin siya palayo',
        action: 'Nahiya at pagod na si Nanay kaya hinila niya si Andi palayo.',
        line: 'Andi, tumigil ka na sa jeep mo! Makipaglaro ka nang maayos, nakakahiya sa bata.',
        after: ['Biglang natahimik si Andi, yumuko, at napahigpit ang hawak sa damit ni Nanay. Naramdaman niyang mali ang hilig niya at lalo siyang nailang makipag-usap sa ibang bata.']
      },
      why: 'Sa Autism Spectrum Disorder, karaniwan ang hirap sa pakikipag-usap at pakikipaglaro sa ibang bata (social reciprocity), pati na rin ang matinding pokus sa isang partikular na interes tulad ng jeepney. Kapag ginamit ni Nanay ang interes ni Andi bilang tulay sa paglalaro, mas madaling nakakakonekta si Andi nang hindi siya napipilitan o napapahiya. Nakatutulong din ito para maintindihan ng ibang bata kung paano makipaglaro kay Andi nang may pag-unawa.',
      cite: ['dsmA'],
      takeaway: 'Gamitin ang paboritong interes ng anak mo bilang tulay para makipaglaro. Mas madali siyang makakakonekta kapag doon nagsisimula.'
    },

    shed: {
      n: 10, title: 'Sa waiting shed', status: 'final', first: 'B',
      bridge: 'Tapos nang mamili sina Nanay at Andi. Pauwi na sila, dala ang saging ni Andi.', // draft
      happens: [
        'Habang naghihintay sila ni Nanay sa waiting shed, napansin ni Andi ang mga jeepney na dumadaan. Masaya niyang binibilang ang bawat jeepney na nakikita niya.'
      ],
      senses: {
        sees: 'Mga jeepney na iba-iba ang kulay at laki.',
        hears: '“BRRMMM! PEEEEEP!” ng mga sasakyan.',
        /* No smell in this scene since Dec 23. The group's line was: 'Usok mula sa mga dumaraang jeepney.' */
        feels: 'Hangin sa mukha| at pagod sa katawan.| Masaya siya habang nagbibilang at inuugoy ang katawan.'
      },
      dialogue: [
        { who: 'Andi', line: 'Isa! Dalawa! Tatlo! Apat! Jeepney!' },
        { who: 'Nanay', line: 'Ang dami mong nakikitang jeepney, anak!' },
        { who: '', line: 'Habang masayang nagbibilang, paulit-ulit na ikinukumpas ni Andi ang kanyang mga kamay at bahagyang inuugoy ang katawan.' }
      ],
      q: 'Napansin ito ni Nanay. Paano niya tutugunan ang ginagawa ni Andi?',
      A: {
        label: 'Hayaan si Andi na maging komportable, at manatili sa tabi niya',
        action: 'Sinusuportahan ni Nanay si Andi at hinahayaan siyang maging komportable. Sa halip na pigilan siya, nanatili si Nanay sa tabi niya.',
        line: 'Okay lang ’yan, anak. Ayos lang, gawin mo lang kung saan ka komportable. Nandito lang si Nanay sa tabi mo.',
        after: ['Patuloy na ikinukumpas ni Andi ang kanyang mga kamay at bahagyang inuugoy ang katawan. Nanatili siyang masaya at komportable habang naghihintay sa tabi ni Nanay.']
      },
      B: {
        label: 'Pigilan ang paulit-ulit na paggalaw ni Andi',
        action: 'Pinipigilan ni Nanay ang paulit-ulit na paggalaw ni Andi.',
        line: 'Andi, tama na ’yan. Huwag mong ikaway ang mga kamay mo. Ang dami nang nakatingin sa iyo.',
        after: [
          'Huminto si Andi sa pagkumpas ng kanyang mga kamay at pag-ugoy ng katawan. Nawala ang ngiti niya at napayuko na lamang siya. Hindi na rin siya nagpatuloy sa pagbibilang ng mga jeepney.',
          'Sa halip na matulungan siyang maging komportable, lalo lamang siyang nailang dahil pinigilan ang paraan niya ng pagpapahayag at pag-regulate ng sarili.'
        ]
      },
      why: 'Ang paulit-ulit na paggalaw tulad ng pagkumpas ng kamay at pag-ugoy ng katawan ay tinatawag na stimming (self-stimulatory behavior). Karaniwan itong nakikita sa autistic children at maaaring paraan nila upang makatulong magpakalma, mag-regulate ng emosyon, o magpahayag ng saya. Kung hindi naman nakasasakit sa bata o sa iba ang ginagawa niya, hindi kailangang pigilan ito. Sa halip, maaaring samahan ni Nanay si Andi sa interes niya at gawing pagkakataon ito para makipag-bonding.',
      cite: ['nasStim'],
      takeaway: 'Hindi kailangang pigilan ang lahat ng kilos ng bata. Minsan, ang pinakamagandang suporta ay ang hayaan siyang maging komportable sa sarili niyang paraan.'
    }
  },

  /* ---------- Scene 5 ---------- */
  meltdown: {
    n: 5, title: 'Meltdown', status: 'final',
    looks: [
      'Sunod-sunod na ang mga naranasan ni Andi mula nang lumabas sila ng bahay. Ang malalakas na busina, ingay ng mga tao, at biglaang paghawak ay unti-unting nagpatong-patong hanggang sa hindi na niya kayanin.',
      'Biglang huminto si Andi sa paglalakad. Tinakpan niya ang kanyang mga tainga, napaupo sa bangketa, at nagsimulang umiyak nang malakas.',
      'Paulit-ulit niyang inuugoy ang kanyang katawan at nahihirapan na siyang sagutin ang mga tanong ni Nanay.'
    ],
    bystander: { who: 'Isang dumaraan', whoTita: 'Tita Baby', line: 'Ay naku, nagta-tantrum ang bata!' }, // draft
    vs: {
      title: 'Hindi ito tantrum. Meltdown ito.', // draft
      tantrum: [
        'Maaaring mangyari kapag may gusto ang bata na hindi niya makuha o kapag nakakaramdam siya ng pagkadismaya.',
        'Maaaring humupa kapag natugunan ang dahilan ng kanyang pagkadismaya o natulungan siyang harapin ito.',
        'Kailangan ng mahinahong paggabay, pag-unawa, at malinaw na limitasyon.'
      ],
      meltdown: [
        'Nangyayari kapag sobra-sobra na ang nararamdaman o nararanasan ng bata at hindi na niya ito makayanan.',
        'Maaaring magpatuloy kahit naalis na ang sanhi ng kanyang pagkabalisa dahil kailangan pa niyang makabawi.',
        'Kailangan ng ligtas at tahimik na lugar, kaunting salita, at sapat na oras upang kumalma.'
      ],
      btn: 'Tulungan si Andi'
    },
    steps: [
      {
        name: 'Humanap ng ligtas at tahimik na lugar', q: 'Una: ano ang gagawin ni Nanay?', first: 'A',
        right: {
          label: 'Samahan si Andi sa ligtas at mas tahimik na lugar, bigyan ng espasyo, at alukin ng headphones',
          action: 'Sinamahan ni Nanay si Andi sa isang ligtas at mas tahimik na lugar, malayo sa mga sasakyan at maraming tao. Binigyan niya ito ng sapat na espasyo at nag-alok ng headphones.'
        },
        wrong: {
          label: 'Ipagpatuloy ang paglalakad upang makaalis agad sa lugar',
          action: 'Sinubukan ni Nanay na ipagpatuloy ang kanilang paglalakad upang makaalis agad sa lugar kahit hirap pa si Andi.'
        },
        why: 'Kapag sobra na ang ingay at iba pang nararamdaman ng bata sa kanyang paligid, maaari siyang mahirapang kumalma. Ang pagpunta sa isang ligtas at tahimik na lugar ay nakatutulong upang mabawasan ang mga bagay na nakadaragdag sa kanyang pagkabalisa.'
      },
      {
        name: 'Gumamit ng kaunti at mahinahong salita', q: 'Ano ang sasabihin ni Nanay?', first: 'B',
        right: {
          label: '“Nandito lang ako, anak. Ligtas ka. Pahinga muna tayo.”',
          action: 'Nanatili si Nanay sa tabi ni Andi at nagsalita nang mahina at mahinahon. Hindi niya pinilit si Andi na sumagot o ipaliwanag agad ang kaniyang nararamdaman.',
          line: 'Nandito lang ako, anak. Ligtas ka. Pahinga muna tayo.'
        },
        wrong: {
          label: '“Anak, anong nangyari? May masakit ba? Gutom ka ba? Gusto mo bang umuwi?”',
          action: 'Dahil nag-aalala, sunod-sunod na tinanong ni Nanay si Andi upang malaman kung ano ang problema.',
          line: 'Anak, anong nangyari? May masakit ba? Gutom ka ba? Gusto mo bang umuwi? Sabihin mo kay Nanay para matulungan kita.'
        },
        why: 'Ang paggamit ng maiikli at mahinahong pangungusap ay nakatutulong upang maramdaman niyang ligtas siya nang hindi nadaragdagan ang kaniyang stress.'
      },
      {
        name: 'Mag-alok ng pamilyar na bagay at maghintay', q: 'Ano pa ang puwedeng gawin ni Nanay?', first: 'B',
        right: {
          label: 'Ilagay sa tabi ni Andi ang paborito niyang laruang jeepney, at tahimik na maghintay',
          action: 'Inilabas ni Nanay mula sa kaniyang bag ang paboritong laruang jeepney ni Andi at inilagay ito sa tabi niya. Hinayaan niyang kunin ito ni Andi kapag handa na siya. Tahimik na nanatili si Nanay sa kanyang tabi.',
          line: 'Anak, nandito ang jeep mo. Hindi tayo nagmamadali.'
        },
        wrong: {
          label: 'Yakapin agad si Andi at patigilin ang kanyang pag-ugoy',
          action: 'Sa kagustuhang mapatahan agad si Andi, sinubukan siyang yakapin ni Nanay kahit umiiwas ito at pinatigil ang kanyang pag-ugoy.',
          line: 'Halika, yakap kita para kumalma ka na. Tahan na, anak. Huwag ka nang umuugoy.'
        },
        why: 'Ang isang pamilyar at paboritong bagay ay maaaring makatulong upang maging panatag ang bata. Para sa ilang batang may autism, ang biglaang pagyakap ay maaaring makadagdag sa kanilang pagkabalisa, habang ang ligtas na paulit-ulit na paggalaw ay maaaring makatulong sa pagpapakalma ng sarili.'
      }
    ],
    recovery: [
      { who: '', line: 'Unti-unting humina ang iyak ni Andi. Kinuha niya ang kanyang laruang jeepney at dahan-dahang pinaikot ang mga gulong nito. Habang nakaupo sa tabi ni Nanay, naging mas regular ang kanyang paghinga.' },
      { who: 'Andi', line: 'Nay… pahinga pa po.' },
      { who: 'Nanay', line: 'Sige, anak. Dito lang tayo. Sabihin mo sa akin kapag handa ka na.' },
      { who: '', line: 'Makalipas ang ilang sandali, kusang hinawakan ni Andi ang kamay ni Nanay.', hold: true },
      { who: 'Andi', line: 'Tara na po, Nay.' },
      { who: 'Nanay', line: 'Sige, anak. Dahan-dahan lang tayo.' }
    ],
    cite: ['nas', 'rcn', 'nhs'],
    takeaway: 'Kapag hindi na kaya ng bata, bawasan ang ingay, kaunti lang ang salita, at dagdagan ang pasensya.'
  },

  /* ---------- Ending ---------- */
  ending: { // draft
    title: 'Salamat sa paglalakad kasama si Andi.',
    melted: 'Nag-meltdown si Andi sa lakad na ito. Hindi ito kasalanan ng bata: sobra lang ang dumating nang sabay-sabay.',
    calm: 'Kinaya ni Andi ang lakad, dahil binawasan ni Nanay ang sobra bago ito umapaw.',
    mixed: 'Nakauwi si Andi nang walang meltdown, pero may mga sandaling mas mabigat kaysa kailangan.',
    graph: 'Ang stress ni Andi sa buong lakad', recap: 'Mga dapat tandaan at ang mga pinili mo', pick: 'Ang pinili mo', sources: 'Mga pinagmulan',
    again: 'Ulitin at subukan ang ibang pagpili', full: 'Mula sa simula',
    srcWeb: 'Mga pahina sa internet', srcBook: 'Mga aklat',
    /* one sentence, a small warning card at the very end, after the sources. The first part is the larger one. */
    note: ['Halimbawa lamang ang kuwentong ito', 'at hindi kumakatawan sa lahat ng batang may autism.']
  },

  /* short: shown under each explanation. full: shown at the end. */
  sources: {
    apa: { short: 'American Psychological Association (2024)', full: 'American Psychological Association. (2024, May 1). Diagnosing and managing autism spectrum disorder.', url: 'https://www.apa.org/topics/diagnosing-managing-autism.pdf' },
    nas: { short: 'National Autistic Society', full: 'National Autistic Society. Meltdowns – A guide for all audiences.', url: 'https://www.autism.org.uk/advice-and-guidance/behaviour/meltdowns/all-audiences' },
    rcn: { short: 'Raising Children Network', full: 'Raising Children Network. Autistic meltdowns: Why they happen and what to do.', url: 'https://raisingchildren.net.au/autism/behaviour/common-concerns/meltdowns-autistic-children-teenagers' },
    nhs: { short: 'NHS', full: 'National Health Service. Supporting an autistic child.', url: 'https://www.nhs.uk/conditions/autism/supporting-a-child/' },
    nasStim: { short: 'National Autistic Society', full: 'National Autistic Society. Repeated movements and behaviour (stimming).', url: 'https://www.autism.org.uk/advice-and-guidance/about-autism/repeated-movements-and-behaviour-stimming' },
    /* Scene 6 was submitted with DSM-5 (2013) and a note that it could be DSM-5-TR. Set to DSM-5-TR to match scenes 7 to 9. */
    dsmB4: { short: 'DSM-5-TR (2022), Criterion B4', dsm: 'B4 (hyper- or hyporeactivity to sensory input)' },
    dsmB2: { short: 'DSM-5-TR (2022), Criterion B2', dsm: 'B2 (insistence on sameness, inflexible adherence to routines)' },
    dsmA: { short: 'DSM-5-TR (2022), Criteria A1, A3, B3', dsm: 'A1, A3 at B3 (social-emotional reciprocity, relationships, fixated interests)' },
    nelson: { short: 'Nelson Textbook of Pediatrics', full: 'Nelson Textbook of Pediatrics, kabanata sa Autism Spectrum Disorder.' }
  },
  dsmFull: 'American Psychiatric Association. (2022). Diagnostic and Statistical Manual of Mental Disorders (5th ed., text rev.; DSM-5-TR). Autism Spectrum Disorder, Criteria '
};
