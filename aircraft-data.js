// ==================== AIRCRAFT DATA ====================
const aircraft = [
  { slug: 'boeing-737', wiki: 'Boeing 737', name: 'Boeing 737', emoji: '🛫', country: '🇺🇸 США', short: 'Самый массовый узкофюзеляжный лайнер в мире', desc: 'Boeing 737 — самый производимый пассажирский самолёт в истории авиации. С 1968 года выпущено более 11 000 машин. Используется на коротких и средних маршрутах по всему миру. Благодаря своей надёжности и экономичности стал основой флотов множества авиакомпаний.', specs: [{ label: 'Длина', value: '39,5 м' }, { label: 'Размах крыла', value: '35,8 м' }, { label: 'Пассажиров', value: '162–189' }, { label: 'Дальность', value: '5 600 км' }, { label: 'Крейсерская скорость', value: '840 км/ч' }, { label: 'Первый полёт', value: '1967 г.' }], svgConfig: { body: 'M 130 210 Q 105 195 130 183 L 640 178 Q 675 176 695 182 L 710 192 Q 725 205 710 215 L 690 222 L 190 225 Q 155 225 130 210 Z', tail: 'M 645 180 L 670 105 L 695 105 L 690 180 Z', tailStripe: 'M 670 105 L 695 105 L 695 120 L 670 120 Z', hStab: 'M 665 188 L 720 183 L 720 193 L 665 198 Z', wing: 'M 380 180 L 520 180 L 580 250 L 440 250 Z', engines: '<ellipse cx="450" cy="245" rx="42" ry="14" fill="#475569"/><ellipse cx="450" cy="245" rx="34" ry="11" fill="#1e293b"/><ellipse cx="450" cy="245" rx="18" ry="5" fill="#0a0e1a"/><ellipse cx="482" cy="243" rx="4" ry="3" fill="#0a0e1a"/>', cockpit: '<path d="M 155 188 L 175 185 L 178 198 L 152 201 Z" fill="#0a0e1a"/><path d="M 185 185 L 205 183 L 208 196 L 182 198 Z" fill="#0a0e1a"/>', windowsFrom: 235, windowsTo: 620, windowsY: 195 } },
  { slug: 'airbus-a320', wiki: 'Airbus A320 family', name: 'Airbus A320', emoji: '🛬', country: '🇪🇺 Европа', short: 'Европейский конкурент Boeing 737', desc: 'Airbus A320 — семейство узкофюзеляжных самолётов, впервые применявшее электродистанционную систему управления (fly-by-wire). Один из самых популярных лайнеров мира. Модель A320neo с новыми двигателями стала бестселлером.', specs: [{ label: 'Длина', value: '37,6 м' }, { label: 'Размах крыла', value: '35,8 м' }, { label: 'Пассажиров', value: '150–180' }, { label: 'Дальность', value: '6 100 км' }, { label: 'Крейсерская скорость', value: '840 км/ч' }, { label: 'Первый полёт', value: '1987 г.' }], svgConfig: { body: 'M 120 210 Q 95 195 120 182 L 650 178 Q 685 176 705 182 L 720 192 Q 735 205 720 215 L 700 222 L 180 226 Q 145 226 120 210 Z', tail: 'M 655 180 L 680 100 L 710 100 L 700 180 Z', tailStripe: 'M 680 100 L 710 100 L 710 115 L 680 115 Z', hStab: 'M 675 188 L 730 183 L 730 193 L 675 198 Z', wing: 'M 370 180 L 510 180 L 570 252 L 430 252 Z', engines: '<ellipse cx="440" cy="247" rx="45" ry="15" fill="#475569"/><ellipse cx="440" cy="247" rx="36" ry="12" fill="#1e293b"/><ellipse cx="440" cy="247" rx="20" ry="6" fill="#0a0e1a"/><ellipse cx="474" cy="245" rx="4" ry="3" fill="#0a0e1a"/>', cockpit: '<path d="M 145 188 L 165 185 L 168 198 L 142 201 Z" fill="#0a0e1a"/><path d="M 175 185 L 195 183 L 198 196 L 172 198 Z" fill="#0a0e1a"/>', windowsFrom: 225, windowsTo: 630, windowsY: 194 } },
  { slug: 'boeing-777', wiki: 'Boeing 777', name: 'Boeing 777', emoji: '✈️', country: '🇺🇸 США', short: 'Дальнемагистральный широкофюзеляжный гигант', desc: 'Boeing 777 — широкофюзеляжный лайнер для дальних магистралей. Известен как «Triple Seven». Один из первых самолётов, полностью спроектированных с помощью компьютерного моделирования (CAD). Способен летать через океаны без посадок.', specs: [{ label: 'Длина', value: '63,7 м' }, { label: 'Размах крыла', value: '60,9 м' }, { label: 'Пассажиров', value: '350–396' }, { label: 'Дальность', value: '15 500 км' }, { label: 'Крейсерская скорость', value: '905 км/ч' }, { label: 'Первый полёт', value: '1994 г.' }], svgConfig: { body: 'M 110 215 Q 85 195 110 180 L 670 172 Q 710 170 730 178 L 750 192 Q 765 205 750 220 L 730 230 L 180 234 Q 145 234 110 215 Z', tail: 'M 675 174 L 705 90 L 735 90 L 725 174 Z', tailStripe: 'M 705 90 L 735 90 L 735 108 L 705 108 Z', hStab: 'M 695 185 L 755 178 L 755 190 L 695 197 Z', wing: 'M 360 175 L 500 175 L 570 260 L 415 260 Z', engines: '<ellipse cx="420" cy="255" rx="52" ry="18" fill="#475569"/><ellipse cx="420" cy="255" rx="42" ry="14" fill="#1e293b"/><ellipse cx="420" cy="255" rx="24" ry="7" fill="#0a0e1a"/><ellipse cx="460" cy="252" rx="5" ry="4" fill="#0a0e1a"/>', cockpit: '<path d="M 135 185 L 160 180 L 163 195 L 130 200 Z" fill="#0a0e1a"/><path d="M 170 180 L 195 177 L 198 192 L 167 195 Z" fill="#0a0e1a"/>', windowsFrom: 220, windowsTo: 640, windowsY: 190 } },
  { slug: 'ssj-100', wiki: 'Sukhoi Superjet 100', name: 'Sukhoi Superjet 100', emoji: '🛩️', country: '🇷🇺 Россия', short: 'Российский региональный лайнер нового поколения', desc: 'SSJ-100 — первый российский пассажирский самолёт, разработанный после распада СССР. Предназначен для региональных и ближнемагистральных линий. Оснащён французскими двигателями SaM146 и современной авионикой.', specs: [{ label: 'Длина', value: '29,9 м' }, { label: 'Размах крыла', value: '27,8 м' }, { label: 'Пассажиров', value: '87–108' }, { label: 'Дальность', value: '4 578 км' }, { label: 'Крейсерская скорость', value: '830 км/ч' }, { label: 'Первый полёт', value: '2008 г.' }], svgConfig: { body: 'M 160 205 Q 135 190 160 178 L 630 175 Q 660 173 680 179 L 695 189 Q 710 202 695 212 L 675 219 L 210 222 Q 175 222 160 205 Z', tail: 'M 635 177 L 660 108 L 685 108 L 680 177 Z', tailStripe: 'M 660 108 L 685 108 L 685 122 L 660 122 Z', hStab: 'M 655 185 L 705 180 L 705 190 L 655 195 Z', wing: 'M 390 177 L 500 177 L 545 245 L 425 245 Z', engines: '<ellipse cx="430" cy="240" rx="40" ry="13" fill="#475569"/><ellipse cx="430" cy="240" rx="32" ry="10" fill="#1e293b"/><ellipse cx="430" cy="240" rx="18" ry="5" fill="#0a0e1a"/><ellipse cx="460" cy="238" rx="4" ry="3" fill="#0a0e1a"/>', cockpit: '<path d="M 180 183 L 200 180 L 203 193 L 177 196 Z" fill="#0a0e1a"/><path d="M 210 180 L 230 178 L 233 191 L 207 193 Z" fill="#0a0e1a"/>', windowsFrom: 250, windowsTo: 610, windowsY: 190 } },
  { slug: 'concorde', wiki: 'Concorde', name: 'Concorde', emoji: '🚀', country: '🇬🇧🇫🇷 Британия/Франция', short: 'Сверхзвуковой пассажирский лайнер — легенда', desc: 'Concorde — единственный в мире сверхзвуковой пассажирский самолёт, находившийся в коммерческой эксплуатации (1976–2003). Летал со скоростью 2 Маха, пересекал Атлантику за 3,5 часа. Символ технологического прорыва XX века.', specs: [{ label: 'Длина', value: '61,7 м' }, { label: 'Размах крыла', value: '25,6 м' }, { label: 'Пассажиров', value: '92–128' }, { label: 'Дальность', value: '7 250 км' }, { label: 'Крейсерская скорость', value: '2 180 км/ч (2 Маха)' }, { label: 'Первый полёт', value: '1969 г.' }], svgConfig: { body: 'M 60 195 L 130 175 L 680 170 L 740 175 Q 760 195 740 215 L 680 220 L 150 222 L 100 210 Z', tail: 'M 700 172 L 725 100 L 750 100 L 745 172 Z', tailStripe: 'M 725 100 L 750 100 L 750 115 L 725 115 Z', hStab: 'M 710 182 L 765 175 L 765 187 L 710 192 Z', wing: 'M 400 175 L 340 285 L 660 285 Z', engines: '<ellipse cx="500" cy="245" rx="36" ry="12" fill="#475569"/><ellipse cx="500" cy="245" rx="28" ry="9" fill="#1e293b"/><ellipse cx="500" cy="245" rx="14" ry="4" fill="#0a0e1a"/><ellipse cx="560" cy="245" rx="36" ry="12" fill="#475569"/><ellipse cx="560" cy="245" rx="28" ry="9" fill="#1e293b"/><ellipse cx="560" cy="245" rx="14" ry="4" fill="#0a0e1a"/>', cockpit: '<path d="M 100 185 L 125 180 L 128 193 L 95 196 Z" fill="#0a0e1a"/>', windowsFrom: 190, windowsTo: 680, windowsY: 190 } },
  { slug: 'airbus-a380', wiki: 'Airbus A380', name: 'Airbus A380', emoji: '🌍', country: '🇪🇺 Европа', short: 'Крупнейший пассажирский авиалайнер в истории', desc: 'Airbus A380 — самый большой пассажирский самолёт в мире. Двухпалубный, способен перевозить до 850 пассажиров в плотной компоновке. Производился с 2005 по 2021 год.', specs: [{ label: 'Длина', value: '72,7 м' }, { label: 'Размах крыла', value: '79,8 м' }, { label: 'Пассажиров', value: '525–853' }, { label: 'Дальность', value: '15 200 км' }, { label: 'Крейсерская скорость', value: '900 км/ч' }, { label: 'Первый полёт', value: '2005 г.' }], svgConfig: { body: 'M 100 200 Q 70 195 100 175 L 680 165 Q 720 163 745 172 L 765 188 Q 780 205 765 222 L 745 232 L 175 238 Q 135 235 100 200 Z', tail: 'M 690 168 L 720 75 L 750 75 L 740 168 Z', tailStripe: 'M 720 75 L 750 75 L 750 95 L 720 95 Z', hStab: 'M 710 180 L 770 172 L 770 185 L 710 193 Z', wing: 'M 340 168 L 480 168 L 555 270 L 400 270 Z', engines: '<ellipse cx="400" cy="258" rx="46" ry="15" fill="#475569"/><ellipse cx="400" cy="258" rx="37" ry="12" fill="#1e293b"/><ellipse cx="400" cy="258" rx="21" ry="6" fill="#0a0e1a"/><ellipse cx="470" cy="258" rx="46" ry="15" fill="#475569"/><ellipse cx="470" cy="258" rx="37" ry="12" fill="#1e293b"/><ellipse cx="470" cy="258" rx="21" ry="6" fill="#0a0e1a"/>', cockpit: '<path d="M 130 185 L 155 180 L 158 195 L 125 200 Z" fill="#0a0e1a"/><path d="M 130 205 L 155 200 L 158 213 L 125 218 Z" fill="#0a0e1a"/>', windowsFrom: 210, windowsTo: 660, windowsY: 188, windows2From: 210, windows2To: 660, windows2Y: 210 } },
  { slug: 'boeing-747', wiki: 'Boeing 747', name: 'Boeing 747', emoji: '🛫', country: '🇺🇸 США', short: '«Джамбо Джет» — первый широкофюзеляжный лайнер', desc: 'Boeing 747 — легендарный широкофюзеляжный самолёт, получивший прозвище «Королева неба». Первый полёт совершил в 1969 году. Его характерный «горб» с верхней палубой стал символом массовой международной авиации.', specs: [{ label: 'Длина', value: '76,3 м' }, { label: 'Размах крыла', value: '68,4 м' }, { label: 'Пассажиров', value: '366–524' }, { label: 'Дальность', value: '14 800 км' }, { label: 'Крейсерская скорость', value: '900 км/ч' }, { label: 'Первый полёт', value: '1969 г.' }], svgConfig: { body: 'M 95 205 Q 70 195 95 178 L 680 168 Q 720 166 745 175 L 765 190 Q 780 205 765 222 L 745 232 L 170 236 Q 130 233 95 205 Z', tail: 'M 690 170 L 720 78 L 750 78 L 740 170 Z', tailStripe: 'M 720 78 L 750 78 L 750 98 L 720 98 Z', hStab: 'M 710 182 L 770 174 L 770 187 L 710 195 Z', wing: 'M 345 170 L 485 170 L 560 272 L 405 272 Z', engines: '<ellipse cx="395" cy="260" rx="40" ry="13" fill="#475569"/><ellipse cx="395" cy="260" rx="32" ry="10" fill="#1e293b"/><ellipse cx="395" cy="260" rx="18" ry="5" fill="#0a0e1a"/><ellipse cx="455" cy="260" rx="40" ry="13" fill="#475569"/><ellipse cx="455" cy="260" rx="32" ry="10" fill="#1e293b"/><ellipse cx="455" cy="260" rx="18" ry="5" fill="#0a0e1a"/><ellipse cx="515" cy="258" rx="40" ry="13" fill="#475569"/><ellipse cx="515" cy="258" rx="32" ry="10" fill="#1e293b"/><ellipse cx="515" cy="258" rx="18" ry="5" fill="#0a0e1a"/><ellipse cx="575" cy="256" rx="40" ry="13" fill="#475569"/><ellipse cx="575" cy="256" rx="32" ry="10" fill="#1e293b"/><ellipse cx="575" cy="256" rx="18" ry="5" fill="#0a0e1a"/>', cockpit: '<path d="M 130 182 L 160 176 L 163 192 L 122 198 Z" fill="#0a0e1a"/><path d="M 170 176 L 200 172 L 203 188 L 167 192 Z" fill="#0a0e1a"/>', windowsFrom: 215, windowsTo: 655, windowsY: 190 } },
  { slug: 'tu-144', wiki: 'Tupolev Tu-144', name: 'Ту-144', emoji: '⚡', country: '🇷🇺 СССР', short: 'Советский сверхзвуковой пассажирский лайнер', desc: 'Ту-144 — первый в мире сверхзвуковой пассажирский самолёт, поднявшийся в воздух (1968). Развивал скорость до 2 Махов. Летал на рейсах Москва — Алма-Ата, но из-за технических и экономических проблем эксплуатация была недолгой.', specs: [{ label: 'Длина', value: '65,7 м' }, { label: 'Размах крыла', value: '28,8 м' }, { label: 'Пассажиров', value: '140' }, { label: 'Дальность', value: '6 500 км' }, { label: 'Крейсерская скорость', value: '2 200 км/ч (2 Маха)' }, { label: 'Первый полёт', value: '1968 г.' }], svgConfig: { body: 'M 55 195 L 125 174 L 680 168 L 745 174 Q 762 195 745 215 L 680 220 L 145 224 L 95 210 Z', tail: 'M 700 170 L 725 98 L 752 98 L 746 170 Z', tailStripe: 'M 725 98 L 752 98 L 752 114 L 725 114 Z', hStab: 'M 712 180 L 768 174 L 768 186 L 712 192 Z', wing: 'M 400 172 L 335 288 L 665 288 Z', engines: '<ellipse cx="490" cy="246" rx="36" ry="12" fill="#475569"/><ellipse cx="490" cy="246" rx="28" ry="9" fill="#1e293b"/><ellipse cx="490" cy="246" rx="14" ry="4" fill="#0a0e1a"/><ellipse cx="555" cy="246" rx="36" ry="12" fill="#475569"/><ellipse cx="555" cy="246" rx="28" ry="9" fill="#1e293b"/><ellipse cx="555" cy="246" rx="14" ry="4" fill="#0a0e1a"/>', cockpit: '<path d="M 95 185 L 122 179 L 126 193 L 90 197 Z" fill="#0a0e1a"/>', windowsFrom: 185, windowsTo: 680, windowsY: 188 } },
  { slug: 'ms-21', wiki: 'Yakovlev MC-21', name: 'МС-21', emoji: '🛫', country: '🇷🇺 Россия', short: 'Новый российский узкофюзеляжный лайнер', desc: 'МС-21 — современный российский пассажирский самолёт среднемагистрального класса. Оснащается двигателями ПД-14 и композитным крылом. Призван составить конкуренцию Boeing 737 MAX и Airbus A320neo.', specs: [{ label: 'Длина', value: '42,2 м' }, { label: 'Размах крыла', value: '35,9 м' }, { label: 'Пассажиров', value: '163–211' }, { label: 'Дальность', value: '6 000 км' }, { label: 'Крейсерская скорость', value: '870 км/ч' }, { label: 'Первый полёт', value: '2017 г.' }], svgConfig: { body: 'M 130 208 Q 105 193 130 180 L 650 176 Q 685 174 705 180 L 720 190 Q 735 203 720 213 L 700 220 L 190 224 Q 155 224 130 208 Z', tail: 'M 655 178 L 680 102 L 710 102 L 700 178 Z', tailStripe: 'M 680 102 L 710 102 L 710 117 L 680 117 Z', hStab: 'M 675 186 L 730 181 L 730 191 L 675 196 Z', wing: 'M 380 178 L 520 178 L 580 250 L 440 250 Z', engines: '<ellipse cx="450" cy="245" rx="44" ry="14" fill="#475569"/><ellipse cx="450" cy="245" rx="35" ry="11" fill="#1e293b"/><ellipse cx="450" cy="245" rx="19" ry="5" fill="#0a0e1a"/><ellipse cx="483" cy="243" rx="4" ry="3" fill="#0a0e1a"/>', cockpit: '<path d="M 155 186 L 175 183 L 178 196 L 152 199 Z" fill="#0a0e1a"/><path d="M 185 183 L 205 181 L 208 194 L 182 196 Z" fill="#0a0e1a"/>', windowsFrom: 235, windowsTo: 625, windowsY: 193 } },
  { slug: 'cessna-172', wiki: 'Cessna 172', name: 'Cessna 172', emoji: '🛩️', country: '🇺🇸 США', short: 'Самый массовый учебный самолёт в истории', desc: 'Cessna 172 Skyhawk — лёгкий учебный самолёт с высокорасположенным крылом. Выпускается с 1956 года и является самым массовым самолётом в истории авиации. С него начинают обучение практически все будущие пилоты.', specs: [{ label: 'Длина', value: '8,3 м' }, { label: 'Размах крыла', value: '11,0 м' }, { label: 'Пассажиров', value: '4' }, { label: 'Дальность', value: '1 185 км' }, { label: 'Крейсерская скорость', value: '226 км/ч' }, { label: 'Первый полёт', value: '1955 г.' }], svgConfig: { body: 'M 260 215 Q 240 198 268 186 L 520 180 Q 560 179 580 190 L 606 204 L 606 214 L 584 222 L 300 226 Q 275 226 260 215 Z', tail: 'M 570 182 L 595 138 L 616 138 L 610 182 Z', tailStripe: 'M 595 138 L 616 138 L 616 150 L 595 150 Z', hStab: 'M 590 188 L 636 183 L 636 192 L 590 196 Z', wing: 'M 360 181 L 450 179 L 456 192 L 352 194 Z', engines: '<circle cx="262" cy="205" r="20" fill="#475569"/><circle cx="262" cy="205" r="14" fill="#1e293b"/><rect x="257" y="168" width="10" height="74" rx="5" fill="#334155"/>', cockpit: '<path d="M 320 190 L 355 188 L 360 205 L 315 207 Z" fill="#0a0e1a" opacity="0.85"/><path d="M 365 187 L 395 185 L 400 202 L 362 204 Z" fill="#0a0e1a" opacity="0.85"/>', windowsFrom: 470, windowsTo: 550, windowsY: 192, windowsStep: 16 } },
];

// ==================== SVG GENERATOR ====================
function generateWindows(from, to, y, step) {
  step = step || 22;
  let out = '';
  for (let x = from; x <= to; x += step) out += `<circle cx="${x}" cy="${y}" r="2.2"/>`;
  return out;
}

function makeAircraftSVG(ac, idSuffix) {
  idSuffix = idSuffix || '';
  const id = (n) => `${n}-${ac.slug}${idSuffix}`;
  const cfg = ac.svgConfig;
  const windows1 = generateWindows(cfg.windowsFrom, cfg.windowsTo, cfg.windowsY, cfg.windowsStep);
  const windows2 = cfg.windows2From ? generateWindows(cfg.windows2From, cfg.windows2To, cfg.windows2Y) : '';
  return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id('sky')}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e3a5f"/>
      </linearGradient>
      <linearGradient id="${id('body')}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
      <linearGradient id="${id('wing')}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0ea5e9"/>
      </linearGradient>
    </defs>
    <rect width="800" height="400" fill="url(#${id('sky')})"/>
    <g fill="#fff" opacity="0.5">
      <circle cx="80" cy="50" r="1"/><circle cx="200" cy="30" r="0.8"/>
      <circle cx="350" cy="20" r="0.6"/><circle cx="450" cy="45" r="1.1"/>
      <circle cx="550" cy="75" r="0.8"/><circle cx="650" cy="60" r="0.9"/>
      <circle cx="740" cy="30" r="0.7"/>
    </g>
    <ellipse cx="150" cy="340" rx="100" ry="20" fill="#fff" opacity="0.06"/>
    <ellipse cx="620" cy="360" rx="130" ry="25" fill="#fff" opacity="0.05"/>
    <path d="${cfg.body}" fill="url(#${id('body')})"/>
    <path d="${cfg.tail}" fill="url(#${id('wing')})"/>
    <path d="${cfg.tailStripe}" fill="#f59e0b"/>
    <path d="${cfg.hStab}" fill="url(#${id('wing')})"/>
    <path d="${cfg.wing}" fill="url(#${id('wing')})"/>
    ${cfg.engines}
    ${cfg.cockpit}
    <g fill="#0a0e1a" opacity="0.75">${windows1}${windows2}</g>
  </svg>`;
}

// ==================== WIKIPEDIA PHOTO LOADER (3-LEVEL FALLBACK) ====================
const photoCache = {};

async function getWikipediaPhoto(ac, size = 800) {
  const key = ac.wiki + '@' + size;
  if (photoCache[key] !== undefined) return photoCache[key];

  // 1) REST API summary
  try {
    const res = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' +
      encodeURIComponent(ac.wiki.replace(/ /g, '_')));
    if (res.ok) {
      const data = await res.json();
      const url = data.thumbnail?.source || data.originalimage?.source;
      if (url) { photoCache[key] = url; return url; }
    }
  } catch (e) { console.warn('[SkyLearn] REST failed:', ac.wiki, e); }

  // 2) Action API pageimages
  try {
    const params = new URLSearchParams({
      action: 'query', prop: 'pageimages', titles: ac.wiki,
      pithumbsize: size, format: 'json', origin: '*', redirects: 1
    });
    const res = await fetch('https://en.wikipedia.org/w/api.php?' + params.toString());
    if (res.ok) {
      const data = await res.json();
      const page = Object.values(data.query?.pages || {})[0];
      const url = page?.thumbnail?.source;
      if (url) { photoCache[key] = url; return url; }
    }
  } catch (e) { console.warn('[SkyLearn] Action API failed:', ac.wiki, e); }

  // 3) Commons search
  try {
    const params = new URLSearchParams({
      action: 'query', generator: 'search',
      gsrsearch: `filetype:bitmap ${ac.wiki}`,
      gsrnamespace: 6, gsrlimit: 3,
      prop: 'imageinfo', iiprop: 'url|size', iiurlwidth: size,
      format: 'json', origin: '*'
    });
    const res = await fetch('https://commons.wikimedia.org/w/api.php?' + params.toString());
    if (res.ok) {
      const data = await res.json();
      const pages = Object.values(data.query?.pages || {});
      for (const page of pages) {
        const info = page.imageinfo?.[0];
        if (info && (info.width || 0) >= 400) {
          photoCache[key] = info.thumburl || info.url;
          return photoCache[key];
        }
      }
    }
  } catch (e) { console.warn('[SkyLearn] Commons search failed:', ac.wiki, e); }

  photoCache[key] = null;
  return null;
}

function loadPhoto(imgEl, url, label) {
  if (!url) { console.info('[SkyLearn] Нет фото для:', label); return; }
  imgEl.onload = () => {
    imgEl.classList.add('loaded');
    console.info('[SkyLearn] Фото загружено:', label);
  };
  imgEl.onerror = () => {
    imgEl.classList.remove('loaded');
    console.warn('[SkyLearn] Фото НЕ загрузилось:', label, url);
  };
  imgEl.src = url;
}
