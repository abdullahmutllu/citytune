// Builds the CityTune promo site from one template and two string tables:
//   docs/index.html (Türkçe) and docs/en/index.html (English). GitHub Pages serves docs/.
// Run: node tools/build-site.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'https://github.com/abdullahmutllu/citytune';
const PRIVACY = 'https://torgiogames.github.io/citypulse/privacy.html';

const T = {
  tr: {
    lang: 'tr', other: 'en', otherLabel: 'English', otherHref: 'en/', base: '',
    title: 'CityTune: Bu akşam kim çalıyor? Canlı müzik, sanatçı ve mekân',
    desc: 'CityTune, şehrindeki canlı müzik sahnelerini hesap açmadan gösterir; sanatçıyla mekânı adil, açık ve komisyonsuz buluşturur.',
    nav: ['Dinleyici', 'Sanatçı', 'Mekân', 'İlkeler', 'SSS'],
    status: 'Google Play’de kapalı testte · Aralık 2026',
    h1a: 'Bu akşam', h1b: 'kim çalıyor?',
    lead: 'CityTune, çevrendeki canlı müzik sahnelerini hesap açmadan gösterir: kim, hangi mekânda, kaçta, hangi tarzda. Büyük konser değil, köşedeki sahne: bar, kafe, restoran ve otel geceleri.',
    cta1: 'Nasıl çalışır', cta2: 'GitHub’da gör',
    chips: ['Ücretsiz', 'Reklamsız', 'Komisyonsuz', 'Türkçe · English'],
    stats: [['3', 'rol: dinleyici, sanatçı, mekân'], ['%0', 'komisyon; ödeme sizin aranızda'], ['0', 'reklam, uygulama içi satın alma'], ['~1 km', 'konum yuvarlaması; tam yerin saklanmaz']],
    whoTitle: 'Üç kişi, tek sahne',
    who: [
      ['Dinleyici', 'Hesap açmadan bu akşamın sahnelerini gör, kaydet, yol tarifi al.', '#listener'],
      ['Sanatçı', 'Sana uyan geceleri bul, tek dokunuşla başvur, ücretini konuş.', '#artist'],
      ['Mekân', 'Geceni yaz, o gece gerçekten çalabilecek müzisyeni bul.', '#venue'],
    ],
    listener: {
      kicker: 'Dinleyici için', title: 'Şehrin bu akşamki sesi, cebinde',
      items: [
        'Bu akşamın ve haftanın canlı müzik sahneleri, liste ya da harita üzerinde.',
        'Şu an sahnede olanlar en üstte; sıradakiler saat sütununda.',
        'Gecenin istediğin saatine kaydır, o saatte ne çaldığını gör; sahneden sahneye yürüyüş rotasını izle.',
        'Beğendiğin sahneyi kaydet, yol tarifi al, takvimine ekle, arkadaşına gönder.',
        'Takip ettiğin sanatçı ya da mekân yeni sahne duyurunca bildirim gelir (sen açarsan).',
        'İptal edilen ya da saati değişen sahne gizlenmez: üstü çizili görünür, yeni saat yanında yazar.',
        'Hesap yok. Kaydettiklerin yalnızca telefonunda durur.',
      ],
    },
    artist: {
      kicker: 'Sanatçı için', title: 'Sahne arayan müzisyenin uygulaması',
      items: [
        'Yakınındaki mekânların açtığı ilanlar: tarih, süre ve ücret baştan belli.',
        'Sana en uygun gece en üstte. Tarzın, ücretin ve mesafen birlikte hesaplanır; neden uyduğu sade cümlelerle yazılır.',
        'Tek dokunuşla başvur ya da farklı ücret veya saat öner. Teklif, karşı teklif ve mesaj gelince haberin olur.',
        'Haritada şehrin istediğin yerine git, orada ara. Aramanı kaydet, mekânları takip et.',
        'Açık gecesi olmayan mekâna hangi akşamlar müsait olduğunu yaz (haftada en çok 3 not).',
        'Takvimde boş bir güne dokun, o günü kapat: o gün sana teklif gelmez.',
        'Çaldığın her sahne profilinde görünür; puanların bir sonraki mekâna referans olur.',
      ],
    },
    venue: {
      kicker: 'Mekân için', title: 'Gecene uygun müzisyeni bul',
      items: [
        'Geceni yaz, ilan aç: tarih, saat, süre, ücret, istediğin tarzlar.',
        'O gece gerçekten çalabilecek müzisyenler uygunluk sırasıyla gelir: takvimi boş, gitme mesafesinde, sahnene sığan.',
        'Beğendiğin sanatçıyı davet et; ücret, saat ve set düzeninde tek ekranda anlaş.',
        'Anlaşınca sohbet tam açılır: rider, fotoğraf ve yol tarifi paylaşılır.',
        'Sahne günü teyit, yola çıkış ve varış adımları iki tarafa da görünür.',
        'Sahneyi dinleyicilere açarsan şehirdeki herkes görür. Biten sahnenin sanatçısını tek dokunuşla tekrar çağır.',
      ],
    },
    shots: ['Bu akşam kim çalıyor?', 'Mekânı tanı, sahneyi kaçırma', 'Kaydet, takvimine ekle', 'En uygun sahne en üstte', 'Neden uyduğunu tek bakışta gör', 'Ücret ve saat tek ekranda', 'Mekânına müzisyen bul', 'Sahne günü adım adım'],
    fairTitle: 'Adil ve açık kurallar',
    fair: [['Sıra satılmaz', 'Öne çıkmanın tek yolu iyi sahnedir. Ücretli öne çıkarma yok.'], ['Kapalı değerlendirme', 'Değerlendirmeler iki taraf da yazınca ya da 7 gün sonra birlikte açılır; kimse karşı tarafın notuna bakıp yazmaz.'], ['İptalin bedeli önceden belli', 'Hastalık ve hava için acil durum hakkı; gelmeme ya da kapalı mekân bildirimine itiraz hakkı.'], ['Komisyon yok', 'Ödeme uygulamanın dışında, mekânla sanatçı arasında yapılır. CityTune para tutmaz.']],
    privLink: 'Gizlilik politikası',
    faqTitle: 'Sık sorulanlar',
    faq: [
      ['CityTune ücretli mi?', 'Hayır. Uygulama ücretsiz, reklamsız; uygulama içi satın alma ve komisyon yok.'],
      ['Dinlemek için hesap açmam gerekiyor mu?', 'Hayır. Uygulamayı aç, bu akşamın sahneleri karşında. Hesap yalnızca sanatçı ve mekân için.'],
      ['Ödemeyi uygulama mı alıyor?', 'Hayır. Ücret anlaşma kartında yazar; ödeme mekânla sanatçı arasında, uygulamanın dışında yapılır. Sahneden sonra iki taraf “ödendi” diye teyit eder.'],
      ['Hangi şehirlerde?', 'Mekânlar ve sanatçılar şimdilik Türkiye’de. Uygulama Türkçe ve İngilizce.'],
      ['Ne zaman indirebilirim?', 'Şu an Google Play’de kapalı testte. Herkese açık sürüm ve iPhone sürümü sırada.'],
      ['Sanatçı olarak sahne ile ilgili sorun yaşarsam?', 'Gelmeme ya da kapalı mekân bildirimine itiraz edebilir, karşı tarafı engelleyebilir ya da şikâyet edebilirsin.'],
    ],
    footer: 'CityTune bir Torgio Games ürünüdür.', booklet: 'GitHub', issues: 'Bize yaz (GitHub)', soon: 'Yakında Google Play ve App Store’da',
    shotAlt: 'CityTune ekranı',
  },
  en: {
    lang: 'en', other: 'tr', otherLabel: 'Türkçe', otherHref: '../', base: '../',
    title: 'CityTune: Who is playing tonight? Live music, artists and venues',
    desc: 'CityTune shows the live music around you without an account, and brings artists and venues together fairly, openly and with no commission.',
    nav: ['Listeners', 'Artists', 'Venues', 'Principles', 'FAQ'],
    status: 'In closed testing on Google Play · December 2026',
    h1a: 'Who is playing', h1b: 'near you tonight?',
    lead: 'CityTune shows the live music around you without an account: who, at which venue, at what time, in which style. Not the big concert, the stage around the corner: bar, café, restaurant and hotel nights.',
    cta1: 'How it works', cta2: 'View on GitHub',
    chips: ['Free', 'No ads', 'No commission', 'English · Türkçe'],
    stats: [['3', 'roles: listener, artist, venue'], ['0%', 'commission; payment stays between you'], ['0', 'ads or in-app purchases'], ['~1 km', 'location rounding; your exact spot is never stored']],
    whoTitle: 'Three people, one stage',
    who: [
      ['Listener', 'See tonight’s shows without an account, save them, get directions.', '#listener'],
      ['Artist', 'Find the nights that suit you, apply with one tap, talk fees.', '#artist'],
      ['Venue', 'Post your night and find the musician who can really play it.', '#venue'],
    ],
    listener: {
      kicker: 'For listeners', title: 'The sound of your city tonight, in your pocket',
      items: [
        'Tonight’s and this week’s live music, on a list or on the map.',
        'Acts on stage right now come first; the rest follow in an hour column.',
        'Slide to any hour of the night to see what is on, and follow a walking route from one stage to the next.',
        'Save a show, get directions, add it to your calendar, send it to a friend.',
        'Hear when an artist or venue you follow announces a new show (if you turn it on).',
        'A cancelled or moved show is never hidden: it is struck through, with the new time beside it.',
        'No account. What you save stays on your phone.',
      ],
    },
    artist: {
      kicker: 'For artists', title: 'A gig finder for working musicians',
      items: [
        'Gigs posted by nearby venues: date, length and fee stated up front.',
        'The best fit comes first. Your style, your fee and the distance are weighed together, and plain sentences say why it fits.',
        'Apply with one tap, or propose a different fee or time. You hear when an offer, a counter-offer or a message arrives.',
        'Move the map to any part of the city and search there. Save your searches, follow venues.',
        'A venue with no open night? Tell them which evenings you are free (up to 3 notes a week).',
        'Tap a free day in your calendar to close it: no offers arrive for that day.',
        'Every gig you play shows on your profile; your ratings speak for you at the next venue.',
      ],
    },
    venue: {
      kicker: 'For venues', title: 'Find the right musician for your night',
      items: [
        'Post your night: date, time, length, fee and the styles you want.',
        'Musicians who can really play it come ranked by fit: free that evening, within their travel range, and fitting your stage.',
        'Invite the act you like and agree on fee, time and sets on one screen.',
        'Once agreed, the chat opens fully: share the rider, photos and directions.',
        'On the day, both sides see the confirmation, on-the-way and arrival steps.',
        'Make the show public and the whole city sees it. Book a past act again with one tap.',
      ],
    },
    shots: ['Who’s playing tonight?', 'Know the venue, catch the show', 'Save it to your calendar', 'Best-fit gigs come first', 'See why it fits at a glance', 'Fee and time on one screen', 'Find live music for your venue', 'Gig day, step by step'],
    fairTitle: 'Fair and open rules',
    fair: [['Ranking is not for sale', 'A good gig is the only way up. No paid boosts.'], ['Blind reviews', 'Reviews open together once both sides write theirs, or after 7 days; nobody writes after reading the other.'], ['The cost of calling off is shown up front', 'An emergency waiver for illness and weather; a no-show or closed-venue report can be disputed.'], ['No commission', 'Payment happens outside the app, between venue and artist. CityTune holds no money.']],
    privLink: 'Privacy policy',
    faqTitle: 'FAQ',
    faq: [
      ['Does CityTune cost anything?', 'No. The app is free with no ads; no in-app purchases and no commission.'],
      ['Do I need an account to listen?', 'No. Open the app and tonight’s shows are there. Accounts are only for artists and venues.'],
      ['Does the app take the payment?', 'No. The fee is written on the deal card; payment happens between venue and artist, outside the app. After the show both sides confirm it was paid.'],
      ['Which cities?', 'Venues and artists are in Turkey for now. The app is in English and Turkish.'],
      ['When can I download it?', 'It is in closed testing on Google Play now. The public release and the iPhone version are next.'],
      ['What if something goes wrong at a gig?', 'You can dispute a no-show or closed-venue report, block the other side, or report them.'],
    ],
    footer: 'CityTune is made by Torgio Games.', booklet: 'GitHub', issues: 'Write to us (GitHub)', soon: 'Coming soon to Google Play and the App Store',
    shotAlt: 'CityTune screen',
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const phone = (t, i, cls = '') => `<figure class="phone ${cls}"><img src="${t.base}assets/app/${t.lang}/0${i}.jpg" alt="${esc(t.shotAlt)}: ${esc(t.shots[i - 1])}" loading="lazy" width="540" height="1170"><figcaption>${esc(t.shots[i - 1])}</figcaption></figure>`;
const list = (a) => `<ul class="ticks">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
const bars = (rows, color) => rows.map(([k, v]) => `<div class="bar"><span>${esc(k)}</span><i style="--w:${v * 2.5}%;--c:${color}"></i><b>%${v}</b></div>`).join('');
const role = (t, id, r, shots, color) => `
<section id="${id}" class="role" style="--tint:${color}">
  <div class="wrap role-grid">
    <div class="role-text">
      <p class="kicker">${esc(r.kicker)}</p>
      <h2>${esc(r.title)}</h2>
      ${list(r.items)}
    </div>
    <div class="role-shots">${shots.map((i) => phone(t, i)).join('')}</div>
  </div>
</section>`;

function page(t) {
  const ids = ['listener', 'artist', 'venue', 'rules', 'faq'];
  const pct = t.lang === 'tr' ? (s) => s : (s) => s.replace(/%(\d+)/g, '$1%');
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:image" content="${t.base}assets/store/feature-${t.lang}.jpg">
<meta name="theme-color" content="#FFD23F">
<link rel="icon" href="${t.base}assets/favicon.png">
<link rel="apple-touch-icon" href="${t.base}assets/icon-180.png">
<link rel="alternate" hreflang="tr" href="https://abdullahmutllu.github.io/citytune/">
<link rel="alternate" hreflang="en" href="https://abdullahmutllu.github.io/citytune/en/">
<link rel="stylesheet" href="${t.base}assets/site.css">
</head>
<body>
<header class="top">
  <div class="wrap top-row">
    <a class="brand" href="#"><img src="${t.base}assets/icon-180.png" alt="" width="36" height="36">CityTune</a>
    <nav>${t.nav.map((n, i) => `<a href="#${ids[i]}">${esc(n)}</a>`).join('')}</nav>
    <a class="lang" href="${t.otherHref}" hreflang="${t.other}">${esc(t.otherLabel)}</a>
  </div>
</header>

<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="status"><i></i>${esc(t.status)}</p>
      <h1>${esc(t.h1a)}<br><mark>${esc(t.h1b)}</mark></h1>
      <p class="lead">${esc(t.lead)}</p>
      <div class="ctas"><a class="btn" href="#listener">${esc(t.cta1)}</a><a class="btn ghost" href="${REPO}#readme">${esc(t.cta2)}</a></div>
      <ul class="chips">${t.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>
    <div class="hero-shots">${phone(t, 1)}${phone(t, 4)}</div>
  </div>
</section>

<section class="stats"><div class="wrap stats-grid">${t.stats.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></section>

<section class="who"><div class="wrap">
  <h2>${esc(t.whoTitle)}</h2>
  <div class="who-grid">${t.who.map(([h, p, href], i) => `<a class="poster" style="--c:${['#FFD23F', '#7BDFF2', '#FF8FAB'][i]}" href="${href}"><h3>${esc(h)}</h3><p>${esc(p)}</p><span>→</span></a>`).join('')}</div>
</div></section>

${role(t, 'listener', t.listener, [1, 2, 3], '#FFF1B8')}
${role(t, 'artist', t.artist, [4, 5], '#D8F4FA')}
${role(t, 'venue', t.venue, [7, 6, 8], '#FFE0E8')}

<section id="rules" class="rules"><div class="wrap">
  <h2>${esc(t.fairTitle)}</h2>
  <div class="fair-grid">${t.fair.map(([h, p], i) => `<div class="poster" style="--c:${['#A5E887', '#CDB9FF', '#FFAB5E', '#FFD23F'][i]}"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
</div></section>

<section class="gallery"><div class="wrap">
  <div class="strip">${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<img src="${t.base}assets/store/${t.lang}/0${i}.jpg" alt="${esc(t.shots[i - 1])}" loading="lazy" width="540" height="960">`).join('')}</div>
</div></section>

<section id="faq" class="faq"><div class="wrap narrow">
  <h2>${esc(t.faqTitle)}</h2>
  ${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
</div></section>

<footer><div class="wrap foot">
  <div class="brand"><img src="${t.base}assets/icon-180.png" alt="" width="36" height="36">CityTune</div>
  <p class="soon">${esc(t.soon)}</p>
  <nav><a href="${REPO}#readme">${esc(t.booklet)}</a><a href="${PRIVACY}">${esc(t.privLink)}</a><a href="${REPO}/issues">${esc(t.issues)}</a><a href="${t.otherHref}" hreflang="${t.other}">${esc(t.otherLabel)}</a></nav>
  <p class="small">${esc(t.footer)} © 2026</p>
</div></footer>
</body>
</html>
`;
}

for (const t of Object.values(T)) {
  const out = join(root, 'docs', t.lang === 'tr' ? 'index.html' : 'en/index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(t));
  console.log('wrote', out.replace(root + '/', ''));
}
