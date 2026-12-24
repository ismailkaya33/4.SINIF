import fen from './fen.mjs';
import sosyal from './sosyal.mjs';
import gorselSanatlar from './gorsel-sanatlar.mjs';

// Yeni çizilen görsellerde arka plan lekesi de 12 birim içeride kalır.
export const kenarBoslukluSahneler = new Set([
  'Turkce/noktalamaisaretleri',
  'Turkce/eszitanlam',
  'Turkce/karsilastirmacumleleri',
  'Turkce/metninbolumleri',
  'Turkce/pekistirme',
  'Matematik/bolmeproblemleri',
  'Matematik/mat-toplama-problemleri-sinav',
  'Matematik/yuvarlama2',
  ...Object.keys(fen),
  ...Object.keys(sosyal),
  'Insanhaklari/cocukveyetiskinfarklar',
  'Insanhaklari/hakozgurluksorumluluk',
  'Insanhaklari/hakozgurluksorumluluk2',
  'Insanhaklari/insanolmasorumlulugu',
  'Insanhaklari/farkliyasamlar',
  'Insanhaklari/haklarimizinpesinde',
  'Insanhaklari/saygiyolu',
  'Insanhaklari/birlikteyasam',
  'Insanhaklari/farkliliklarasaygi',
  'Insanhaklari/adaletesitlik',
  'Trafik/temelkavramlar',
  'Trafik/yayaolaraktrafikkurallarietkinligi',
  'Trafik/oyunaraclari',
  'Trafik/ulasimaraclari',
  'Trafik/gecisustunlugu',
  'Trafik/trafikmeslekleri',
  'Trafik/toplutasima',
  'Oyunlar/carpmakahramanlari',
  'Oyunlar/carpmaordekvurma',
  'Oyunlar/madenkasifi',
  'Oyunlar/toplamaoyun',
  'Muzik/notaatolyesi',
  'Muzik/ritimadimi',
  'GorselSanatlar/dokulubaykus',
  ...Object.keys(gorselSanatlar),
]);

export default {
  // Açık kitabın sol sayfasındaki duyguyu yakalayan büyüteç.
  'Turkce/anafikiranaduygu': `
    <path d="M63 31q22-7 43 5 20-12 44-6v49q-25-4-44 8-22-12-43-6z"/>
    <path fill="#b8cbf0" d="M68 35q20-6 36 5v38q-17-10-36-5z"/>
    <path fill="#fff" d="M109 40q17-11 36-6v39q-20-4-36 6z"/>
    <path d="M72 61 53 80" stroke="#3563c9" stroke-width="10" stroke-linecap="round"/>
    <circle cx="85" cy="49" r="22"/>
    <circle cx="85" cy="49" r="16" fill="#fff"/>
    <path fill="#eda6b3" d="M85 59q-17-10-9-16 5-3 9 2 4-5 9-2 8 6-9 16z"/>`,

  // Dil muhafızının kalkanı ve arkasında sakladığı kitap.
  'Turkce/dilkoruyucusu': `
    <rect x="60" y="25" width="61" height="57" rx="8" fill="#a9c3ee"/>
    <path d="M60 33q0-8 9-8h9v57h-9q-9 0-9-8z"/>
    <path d="M116 33q13 10 28 10v19q0 18-28 32-28-14-28-32V43q15 0 28-10z"/>
    <path fill="#fff" d="M116 45q9 6 18 7v10q0 12-18 22-18-10-18-22V52q10-2 18-7z"/>
    <path fill="#f3ca85" d="M107 55h18v11q0 6-9 12-9-6-9-12z"/>`,

  // Boş kâğıdı düzelten iri silgi ve mavi kalem.
  'Turkce/dogrusunuyaz': `
    <g transform="rotate(-10 92 55)">
      <rect x="62" y="19" width="62" height="72" rx="8" fill="#b8cbf0"/>
      <rect x="69" y="22" width="52" height="63" rx="6" fill="#fff"/>
    </g>
    <g transform="rotate(35 128 53)">
      <path d="M118 26a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v49l-10 12-10-12z"/>
      <path fill="#f2afba" d="M118 75h20l-10 12zm0-49a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v8h-20z"/>
    </g>
    <g transform="rotate(14 69 74)">
      <rect x="51" y="65" width="37" height="21" rx="5" fill="#f2afba"/>
      <path d="M56 65h11v21H56q-5 0-5-5V70q0-5 5-5z"/>
    </g>`,

  // Eş sesliliği çağrıştıran, aynı kalıptan iki farklı renkli balon.
  'Turkce/essesli': `
    <g transform="translate(19.19 10.45) scale(0.81)">
      <path d="M64 64q14 8 6 27m68-27q14 8 6 27" fill="none" stroke="#3563c9" stroke-width="5" stroke-linecap="round"/>
      <path d="M64 19c-18 0-27 13-27 25 0 12 9 19 22 24l-4 7h18l-4-7c13-5 22-12 22-24 0-12-9-25-27-25z"/>
      <path fill="#efb4c9" d="M138 19c-18 0-27 13-27 25 0 12 9 19 22 24l-4 7h18l-4-7c13-5 22-12 22-24 0-12-9-25-27-25z"/>
      <path fill="#fff" d="M46 40q2-10 11-13l3 6q-6 2-7 9zm74 0q2-10 11-13l3 6q-6 2-7 9z"/>
    </g>`,

  // Aynı biçimde iki fincan, iki ayrı renkle aynı sesi temsil ediyor.
  'Turkce/essesli2': `
    <g transform="translate(8.44 6.05) scale(0.89)">
      <path d="M50 79h50q-3 10-13 10H63q-10 0-13-10zm56 0h50q-3 10-13 10h-24q-10 0-13-10z" fill="#b7cbf0"/>
      <path d="M46 35h32q11 0 11 12h6a11 11 0 0 1 0 22h-9q-5 10-18 10-22 0-22-22zm43 19v8h6a4 4 0 0 0 0-8z" fill-rule="evenodd"/>
      <path d="M102 35h32q11 0 11 12h6a11 11 0 0 1 0 22h-9q-5 10-18 10-22 0-22-22zm43 19v8h6a4 4 0 0 0 0-8z" fill="#e9b27c" fill-rule="evenodd"/>
    </g>`,

  // Eş biçimlerin üzerinde zıt yönlere bakan iki ok.
  'Turkce/eszitanlam': `
    <rect x="43" y="30" width="53" height="50" rx="14" fill="#b8cbf0"/>
    <rect x="106" y="30" width="53" height="50" rx="14" fill="#b8cbf0"/>
    <path d="M47 48 70 19l23 29H79v38H61V48z"/>
    <path d="M110 62h14V24h18v38h14l-23 29z" fill="#b95672"/>`,

  // Gerçek elma, mecaz duyguyu anlatan kalp ve ölçü terimlerini çağrıştıran cetvel.
  'Turkce/gercekmecazterim': `
    <g transform="translate(15.74 8.8) scale(0.84)">
      <path d="M62 49q0-12 11-16m-9 8q-11 1-15-9 12-4 15 9" stroke="#3563c9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path fill="#ea9baa" d="M62 50c-17-11-25 3-21 17 4 14 11 20 21 15 10 5 17-1 21-15 4-14-4-28-21-17z"/>
      <path fill="#ea9baa" d="M101 67C65 45 89 25 101 43c12-18 36 2 0 24z"/>
      <g transform="rotate(19 141 56)">
        <rect x="129" y="19" width="24" height="74" rx="5" fill="#b8cbf0"/>
        <path d="M129 30h12v5h-12zm0 15h8v5h-8zm0 15h12v5h-12zm0 15h8v5h-8z"/>
      </g>
    </g>`,

  // Dedektif rozetinin yanında bir tüy ve terimlere gönderme yapan prizma.
  'Turkce/gercekmecazterim2': `
    <g transform="translate(14.9 8.8) scale(0.84)">
      <path fill="#b8cbf0" d="M43 69q-5-29 31-45 8 29-19 46z"/>
      <path d="M43 80q5-17 17-33" stroke="#3563c9" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M87 54h35v38l-17-8-18 8z"/>
      <circle cx="105" cy="48" r="25" fill="#f2c391"/>
      <circle cx="105" cy="48" r="13" fill="#fff"/>
      <path d="m141 41 23 13v25l-23 12-16-11V55z"/>
      <path d="m141 41 23 13-22 13-17-12z" fill="#b8cbf0"/>
    </g>`,

  // Tek tek parçaları yuvalarında birleşen iri hece blokları.
  'Turkce/harfhece': `
    <g transform="translate(17.17 9.35) scale(0.83)">
      <rect x="39" y="34" width="124" height="45" rx="18" fill="#b8cbf0"/>
      <rect x="45" y="41" width="33" height="31" rx="9"/>
      <rect x="84" y="41" width="33" height="31" rx="9" fill="#fff"/>
      <rect x="123" y="41" width="33" height="31" rx="9" fill="#edacb9"/>
    </g>`,

  // Öykü kitabının yanında ipucunu aydınlatan el feneri.
  'Turkce/hikayededektifi': `
    <g transform="translate(-11 0)">
      <path d="M70 29h43q9 0 9 9v45H70q-10 0-10-9V38q0-9 10-9z"/>
      <path d="M68 69h54v10H68q-6-5 0-10z" fill="#fff"/>
      <path d="M78 29h13v29l-7-5-6 5z" fill="#efbf82"/>
      <path d="m138 60-34-11 14 34 22-12z" fill="#efbf82"/>
      <g transform="rotate(46 143 66)">
        <path d="M133 56h20v20q0 6-6 6h-8q-6 0-6-6z"/>
        <rect x="127" y="49" width="32" height="16" rx="5" fill="#b8cbf0"/>
      </g>
    </g>`,

  // İkilemeler için yan yana yürümüş iki büyük bot.
  'Turkce/ikilemeler': `
    <g transform="translate(-3.44 0.55) scale(0.99)">
      <path d="M57 28h32v28q0 11 12 12h6q8 0 8 9v7H53V32q0-4 4-4z" fill="#a9c3ee"/>
      <path d="M53 77h62v6q0 4-4 4H57q-4 0-4-4z"/>
      <path d="M100 22h32v28q0 11 12 12h6q8 0 8 9v7H96V26q0-4 4-4z"/>
      <path d="M96 70h62v8q0 4-4 4h-54q-4 0-4-4z" fill="#edb089"/>
      <path d="M59 31h24v8H59zm43-6h24v8h-24z" fill="#fff"/>
    </g>`,

  // Mimarların plan kâğıdı ve onu biçimlendiren gönye.
  'Turkce/metinmimarlari': `
    <g transform="translate(9.48 6.6) scale(0.88)">
      <rect x="45" y="22" width="73" height="64" rx="8"/>
      <path d="M54 27h64v52H54q-8-3-8 4V34q0-7 8-7z" fill="#fff"/>
      <path d="m59 52 14-12 14 12v15H59z" fill="#b8cbf0"/>
      <path d="M93 88h67q5 0 2-5l-43-46q-4-4-6 1L89 82q-3 6 4 6zm18-12 9-16 16 16z" fill="#edb089" fill-rule="evenodd"/>
    </g>`,

  // Kâğıttaki başlık şeridi ve giriş, gelişme, sonuç blokları.
  'Turkce/metninbolumleri': `
    <path d="M65 16h56l20 20v51q0 7-7 7H65q-7 0-7-7V23q0-7 7-7z" fill="#fff" stroke="#3563c9" stroke-width="4"/>
    <path d="M121 16v20h20z" fill="#b8cbf0"/>
    <rect x="70" y="27" width="42" height="10" rx="3"/>
    <rect x="70" y="43" width="50" height="10" rx="3" fill="#b8cbf0"/>
    <rect x="70" y="57" width="60" height="15" rx="3" fill="#edafbd"/>
    <rect x="70" y="76" width="43" height="9" rx="3"/>`,

  // Birkaç sayfanın önünde konuyu belirleyen tek büyük ayraç.
  'Turkce/metninkonusu': `
    <rect x="65" y="22" width="55" height="68" rx="7" fill="#b8cbf0" transform="rotate(-14 92 56)"/>
    <rect x="83" y="21" width="57" height="70" rx="7" transform="rotate(12 111 56)"/>
    <rect x="86" y="25" width="50" height="61" rx="5" fill="#fff" transform="rotate(12 111 56)"/>
    <path d="M109 24h21v44l-11-8-10 8z" fill="#edafbd" transform="rotate(12 111 56)"/>`,

  // Yuvarlak, sivri ve uzun kuyruklu konuşma balonlarında nokta ve damlalar.
  'Turkce/noktalamaisaretleri': `
    <path d="M79 49c0 13-12 22-29 22l-17 8 4-13q-12-6-12-17c0-13 12-22 27-22s27 9 27 22z" fill="#b8cbf0"/>
    <path d="m103 15 9 12 16-3-4 14 12 11-13 7 1 15-15-5-12 12-5-16-15-3 9-13-8-12 16-2z"/>
    <path d="M143 42h23q13 0 13 13v14q0 13-13 13h-6l-11 13-3-13h-3q-13 0-13-13V55q0-13 13-13z" fill="#edafbd"/>
    <circle cx="52" cy="49" r="8"/>
    <path d="M106 34q10 12 10 18a10 10 0 0 1-20 0q0-6 10-18z" fill="#fff"/>
    <path d="M158 53c12 2 6 17-5 20l3-7a7 7 0 1 1 2-13z"/>`,

  // Aynı yıldızın giderek koyulaşan üç kopyası ve dedektifin büyüteci.
  'Turkce/pekistirme': `
    <path d="M58 19 68 38 90 41 74 57 78 79 58 69 38 79 42 57 26 41 48 38Z" fill="#b8cbf0" stroke-linejoin="round" stroke="#b8cbf0" stroke-width="3"/>
    <path d="M58 19 68 38 90 41 74 57 78 79 58 69 38 79 42 57 26 41 48 38Z" transform="translate(22 5)" fill="#809fe2" stroke-linejoin="round" stroke="#809fe2" stroke-width="3"/>
    <path d="M58 19 68 38 90 41 74 57 78 79 58 69 38 79 42 57 26 41 48 38Z" transform="translate(44 10)" stroke-linejoin="round" stroke="#3563c9" stroke-width="3"/>
    <path d="m152 64 17 17" stroke="#3563c9" stroke-width="9" stroke-linecap="round"/>
    <circle cx="142" cy="54" r="16"/>
    <circle cx="142" cy="54" r="9" fill="#fff"/>`,

  // Kuş yuvası ve iki iri yumurtayla atasözlerinin doğadan gelen anlatımı.
  'Turkce/sozavcıları': `
    <g transform="translate(11.11 6.05) scale(0.89)">
      <path d="M73 64q-10-5-8-18 4-17 15-17 12 0 17 19 4 11-7 16z" fill="#fff"/>
      <path d="M102 65q-10-6-5-21 6-18 18-17 12 3 14 22 0 12-11 17z" fill="#b8cbf0"/>
      <path d="M43 54q57 11 116 0-7 33-58 35-51-2-58-35z" fill="#ecbd8a"/>
      <path d="M49 69q52 13 104-1l-6 9q-44 11-91 1z"/>
    </g>`,

  // Atasözü ve deyim değerlendirmesi için kurdeleyle sarılmış iki tomar.
  'Turkce/tur-atasozu-deyim-sinav': `
    <g transform="rotate(-23 79 53)">
      <rect x="55" y="22" width="48" height="62" rx="9" fill="#b8cbf0"/>
      <path d="M56 24h46v9H56zm0 48h46v9H56z" fill="#fff"/>
    </g>
    <g transform="rotate(17 121 56)">
      <rect x="97" y="25" width="48" height="62" rx="9" fill="#ecbd8a"/>
      <path d="M97 49h48v13H97zm18 9h12v21l-6-4-6 4z"/>
    </g>`,

  // Sayfanın üstünde ayrılmış başlık bandı ve çıkarıma götüren mercek.
  'Turkce/cikarimbaslik': `
    <rect x="59" y="19" width="69" height="72" rx="8"/>
    <rect x="65" y="25" width="57" height="60" rx="5" fill="#fff"/>
    <rect x="70" y="30" width="47" height="13" rx="4" fill="#edafbd"/>
    <path d="m130 69 19 16" stroke="#3563c9" stroke-width="10" stroke-linecap="round"/>
    <circle cx="117" cy="59" r="21"/>
    <circle cx="117" cy="59" r="14" fill="#b8cbf0"/>
    <path d="M108 58q1-6 7-8" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>`,

  // Kantin tepsisindeki içecek ve yanında üç geniş sütunlu grafik.
  'Turkce/kantindedektifi': `
    <g transform="translate(18 9.35) scale(0.83)">
      <rect x="38" y="48" width="62" height="42" rx="9" fill="#b8cbf0"/>
      <path d="M52 54h33l-4 26H56z" fill="#edb089"/>
      <path d="M68 58V39l8-8" stroke="#3563c9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <rect x="97" y="21" width="65" height="68" rx="9" fill="#fff"/>
      <rect x="105" y="59" width="12" height="21" rx="3" fill="#edb089"/>
      <rect x="123" y="48" width="12" height="32" rx="3" fill="#b8cbf0"/>
      <rect x="141" y="32" width="12" height="48" rx="3"/>
    </g>`,

  // Özdeyişler müzesinde kaideye konmuş konuşma balonu.
  'Turkce/ozdeyisler': `
    <path d="M51 32 101 15l50 17v8H51z"/>
    <path d="M56 43h16v37H56zm74 0h16v37h-16z" fill="#b8cbf0"/>
    <path d="M81 49q0-7 7-7h27q7 0 7 7v12q0 7-7 7H99l-12 8v-8q-6-1-6-7z" fill="#edb089"/>
    <rect x="51" y="80" width="100" height="12" rx="4"/>`,

  // Güvenilir kaynağı simgeleyen kalın ciltli kaynak kitap ve mercek.
  'Turkce/bilgidedektifi': `
    <g transform="translate(3.63 2.75) scale(0.95)">
      <g transform="rotate(-12 87 56)">
        <rect x="53" y="22" width="67" height="67" rx="9"/>
        <path d="M62 73h58v10H62q-6-5 0-10z" fill="#fff"/>
        <path d="M69 22h15v38l-7-6-8 6z" fill="#f4c582"/>
      </g>
      <path d="m130 68 22 13" stroke="#3563c9" stroke-width="11" stroke-linecap="round"/>
      <circle cx="118" cy="56" r="23"/>
      <circle cx="118" cy="56" r="16" fill="#b8cbf0"/>
      <path d="M109 54q1-5 7-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>`,

  // Gerçek bir evin yanında, bulutun üzerinde duran hayal şatosu.
  'Turkce/gercekmihayalmi': `
    <g transform="translate(8.18 4.95) scale(0.91)">
      <path d="M45 61 69 39l24 22v26H45z"/>
      <path d="M62 87V69q0-7 7-7t7 7v18z" fill="#fff"/>
      <path d="M106 67V39h11v-9l11-11 11 11v9h12v28z" fill="#a9c3ee"/>
      <path d="M122 59V44q0-6 6-6t6 6v15z" fill="#fff"/>
      <path d="M101 79a9 9 0 0 1-3-17 13 13 0 0 1 21-7 15 15 0 0 1 26 5 10 10 0 1 1 8 19z" fill="#edafbd"/>
    </g>`,

  // Cümle kasabasının iki evi ve evleri buluşturan konuşma balonu.
  'Turkce/cumlekasabasi': `
    <g transform="translate(13.88 8.25) scale(0.85)">
      <path d="M42 60 66 37l24 23v28H42z"/>
      <path d="M117 55 140 34l23 21v33h-46z" fill="#b8cbf0"/>
      <path d="M59 88V69q0-7 7-7t7 7v19zm74 0V66q0-7 7-7t7 7v22z" fill="#fff"/>
      <path d="M79 29q0-9 9-9h28q9 0 9 9v12q0 9-9 9h-12l-15 12 2-12h-3q-9 0-9-9z" fill="#edafbd"/>
    </g>`,

  // Biri büyük, biri küçük iki çam ve yanlarında ufak bir terazi.
  'Turkce/karsilastirmacumleleri': `
    <g fill="#edb089">
      <rect x="54" y="69" width="12" height="20" rx="3"/>
      <rect x="106" y="75" width="8" height="14" rx="2"/>
    </g>
    <path d="M60 16 80 44h-9l17 22H78l12 11H30l12-11H32l17-22h-9z" stroke="#3563c9" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 42l13 17h-6l10 14h-6l8 8H91l8-8h-6l10-14h-6z" fill="#b8cbf0" stroke="#b8cbf0" stroke-width="3" stroke-linejoin="round"/>
    <g fill="none" stroke="#3563c9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M156 52v33m-9 0h18m-30-20 42-7m-38 7-5 11m5-11 6 11m28-17-5 11m5-11 6 11"/>
    </g>
    <path d="M130 75h19q-2 8-9 8t-10-8zm34-6h19q-2 8-9 8t-10-8z"/>`,

  // Şemsiyenin biçimini çağrıştıran iri bir mantar, benzetme örneği.
  'Turkce/benzetmeorneklendirme': `
    <g transform="translate(23 12.1) scale(0.78)">
      <path d="M64 46v30q0 12 10 12 8 0 9-7" stroke="#3563c9" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M34 53q4-25 30-27 25 2 30 27z"/>
      <path d="M128 56h15l4 26q-10 9-22 0z" fill="#b8cbf0"/>
      <path d="M105 57q2-26 30-28 27 2 31 28-30 13-61 0z" fill="#edb089"/>
      <circle cx="125" cy="45" r="5" fill="#fff"/><circle cx="147" cy="46" r="6" fill="#fff"/>
    </g>`,

  // Haber masasındaki mikrofon ve fotoğraf alanlı gazete.
  'Turkce/besnbirk': `
    <g transform="translate(6.6 3.85) scale(0.93)">
      <g transform="rotate(11 119 54)">
        <rect x="86" y="22" width="67" height="66" rx="7" fill="#b8cbf0"/>
        <rect x="92" y="26" width="55" height="56" rx="4" fill="#fff"/>
        <rect x="98" y="33" width="43" height="27" rx="4" fill="#b8cbf0"/>
        <path d="m99 60 14-15 7 8 7-5 13 12z"/>
      </g>
      <g transform="rotate(-23 69 63)">
        <rect x="63" y="49" width="13" height="44" rx="6"/>
        <rect x="54" y="30" width="31" height="33" rx="13" fill="#edafbd"/>
      </g>
    </g>`,

  // Şiir defterinin açık sayfasında büyük, pembe bir kalp ve kurdele.
  'Turkce/siiranaduygu': `
    <path d="M46 33q28-9 55 6 27-15 55-6v49q-30-7-55 6-25-13-55-6z"/>
    <path d="M51 35q24-7 47 6v40q-22-10-47-6z" fill="#b8cbf0"/>
    <path d="M104 41q23-13 47-6v40q-25-4-47 6z" fill="#fff"/>
    <path d="M126 68C104 54 117 43 126 51c9-8 22 3 0 17zM66 72h13v20l-6-5-7 5z" fill="#edafbd"/>`,

  // İki kıyıyı birbirine bağlayan geniş kemerli köprü.
  'Turkce/baglaclar': `
    <g transform="translate(28.28 15.4) scale(0.72)">
      <path d="M29 78q21-14 52-8v15H29zm92-8q31-6 52 8v7h-52z" fill="#b8cbf0"/>
      <path d="M48 64q53-55 106 0l-9 13q-44-48-88 0z"/>
      <path d="M48 64q53-55 106 0l-4 6q-49-52-98 0z" fill="#edb089"/>
      <path d="M63 65h8v20h-8zm68 0h8v20h-8z"/>
      <path d="M78 84q11-5 23 0 12 5 23 0" stroke="#3563c9" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>`,

  // Tepside boşalan yuvayı ve çıkarılan taşı inceleyen büyüteç.
  'Matematik/cikarmaislemi': `
    <g transform="translate(21 11) scale(0.8)">
      <rect x="35" y="41" width="105" height="40" rx="12" fill="#a8d7c5"/>
      <circle cx="54" cy="61" r="11"/><circle cx="81" cy="61" r="11"/>
      <circle cx="108" cy="61" r="11" fill="#fff"/>
      <circle cx="107" cy="29" r="11" fill="#f1c588"/>
      <path d="m143 69 17 16" stroke="#14846a" stroke-width="10" stroke-linecap="round"/>
      <circle cx="132" cy="56" r="20"/>
      <circle cx="132" cy="56" r="13" fill="#fff"/>
    </g>`,

  // Sayı avcılarının dürbünü ve bulduğu üç sayma taşı.
  'Matematik/dogalsayilardegerlendirme': `
    <path d="M57 56 66 28q2-7 9-7h11q8 0 10 9l5 19 5-19q2-9 10-9h11q7 0 9 7l9 28z"/>
    <rect x="85" y="45" width="32" height="17" rx="6"/>
    <circle cx="76" cy="56" r="21"/><circle cx="126" cy="56" r="21"/>
    <circle cx="76" cy="56" r="13" fill="#a8d7c5"/><circle cx="126" cy="56" r="13" fill="#a8d7c5"/>
    <path fill="#f1c588" d="M84 83h10v10H84zm14 0h10v10H98zm14 0h10v10h-10z"/>`,

  // Bir parçası dışarı alınmış büyük puzzle, verilmeyen sayıyı anlatıyor.
  'Matematik/kayipsayilar': `
    <g transform="translate(9.2 8.25) scale(0.85)">
      <rect x="47" y="29" width="78" height="58" rx="11" fill="#a8d7c5"/>
      <path d="M47 40q0-11 11-11h32v16h5a7 7 0 0 1 0 14h-5v28H58q-11 0-11-11z"/>
      <path d="M90 31h33v52H90V61h6a9 9 0 0 0 0-18h-6z" fill="#fff"/>
      <path d="M135 33h24q6 0 6 6v39q0 6-6 6h-24V62h4a9 9 0 0 0 0-18h-4z" fill="#f1c588" transform="rotate(12 150 58)"/>
    </g>`,

  // Daire, üçgen ve kareden oluşan dizinin iki tekrarı.
  'Matematik/oruntuler': `
    <rect x="50" y="22" width="102" height="66" rx="15" fill="#fff"/>
    <circle cx="68" cy="39" r="10"/><circle cx="68" cy="70" r="10"/>
    <path d="m101 27 11 21H90zm0 31 11 21H90z" fill="#f1c588"/>
    <rect x="124" y="28" width="20" height="20" rx="4" fill="#a8d7c5"/>
    <rect x="124" y="59" width="20" height="20" rx="4" fill="#a8d7c5"/>`,

  // Doğal sayıların basamaklarını gösteren yüzlük levha, onluk çubuk ve birlik küp.
  'Matematik/sayilar': `
    <g transform="translate(12.42 7.7) scale(0.86)">
      <rect x="43" y="24" width="65" height="65" rx="8"/>
      <path d="M49 30h15v15H49zm22 0h15v15H71zm22 0h9v15h-9zM49 52h15v14H49zm22 0h15v14H71zm22 0h9v14h-9zM49 73h15v10H49zm22 0h15v10H71zm22 0h9v10h-9z" fill="#a8d7c5"/>
      <rect x="117" y="24" width="18" height="65" rx="5"/>
      <path d="M117 43h18v5h-18zm0 21h18v5h-18z" fill="#a8d7c5"/>
      <rect x="144" y="70" width="19" height="19" rx="5" fill="#f1c588"/>
    </g>`,

  // En küçükten en büyüğe sıralanmış üç iç içe geçebilir kap.
  'Matematik/sayilarikarsilastirsirala': `
    <g transform="translate(21.83 12.1) scale(0.78)">
      <path d="M35 66h30l-5 22H40z" fill="#f1c588"/>
      <path d="M72 49h42l-6 39H79z" fill="#a8d7c5"/>
      <path d="M119 28h49l-7 60h-34z"/>
      <ellipse cx="50" cy="66" rx="15" ry="5" fill="#fff"/>
      <ellipse cx="93" cy="49" rx="21" ry="6" fill="#fff"/>
      <ellipse cx="143.5" cy="28" rx="24.5" ry="7" fill="#a8d7c5"/>
    </g>`,

  // Problem atölyesinde açılmış alet kutusu ve kalın anahtar.
  'Matematik/sayiproblemleri': `
    <g transform="translate(13.45 8.25) scale(0.85)">
      <path d="M63 49V35q0-7 7-7h29q7 0 7 7v14H94V39H75v10z"/>
      <rect x="42" y="44" width="87" height="42" rx="9"/>
      <path d="M42 53q0-9 9-9h69q9 0 9 9v10H42z" fill="#a8d7c5"/>
      <rect x="78" y="57" width="15" height="12" rx="4" fill="#fff"/>
      <path d="M149 28q-14 0-15 14 0 5 3 9l-16 24q-4 6 2 10t10-2l16-26q6 0 10-4 9-10 2-19l-8 11-8-5z" fill="#f1c588"/>
    </g>`,

  // İki renk elmanın aynı sepette toplanması.
  'Matematik/toplama': `
    <g transform="translate(9.09 4.95) scale(0.91)">
      <path d="M72 52V43q0-25 29-25t29 25v9h-8v-9q0-17-21-17T80 43v9z"/>
      <path d="M78 53q-16-10-22 5-4 12 8 22h28q11-10 8-22-5-15-22-5z" fill="#edaa92"/>
      <path d="M122 50q-16-10-22 5-4 12 8 22h28q11-10 8-22-5-15-22-5z" fill="#a8d7c5"/>
      <path d="M48 64h106l-9 20q-3 7-10 7H67q-7 0-10-7z"/>
      <rect x="44" y="60" width="114" height="9" rx="4" fill="#a8d7c5"/>
    </g>`,

  // Uzay gemisi tamirinde roket ve iri bir açık ağızlı anahtar.
  'Matematik/toplama2': `
    <g transform="translate(-5.56 2.2) scale(0.96)">
      <g transform="rotate(24 93 55)">
        <path d="M80 57 66 73v12l18-10zm28 0 14 16v12l-18-10z" fill="#a8d7c5"/>
        <path d="M94 18q18 14 18 42l-6 17H82l-6-17q0-28 18-42z"/>
        <circle cx="94" cy="48" r="8" fill="#fff"/>
        <path d="M90 81h8l-4 13z" fill="#f1c588"/>
      </g>
      <path d="M150 40q-13 1-15 13-1 6 2 10l-15 17q-4 5 1 9t10-1l16-18q17-1 16-17l-9 8-8-6 6-14z" fill="#f1c588"/>
    </g>`,

  // Alışveriş problemleri için boş bir torba ve sayılabilir bozuk paralar.
  'Matematik/toplamacikarmaproblem1': `
    <g transform="translate(-2.88 1.1) scale(0.98)">
      <path d="M68 44V35q0-14 17-14t17 14v9h-7v-9q0-7-10-7t-10 7v9z"/>
      <path d="M58 40h55l5 45q0 5-6 5H59q-6 0-6-5z" fill="#a8d7c5"/>
      <path d="M56 68q20 9 60 1l2 16q0 5-6 5H59q-6 0-6-5z"/>
      <circle cx="133" cy="53" r="15" fill="#f1c588"/>
      <circle cx="144" cy="74" r="15" fill="#f1c588"/>
      <path d="M128 51a6 6 0 0 1 5-5m6 26a6 6 0 0 1 5-5" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
    </g>`,

  // Duraklar arasında değişen yolcu sayısı için otobüs ve durak.
  'Matematik/toplamacikarmaproblem2': `
    <g transform="translate(17.97 10.45) scale(0.81)">
      <rect x="39" y="38" width="98" height="42" rx="11"/>
      <path d="M49 45h17v16H49zm23 0h17v16H72zm23 0h18l14 13v3H95z" fill="#fff"/>
      <circle cx="65" cy="80" r="10"/><circle cx="112" cy="80" r="10"/>
      <circle cx="65" cy="80" r="4" fill="#a8d7c5"/><circle cx="112" cy="80" r="4" fill="#a8d7c5"/>
      <rect x="150" y="34" width="6" height="53" rx="3"/>
      <rect x="140" y="24" width="26" height="24" rx="6" fill="#f1c588"/>
    </g>`,

  // Yuvarlanan topun iki basamak arasındaki rampası.
  'Matematik/yuvarlama': `
    <g transform="translate(20.2 11) scale(0.8)">
      <path d="M36 32h31l73 44h26v12H36z" fill="#a8d7c5"/>
      <path d="M36 32h31l73 44h26v9h-29L64 41H36z"/>
      <circle cx="94" cy="40" r="17" fill="#f1c588"/>
      <path d="M86 38q1-7 8-7" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>`,

  // Kavisli tepeden aşağı inen top ve etekteki iki durak çizgisi.
  'Matematik/yuvarlama2': `
    <path d="M31 74c21-3 24-40 50-41 27-1 34 38 83 41v7H31z" fill="#a8d7c5"/>
    <path d="M31 74c21-3 24-40 50-41 27-1 34 38 83 41" stroke="#14846a" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="120" cy="46" r="16" fill="#f1c588"/>
    <path d="M115 40q-4 2-4 6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M138 43q11 4 15 15m-10-3 11 6 5-11M46 92h31m36 0h32" stroke="#14846a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,

  // Bir boncuğu ayrılmış, tek telli zihinden çıkarma abaküsü.
  'Matematik/zihindencikarma': `
    <g transform="translate(14.14 7.7) scale(0.86)">
      <rect x="41" y="33" width="120" height="47" rx="9" fill="#a8d7c5"/>
      <rect x="49" y="41" width="104" height="31" rx="6" fill="#fff"/>
      <rect x="49" y="53" width="104" height="6" rx="3"/>
      <rect x="58" y="45" width="15" height="23" rx="7"/>
      <rect x="77" y="45" width="15" height="23" rx="7"/>
      <rect x="126" y="45" width="15" height="23" rx="7" fill="#f1c588"/>
    </g>`,

  // İki renk boncuğu ortada birleştiren, iki telli toplama abaküsü.
  'Matematik/zihindentoplama': `
    <g transform="rotate(-9 101 55)">
      <rect x="48" y="26" width="106" height="58" rx="9"/>
      <rect x="55" y="34" width="92" height="42" rx="5" fill="#fff"/>
      <path d="M55 44h92v5H55zm0 17h92v5H55z" fill="#a8d7c5"/>
      <path d="M66 39h13v14H66zm16 0h13v14H82zM83 57h13v14H83zm16 0h13v14H99z"/>
      <path d="M105 39h13v14h-13zm16 0h13v14h-13zm-5 18h13v14h-13z" fill="#f1c588"/>
    </g>`,

  // Bir bölümü boş kalan kavanozlar ve dışarıda bekleyen kapak.
  'Matematik/cikarmadatahmin': `
    <g transform="translate(5.94 1.1) scale(0.98)">
      <rect x="46" y="36" width="42" height="51" rx="9" fill="#a8d7c5"/>
      <rect x="101" y="36" width="42" height="51" rx="9" fill="#a8d7c5"/>
      <path d="M50 53h34v25q0 5-5 5H55q-5 0-5-5zm55 14h34v11q0 5-5 5h-24q-5 0-5-5z" fill="#f1c588"/>
      <path d="M50 44h34v9H50zm55 0h34v23h-34z" fill="#fff"/>
      <rect x="44" y="28" width="46" height="11" rx="4"/>
      <rect x="106" y="23" width="44" height="10" rx="4" transform="rotate(15 128 28)"/>
    </g>`,

  // Kalemin yanında üç satırı işaretlenmiş değerlendirme panosu.
  'Matematik/mat-toplama-problemleri-sinav': `
    <rect x="47" y="22" width="79" height="71" rx="9"/>
    <rect x="53" y="28" width="67" height="59" rx="5" fill="#fff"/>
    <rect x="68" y="15" width="37" height="15" rx="6" fill="#a8d7c5"/>
    <path d="m60 42 5 5 9-10m-14 22 5 5 9-10m-14 22 5 5 9-10" stroke="#14846a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M84 42h26M84 59h26M84 76h26" stroke="#a8d7c5" stroke-width="6" stroke-linecap="round"/>
    <g transform="rotate(23 148 55)">
      <path d="M139 30h18v42l-9 15-9-15z" fill="#f1c588"/>
      <path d="M139 28q0-5 5-5h8q5 0 5 5v7h-18zm5 52h8l-4 7z"/>
      <path d="M139 70h18l-9 10z" fill="#fff"/>
    </g>`,

  // Fabrikada aynı kutuların taşıma bandında sırayla ilerlemesi.
  'Matematik/carpmaustalari': `
    <g transform="translate(24.24 13.2) scale(0.76)">
      <rect x="33" y="70" width="136" height="17" rx="8"/>
      <circle cx="47" cy="78" r="4" fill="#a8d7c5"/><circle cx="101" cy="78" r="4" fill="#a8d7c5"/><circle cx="155" cy="78" r="4" fill="#a8d7c5"/>
      <rect x="49" y="33" width="30" height="37" rx="4" fill="#a8d7c5"/>
      <rect x="86" y="33" width="30" height="37" rx="4" fill="#a8d7c5"/>
      <rect x="123" y="33" width="30" height="37" rx="4" fill="#a8d7c5"/>
      <path d="M60 33h8v12h-8zm37 0h8v12h-8zm37 0h8v12h-8z" fill="#f1c588"/>
    </g>`,

  // Alt alta çarpmayı anlatan, üst üste gelen iki karo sırası ve kalem.
  'Matematik/carpmaatolyesi': `
    <g transform="translate(9.92 6.6) scale(0.88)">
      <rect x="45" y="23" width="85" height="65" rx="8" fill="#fff"/>
      <path d="M52 32h19v19H52zm24 0h19v19H76zm24 0h19v19h-19z"/>
      <path d="M52 56h19v19H52zm24 0h19v19H76zm24 0h19v19h-19z" fill="#a8d7c5"/>
      <g transform="rotate(23 144 55)">
        <path d="M136 29q0-5 5-5h6q5 0 5 5v49l-8 11-8-11z"/>
        <path d="M136 35h16v43l-8 11-8-11z" fill="#f1c588"/>
      </g>
    </g>`,

  // Onluk grupları bir arada tutan, farklı boylarda üç çubuk demeti.
  'Matematik/kisayoldancarpma': `
    <g transform="translate(6.6 3.85) scale(0.93)">
      <g transform="rotate(-14 69 60)">
        <rect x="50" y="34" width="36" height="52" rx="8" fill="#a8d7c5"/>
        <path d="M56 40h5v39h-5zm19 0h5v39h-5z" fill="#fff"/>
        <rect x="50" y="54" width="36" height="13" rx="3"/>
      </g>
      <rect x="85" y="21" width="35" height="68" rx="8"/>
      <path d="M91 28h5v54h-5zm18 0h5v54h-5z" fill="#a8d7c5"/>
      <rect x="85" y="48" width="35" height="14" rx="3" fill="#f1c588"/>
      <g transform="rotate(15 137 60)">
        <rect x="123" y="31" width="29" height="54" rx="7" fill="#f1c588"/>
        <path d="M129 37h5v42h-5zm12 0h5v42h-5z" fill="#fff"/>
        <rect x="123" y="51" width="29" height="13" rx="3"/>
      </g>
    </g>`,

  // Uzay kargosunun iki paketini taşıyan yuvarlak uçan daire.
  'Matematik/carpmatahmin': `
    <g transform="translate(12.12 6.6) scale(0.88)">
      <path d="M73 54V47q0-26 28-26 25 0 28 26v7z" fill="#a8d7c5"/>
      <path d="M87 47q0-11 14-15 14 3 14 15z" fill="#fff"/>
      <ellipse cx="101" cy="58" rx="59" ry="17"/>
      <ellipse cx="101" cy="58" rx="29" ry="6" fill="#a8d7c5"/>
      <rect x="77" y="73" width="20" height="18" rx="3" fill="#f1c588"/>
      <rect x="105" y="73" width="20" height="18" rx="3" fill="#f1c588"/>
    </g>`,

  // Kargo atölyesinde üst üste yüklenmiş iki koli ve taşıma arabası.
  'Matematik/carpmaproblemleri': `
    <g transform="translate(-8 0)">
      <rect x="66" y="50" width="48" height="29" rx="5" fill="#f1c588"/>
      <rect x="74" y="24" width="40" height="27" rx="5" fill="#a8d7c5"/>
      <path d="M91 24h9v12h-9zm-4 26h9v13h-9z" fill="#fff"/>
      <path d="M57 79h68l16-44q2-5 7-5h13v7h-13l-16 46q-2 5-7 5H57z"/>
      <circle cx="76" cy="88" r="8"/><circle cx="119" cy="88" r="8"/>
    </g>`,

  // Hasat pazarında elmaların eşit paylara konduğu iki kasa.
  'Matematik/bolmeustalari': `
    <g transform="translate(11.11 6.05) scale(0.89)">
      <path d="M58 46V32m20 14V32m44 14V32m20 14V32" stroke="#14846a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="58" cy="49" r="13" fill="#efa88e"/><circle cx="79" cy="49" r="13" fill="#efa88e"/>
      <circle cx="122" cy="49" r="13" fill="#efa88e"/><circle cx="143" cy="49" r="13" fill="#efa88e"/>
      <path d="M43 53h53l-5 31H48zm63 0h53l-5 31h-43z"/>
      <path d="M44 57h51v9H44zm63 0h51v9h-51z" fill="#a8d7c5"/>
    </g>`,

  // Bölme atölyesinde boncukların yerleştirildiği üç eşit tepsi bölmesi.
  'Matematik/bolmeatolyesi': `
    <g transform="translate(23.23 12.65) scale(0.77)">
      <rect x="34" y="35" width="134" height="52" rx="13"/>
      <rect x="40" y="42" width="38" height="38" rx="9" fill="#a8d7c5"/>
      <rect x="82" y="42" width="38" height="38" rx="9" fill="#a8d7c5"/>
      <rect x="124" y="42" width="38" height="38" rx="9" fill="#a8d7c5"/>
      <path d="M52 54h14v14H52zm42 0h14v14H94zm42 0h14v14h-14z" fill="#f1c588"/>
    </g>`,

  // Bir panelde düzenli karo dizisi, diğerinde paylaştırılmış iki grup.
  'Matematik/mat-carpma-bolme-sinav': `
    <g transform="translate(11.11 6.05) scale(0.89)">
      <path d="M43 31q30-8 58 6 29-14 58-6v49q-30-8-58 7-28-15-58-7z"/>
      <path d="M49 35q25-7 49 6v38q-24-11-49-5zm55 6q24-13 49-6v39q-25-6-49 5z" fill="#fff"/>
      <path d="M58 43h13v12H58zm19 0h13v12H77zM58 59h13v12H58zm19 0h13v12H77z" fill="#a8d7c5"/>
      <circle cx="118" cy="54" r="8" fill="#f1c588"/><circle cx="139" cy="54" r="8" fill="#f1c588"/>
    </g>`,

  // Portakal deposunda iki ayrı kasaya ayrılmış portakal grupları.
  'Matematik/zihindenbolmetahmin': `
    <path d="M52 66h50v21H52zm48-39h50v21h-50z"/>
    <path d="M54 67h46v8H54zm48-39h46v8h-46z" fill="#a8d7c5"/>
    <path d="M55 66q0-12 11-12 9 0 11 7 4-7 12-7 10 1 10 12zM103 27q0-12 11-12 9 0 11 7 4-7 12-7 10 1 10 12z" fill="#f1b66d"/>
    <path d="M112 59h31v24h-31z" fill="#a8d7c5"/>
    <circle cx="127" cy="61" r="10" fill="#f1b66d"/>`,

  // Pastanede dilimlenmiş bir pasta ve tabağa ayrılmış bir dilim.
  'Matematik/bolme-pastanesi': `
    <g transform="translate(21.6 11.55) scale(0.79)">
      <ellipse cx="74" cy="78" rx="39" ry="10" fill="#a8d7c5"/>
      <ellipse cx="137" cy="82" rx="29" ry="9"/>
      <path d="M42 52a32 25 0 1 1 57 15l-25-15v28q-32 0-32-18z" fill="#edaa92"/>
      <path d="M42 52a32 25 0 1 1 57 15L74 52v22q-32 0-32-22z" fill="#fff"/>
      <path d="M76 57 99 70q-9 9-23 10z" fill="#edaa92"/>
      <path d="m122 68 33-14v22l-33 7z" fill="#edaa92"/>
      <path d="m122 68 33-14q-9-9-22-10z" fill="#fff"/>
    </g>`,

  // Fırın eldiveninin yanında, tepsiye eşit aralıklarla dizilmiş dört çörek.
  'Matematik/bolmeproblemleri': `
    <rect x="29" y="23" width="105" height="65" rx="12"/>
    <rect x="35" y="29" width="93" height="53" rx="7" fill="#a8d7c5"/>
    <g fill="#f1c588">
      <ellipse cx="57" cy="43" rx="16" ry="10"/><ellipse cx="106" cy="43" rx="16" ry="10"/>
      <ellipse cx="57" cy="68" rx="16" ry="10"/><ellipse cx="106" cy="68" rx="16" ry="10"/>
    </g>
    <path d="m54 45 6-5m43 5 6-5m-55 30 6-5m43 5 6-5" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
    <g transform="rotate(16 156 61)">
      <path d="M144 79V60l-9-12q-4-6 0-10 5-4 10 1l4 5V36q0-12 12-12t12 12v28q0 10-7 15z" fill="#14846a"/>
      <rect x="142" y="72" width="29" height="13" rx="4" fill="#a8d7c5"/>
    </g>`,

  // Eşit yükleri aynı hizada tutan iki kefeli denge terazisi.
  'Matematik/esitlik': `
    <g transform="translate(15.15 8.25) scale(0.85)">
      <path d="M101 27 87 85h28z" fill="#a8d7c5"/>
      <rect x="78" y="83" width="46" height="9" rx="4"/>
      <path d="M52 37h98M55 40 44 66m14-26 12 26m74-26-12 26m15-26 11 26" stroke="#14846a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="101" cy="31" r="10"/>
      <path d="M40 67h34q-2 15-17 15T40 67zm88 0h34q-2 15-17 15t-17-15z"/>
      <rect x="51" y="56" width="12" height="12" rx="3" fill="#f1c588"/>
      <rect x="139" y="56" width="12" height="12" rx="3" fill="#f1c588"/>
    </g>`,

  ...fen,
  ...sosyal,

  // El ele yürüyen bir yetişkin ve bir çocuk.
  'Insanhaklari/cocukveyetiskinfarklar': `
    <circle cx="73" cy="28" r="14" fill="#edb088"/>
    <circle cx="126" cy="49" r="11" fill="#edb088"/>
    <path d="M65 69l-5 22m22-22 6 22m32-14-3 14m14-14 5 14" fill="none" stroke="#b83a62" stroke-width="9" stroke-linecap="round"/>
    <path d="M54 74V59a19 19 0 0 1 35-10l10 16 13 7-4 8-17-8-3-4v6z"/>
    <path d="m113 67 3-4a14 14 0 0 1 24 10v8h-28v-4l-5 3-4-8z" fill="#e69ab3"/>`,

  // Açık kafesten çıkan kuş, özgürlüğü çağrıştırır.
  'Insanhaklari/hakozgurluksorumluluk': `
    <path d="M43 83V48a29 29 0 0 1 58 0v5H43m14-22v52m15-63v63" fill="none" stroke="#b83a62" stroke-width="6" stroke-linejoin="round"/>
    <path d="m103 53 22 9v20l-22 5z" fill="#e69ab3"/>
    <rect x="37" y="82" width="72" height="12" rx="5"/>
    <path d="M112 40c-6-4-10-12-10-21 16 0 27 7 33 16 4-13 19-14 23-3l10 4-10 5c-3 16-25 21-42 11l-14 2z" fill="#edb088"/>
    <path d="M110 26q19 2 29 19-21 4-29-19z" fill="#fff"/>`,

  // Kasabanın ortak alanında bir ev, ağaç ve park bankı.
  'Insanhaklari/hakozgurluksorumluluk2': `
    <rect x="46" y="48" width="62" height="41" rx="4" fill="#edb088"/>
    <path d="M38 49 75 22l41 27-6 8H44z"/>
    <path d="M67 89V70a8 8 0 0 1 16 0v19z" fill="#fff"/>
    <path d="M141 49h8v39h-8z"/>
    <path d="M121 47a24 24 0 1 1 48 0q0 17-24 17t-24-17z" fill="#e69ab3"/>
    <path d="M115 73h43v10h-43zm4 8h7v12h-7zm28 0h7v12h-7z"/>`,

  // Bitkinin bakımını üstlenmeyi anlatan saksı ve sulama kabı.
  'Insanhaklari/insanolmasorumlulugu': `
    <path d="M79 60V36" fill="none" stroke="#b83a62" stroke-width="6"/>
    <path d="M79 48Q49 50 47 25q24-3 32 17 2-26 28-26 3 26-28 32z" fill="#e69ab3"/>
    <path d="M47 57h64l-9 31q-1 5-7 5H63q-6 0-7-5z"/>
    <path d="M58 61h42v9H58z" fill="#edb088"/>
    <path d="M156 61h8a10 10 0 0 1 0 20h-8" fill="none" stroke="#b83a62" stroke-width="6"/>
    <path d="M126 63 108 53l-5 8 23 17v6q0 5 6 5h22q6 0 6-5V62q0-5-6-5h-22q-6 0-6 6z" fill="#edb088"/>`,

  // Okul çantası ve iş önlüğü, çocukların farklı günlük yaşantılarını anlatır.
  'Insanhaklari/farkliyasamlar': `
    <path d="M58 35v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#b83a62" stroke-width="6"/>
    <path d="M41 58a26 26 0 0 1 52 0v23q0 9-9 9H50q-9 0-9-9z"/>
    <rect x="50" y="64" width="34" height="18" rx="6" fill="#e69ab3"/>
    <path d="M125 41V32a11 11 0 0 1 22 0v9m2 19 14 8m-39-8-14 8" fill="none" stroke="#b83a62" stroke-width="6" stroke-linecap="round"/>
    <path d="M121 39h30v17l12 28q2 6-4 6h-46q-6 0-4-6l12-28z" fill="#edb088"/>
    <path d="M124 65h24v9q0 7-7 7h-10q-7 0-7-7z" fill="#fff"/>`,

  // Parkta sırayla kullanılan salıncak, oyun oynama hakkından bir örnek.
  'Insanhaklari/haklarimizinpesinde': `
    <path d="m45 91 17-68h78l17 68" fill="none" stroke="#b83a62" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M86 28v45m30-45v45" fill="none" stroke="#e69ab3" stroke-width="6"/>
    <rect x="79" y="70" width="44" height="12" rx="6" fill="#edb088"/>`,

  // Dört yuvarlak taş, birbirine uzanan iki ele doğru kıvrılıyor.
  'Insanhaklari/saygiyolu': `
    <g fill="#e69ab3">
      <ellipse cx="69" cy="89" rx="19" ry="8"/>
      <ellipse cx="111" cy="88" rx="16" ry="7"/>
      <ellipse cx="140" cy="78" rx="12" ry="5.5"/>
      <ellipse cx="119" cy="66" rx="8" ry="4.5"/>
    </g>
    <path d="M37 51l16-9 5-14 7-10q3-4 7-1 3 3 1 7l-5 10 19-11q4-2 6 1t-1 6l-12 7 13-6q4-2 6 2 1 3-3 5l-13 7 10-4q4-2 6 1 1 3-3 5l-13 7 5-1q4-1 5 2 1 3-3 5l-17 7q-8 3-17 0L44 68z" fill="#edb088"/>
    <path d="M37 51l16-9 5-14 7-10q3-4 7-1 3 3 1 7l-5 10 19-11q4-2 6 1t-1 6l-12 7 13-6q4-2 6 2 1 3-3 5l-13 7 10-4q4-2 6 1 1 3-3 5l-13 7 5-1q4-1 5 2 1 3-3 5l-17 7q-8 3-17 0L44 68z" fill="#edb088" transform="rotate(180 101 42)"/>
    <rect x="34" y="45" width="18" height="24" rx="4" transform="rotate(-31 43 57)"/>
    <rect x="150" y="15" width="18" height="24" rx="4" transform="rotate(-31 159 27)"/>`,

  // Ortak bahçede herkesin kullanabildiği rampalı yükseltilmiş çiçeklik.
  'Insanhaklari/birlikteyasam': `
    <path d="M33 82 78 58h87v23H78L33 94z" fill="#edb088"/>
    <path d="M33 82 78 52h87v12H78L33 91z"/>
    <path d="M89 53V36m30 17V28m30 25V39" fill="none" stroke="#b83a62" stroke-width="6" stroke-linecap="round"/>
    <path d="M77 35a12 12 0 1 1 24 0 12 12 0 0 1-24 0zm29-7a13 13 0 1 1 26 0 13 13 0 0 1-26 0zm31 9a12 12 0 1 1 24 0 12 12 0 0 1-24 0z" fill="#e69ab3"/>`,

  // Farklı saçları ve giysileriyle yan yana duran üç sınıf arkadaşı.
  'Insanhaklari/farkliliklarasaygi': `
    <path d="M37 87V70a20 20 0 0 1 40 0v17z" fill="#e69ab3"/>
    <path d="M81 92V72a20 20 0 0 1 40 0v20z"/>
    <path d="M125 87V70a20 20 0 0 1 40 0v17z" fill="#edb088"/>
    <circle cx="57" cy="39" r="15" fill="#edb088"/>
    <path d="M41 41V35a16 16 0 0 1 32 0q-14 4-20-3-4 7-12 9z"/>
    <circle cx="101" cy="39" r="16" fill="#e69ab3"/>
    <path d="M85 39a16 16 0 0 1 32 0q-7-8-16-8t-16 8z"/>
    <path d="M132 48q-10-5-5-17 3-12 18-12t18 12q5 12-5 17z"/>
    <circle cx="145" cy="39" r="12" fill="#edb088"/>`,

  // Dengede duran terazinin bir kefesinde bir büyük, diğerinde iki küçük ağırlık var.
  'Insanhaklari/adaletesitlik': `
    <path d="M101 23v65m-20 5h40M53 35h96" fill="none" stroke="#b83a62" stroke-width="8" stroke-linecap="round"/>
    <circle cx="101" cy="35" r="7" fill="#e69ab3"/>
    <path d="M53 36 29 70m24-34 24 34m72-34-24 34m24-34 24 34" fill="none" stroke="#b83a62" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <g fill="#edb088">
      <circle cx="53" cy="58" r="13"/>
      <circle cx="137.5" cy="62" r="9.2"/>
      <circle cx="160.5" cy="62" r="9.2"/>
    </g>
    <path d="M25 70h56q-4 16-28 16T25 70zm96 0h56q-4 16-28 16t-28-16z"/>`,

  // Kavşakta taşıt yolu, otomobil ve yol kenarındaki koni.
  'Trafik/temelkavramlar': `
    <path d="M30 45h45V25q0-6 6-6h39q6 0 6 6v20h46q5 0 5 5v21q0 5-5 5h-46v14q0 5-5 5H80q-5 0-5-5V76H30q-5 0-5-5V50q0-5 5-5z" fill="#ebbe75"/>
    <path d="M35 60h28m76 0h27M101 80v7" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <rect x="82" y="34" width="38" height="11" rx="4"/>
    <rect x="82" y="54" width="38" height="11" rx="4"/>
    <rect x="86" y="24" width="30" height="49" rx="10"/>
    <path d="M91 42l2-9h16l2 9zm0 13h20l-2 9H93z" fill="#fff"/>
    <path d="m145 44 7-22q2-5 5 0l7 22h5v6h-29v-6z" fill="#e58f86"/>`,

  // Çizgili yaya geçidi ve yanında yeşil ışığı yanan trafik lambası.
  'Trafik/yayaolaraktrafikkurallarietkinligi': `
    <path d="M29 85 68 43h62l23 42q4 8-4 8H33q-10 0-4-8z" fill="#ebbe75"/>
    <path d="M64 49h69l4 8H56zm-15 16h92l5 9H41zm-15 17h116l4 8H27z" fill="#fff"/>
    <path d="M154 53h8v34h-8z"/>
    <rect x="140" y="16" width="36" height="56" rx="11"/>
    <circle cx="158" cy="31" r="9" fill="#ebbe75"/>
    <circle cx="158" cy="56" r="10" fill="#a2d4b9"/>`,

  // Scooter sürerken başı koruyan geniş, çene kayışlı kask.
  'Trafik/oyunaraclari': `
    <path d="M58 57l12 19q5 8 14 1l12-14" fill="none" stroke="#9a6a00" stroke-width="6" stroke-linecap="round"/>
    <path d="M33 59q0-29 31-34 29-5 38 27l-18 6-9 14H39q-6 0-6-6z" fill="#ebbe75"/>
    <path d="M36 51q34 6 61-10l4 10q-26 14-68 10z" fill="#fff"/>
    <path d="M120 24h24l11 52h-57" fill="none" stroke="#9a6a00" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="104" cy="83" r="11"/><circle cx="158" cy="83" r="11"/>
    <path d="M102 71h38v9h-38z" fill="#e58f86"/>`,

  // Havada uçak, suda yelkenli: iki farklı ulaşım yolu.
  'Trafik/ulasimaraclari': `
    <path d="m92 36-14-17 8-3 24 14 40-12q11-3 15 4 3 6-9 10l-30 10-17 22-9 2 6-18-19 5-12 11-7 1 5-14-14-8 7-4 14 2z"/>
    <path d="M69 48h5v29h-5z"/>
    <path d="M67 49 47 75h20zm9-2v28h25z" fill="#e58f86"/>
    <path d="M36 77h70l-11 11H51z"/>
    <path d="M34 91q10-5 20 0t20 0 20 0 20 0" fill="none" stroke="#ebbe75" stroke-width="6" stroke-linecap="round"/>`,

  // Tepe lambalı ambulans ilerlerken küçük otomobil ona alan açıyor.
  'Trafik/gecisustunlugu': `
    <g transform="translate(-23 7)">
      <path d="M51 64q0-6 6-6h9l9-9h18l8 10 9 4v13H51z" fill="#ebbe75"/>
      <circle cx="65" cy="76" r="7"/><circle cx="97" cy="76" r="7"/>
      <path d="M73 58l6-6h12l5 6z" fill="#fff"/>
    </g>
    <rect x="116" y="21" width="25" height="11" rx="5" fill="#e58f86"/>
    <path d="M86 35q0-7 7-7h46q6 0 10 5l13 16q5 5 5 12v19H86z"/>
    <path d="M92 35h45q5 0 8 4l12 15h-21V41H92z" fill="#fff"/>
    <path d="M86 52h48v10H86z" fill="#e58f86"/>
    <circle cx="104" cy="81" r="12"/><circle cx="150" cy="81" r="12"/>
    <circle cx="104" cy="81" r="5" fill="#fff"/><circle cx="150" cy="81" r="5" fill="#fff"/>`,

  // Trafik görevlisinin siperlikli şapkası ve el telsizi.
  'Trafik/trafikmeslekleri': `
    <path d="M36 57q3-14 20-22l19-9q6-3 12 0l20 10q17 8 19 21l-10 9H45z" fill="#ebbe75"/>
    <path d="M43 52h76v16H43z"/>
    <path d="M53 67h62q-5 16-32 17-21 0-30-17z"/>
    <path d="M62 59h39" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <path d="M154 47V20" fill="none" stroke="#9a6a00" stroke-width="8" stroke-linecap="round"/>
    <rect x="133" y="35" width="32" height="57" rx="8"/>
    <rect x="140" y="44" width="18" height="14" rx="4" fill="#fff"/>
    <path d="M141 68h16m-16 10h16" fill="none" stroke="#ebbe75" stroke-width="5" stroke-linecap="round"/>`,

  // Yolcuları birlikte taşıyan tramvay ve altındaki iki ray.
  'Trafik/toplutasima': `
    <path d="m68 94 17-18m53 0 11 18" fill="none" stroke="#9a6a00" stroke-width="6" stroke-linecap="round"/>
    <path d="M54 37q0-7 7-8l48-9v60l-48-8q-7-1-7-8z" fill="#ebbe75"/>
    <path d="m62 40 13-3v19l-13-1zm20-5 16-4v27l-16-1z" fill="#fff"/>
    <rect x="104" y="20" width="49" height="63" rx="12"/>
    <rect x="111" y="28" width="35" height="29" rx="5" fill="#a2d4b9"/>
    <circle cx="116" cy="68" r="5" fill="#fff"/><circle cx="141" cy="68" r="5" fill="#fff"/>`,

  // Pelerini rüzgârda açılan, havada süzülen neşeli kahraman.
  'Oyunlar/carpmakahramanlari': `
    <path d="M105 41Q76 30 38 55q27-2 24 22 26-12 54-14z" fill="#efae87"/>
    <path d="M106 49q7-10 17-5l15 8 15-6q9-3 12 4 3 7-5 10l-23 8-16-6-16 17-13-5-15 15q-6 6-12 0-4-5 2-11l19-20 14 6z"/>
    <circle cx="132" cy="34" r="18"/>
    <path d="M124 32q13-7 25-2v6q-3 9-12 9h-5q-9 0-8-9z" fill="#fff"/>
    <path d="m101 55 12 8-8 10-12-6z" fill="#a4d8c8"/>`,

  // Geniş gagalı ördek, oyun göletinde yüzüyor.
  'Oyunlar/carpmaordekvurma': `
    <ellipse cx="102" cy="83" rx="67" ry="12" fill="#a4d8c8"/>
    <path d="M119 55q-9-7-9-19a23 23 0 1 1 46 0q0 14-10 23c7 18-15 27-43 27-27 0-47-14-50-33 18 8 42-3 66 2z" fill="#efae87"/>
    <path d="M143 38h19q10 0 10 7t-14 8l-16-5z"/>
    <circle cx="138" cy="31" r="5"/>
    <path d="M73 61q23 2 43-4-2 16-19 17-16 0-24-13z" fill="#fff"/>`,

  // Tekerlekli maden vagonu, büyük pastel kristallerle dolu.
  'Oyunlar/madenkasifi': `
    <path d="m52 53 8-22 15-7 13 12 4 26z" fill="#efae87"/>
    <path d="m78 54 12-29 19-11 16 16 2 33z" fill="#a4d8c8"/>
    <path d="m97 29 12-15 7 16-10 18z" fill="#fff"/>
    <path d="m121 54 13-20 17-1 12 17-10 13z" fill="#efae87"/>
    <path d="M43 54h118l-12 27H56z"/>
    <path d="M47 58h110l-5 9H51z" fill="#fff"/>
    <circle cx="69" cy="84" r="11"/><circle cx="136" cy="84" r="11"/>`,

  // Gülümseyen uzaylı, halkalı gezegene doğru iki kolunu açıyor.
  'Oyunlar/toplamaoyun': `
    <ellipse cx="142" cy="40" rx="28" ry="9" transform="rotate(-20 142 40)"/>
    <circle cx="142" cy="39" r="18" fill="#efae87"/>
    <path d="M116 48q4 12 52-9" fill="none" stroke="#4a58b8" stroke-width="5" stroke-linecap="round"/>
    <path d="m54 60-12-9m64 10 15 7m-59 10-6 12m41-12 9 12M78 39V23" fill="none" stroke="#4a58b8" stroke-width="8" stroke-linecap="round"/>
    <circle cx="78" cy="20" r="7"/>
    <path d="M45 64q0-28 32-28 34 0 34 28 0 20-34 20-32 0-32-20z" fill="#a4d8c8"/>
    <circle cx="66" cy="56" r="6"/><circle cx="90" cy="56" r="6"/>
    <path d="M65 66h24q-2 11-12 11T65 66z" fill="#fff"/>`,

  // Nota Atölyesi'ndeki sanal piyanonun iri ve yazısız tuşları.
  'Muzik/notaatolyesi': `
    <g fill="#8a3fb8" transform="rotate(-9 101 55)">
      <rect x="39" y="27" width="124" height="57" rx="11"/>
      <rect x="47" y="33" width="108" height="42" rx="5" fill="#fff"/>
      <path d="M65 54h3v21h-3zm18 0h3v21h-3zm18 0h3v21h-3zm18 0h3v21h-3zm18 0h3v21h-3z" fill="#c9a5e0"/>
      <path d="M59 33h13v23H59zm18 0h13v23H77zm36 0h13v23h-13zm18 0h13v23h-13z"/>
    </g>`,

  // Ritim vuruşları için yuvarlak davul ve iki tokmak.
  'Muzik/ritimadimi': `
    <g fill="#8a3fb8">
      <path d="M58 53h86v26c0 20-86 20-86 0z"/>
      <path d="M58 66c0 16 86 16 86 0v9c0 16-86 16-86 0z" fill="#c9a5e0"/>
      <ellipse cx="101" cy="53" rx="43" ry="14"/>
      <ellipse cx="101" cy="52" rx="36" ry="9" fill="#fff"/>
      <path d="m65 21 27 25m46-21-23 22" fill="none" stroke="#8a3fb8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="92" cy="46" r="8" fill="#c9a5e0"/>
      <circle cx="115" cy="47" r="8" fill="#c9a5e0"/>
    </g>`,

  ...gorselSanatlar,

  // Önden görünen yüz ovalinde üç yatay oran çizgisi ve bir dikey orta çizgi.
  'GorselSanatlar/portreyuzoranlari': `
    <ellipse cx="101" cy="55" rx="35" ry="39" fill="#fff"/>
    <path d="M69 40h64M66 55h70M69 70h64M101 16v78" fill="none" stroke="#a166c4" stroke-width="3"/>
    <ellipse cx="101" cy="55" rx="35" ry="39" fill="none" stroke="#8a3fb8" stroke-width="4"/>`,

  // Boya paletinin yanında biri yassı, biri sivri uçlu iki fırça ve bir kalem.
  'GorselSanatlar/adimadimcizim': `
    <path fill-rule="evenodd" d="M73 22c-24-5-44 9-47 30-4 22 15 39 40 39 16 0 31-6 35-16 4-9-2-15-11-14-8 1-13-4-9-10 3-5 13-8 11-16-2-7-9-11-19-13zM82 70a8 7 0 1 1-16 0 8 7 0 1 1 16 0z"/>
    <circle cx="64" cy="35" r="7" fill="#fff"/>
    <circle cx="46" cy="46" r="7" fill="#efb49b"/>
    <circle cx="44" cy="65" r="7" fill="#a5d6cb"/>
    <g transform="rotate(12 116 55)">
      <path d="M107 42h18l-5 43a4 4 0 0 1-8 0z"/>
      <path d="M107 27q0-4 4-4h10q4 0 4 4v16h-18z" fill="#efb49b"/>
      <path d="M107 38h18v7h-18z" fill="#fff"/>
    </g>
    <g transform="rotate(12 140 55)">
      <path d="M132 44h16l-4 41a4 4 0 0 1-8 0z"/>
      <path d="M132 43q-4-10 9-22 1 7 5 12 4 5 2 10z" fill="#a5d6cb"/>
      <path d="M132 41h16v6h-16z" fill="#fff"/>
    </g>
    <g transform="rotate(12 165 55)">
      <rect x="157" y="23" width="16" height="56" rx="4"/>
      <path d="M157 34h16v8h-16z" fill="#efb49b"/>
      <path d="M157 74h16l-8 15z" fill="#efb49b"/>
      <path d="m161 82 4 7 4-7z"/>
    </g>`,

  // Geniş tüy lekeleriyle çizilmiş baykuş ve yanında boya fırçası.
  'GorselSanatlar/dokulubaykus': `
    <path d="M45 42V21l21 12q13-5 26 0l21-12v21q7 10 7 23 0 28-41 28T38 65q0-13 7-23z"/>
    <ellipse cx="79" cy="72" rx="24" ry="17" fill="#c9a5e0"/>
    <circle cx="62" cy="53" r="14" fill="#fff"/><circle cx="96" cy="53" r="14" fill="#fff"/>
    <circle cx="63" cy="53" r="6"/><circle cx="95" cy="53" r="6"/>
    <path d="m73 62 6 9 6-9z" fill="#efae87"/>
    <path d="M65 76q5 5 10 0m8 0q5 5 10 0" fill="none" stroke="#8a3fb8" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(22 145 54)">
      <rect x="140" y="44" width="10" height="48" rx="5"/>
      <path d="M136 47q-9-15 9-31 18 16 9 31z" fill="#efae87"/>
      <path d="M135 39h20v9h-20z" fill="#c9a5e0"/>
    </g>`,
};
