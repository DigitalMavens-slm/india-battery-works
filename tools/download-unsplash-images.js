/* Downloads the free Unsplash photos used across the site.
   All images are stored locally — the pages never hotlink Unsplash.
   Run: node tools/download-unsplash-images.js                         */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'assets', 'img');

/* Unsplash photo IDs (free Unsplash License only — no Unsplash+ images). */
const photo = {
  generatorInverters: '1780445392484-38a4852a1fd8',
  solarStorage:       '1780445392417-68b9dccc45f2',
  chargers:           '1662601286465-ce2cebef31ce',
  batteryPliers:      '1676337167752-2062c6ca7366',
  carBatteryWires:    '1765211003026-f7666ea3a948',
  carBatteryAlt:      '1677230017860-a8cc67785f0a',
  evEngine:           '1767990495521-95cceb571125',
  solarMono:          '1613665813446-82a78c468a1d',
  solarRooftop:       '1780445392792-556e5609c5ab',
  houseSolar:         '1730807908064-c087959dd52c',
  electricianPanel:   '1660330589693-99889d60181e',
  electricianTest:    '1758101755915-462eddc23f57',
  solarSky:           '1589276534126-adef63a95e05',
  bikeCharging:       '1646752999955-e7c82332d76e',
  evChargingCar:      '1744209177936-df83888f76a7',
  batteryRows:        '1742899273038-67ff67477663',
  serverRacks:        '1506399558188-acca6f8cbf41',
  garageCar:          '1681956961107-b0ba4261dbd4',
  solarDesert:        '1677273459827-e212995b079d',
  solarAerial:        '1770936994282-8811fb7129ac',
  eScooter:           '1640835527860-fddcfd8a2800',
  batteryPile:        '1681369226958-0575210262ba',
  carBatteryClose:    '1658152764378-a22d6676f938',
  evChargerOutdoor:   '1752830132482-def8649b6432',
  solarInstaller:     '1660330590022-9f4ff56b63f6'
};

/* [destination, photo id, width, height, imgix crop focus] */
const files = [
  // Hero + editorial
  ['hero-exide.jpg',                         photo.generatorInverters, 1920, 1080, 'entropy'],
  ['power-range.jpg',                        photo.batteryRows,        1400, 1000, 'entropy'],
  ['power-range-card.jpg',                   photo.solarStorage,       1000,  800, 'entropy'],
  ['brand-authorised.jpg',                   photo.electricianPanel,   1400, 1000, 'entropy'],

  // Product cards (shared with category tiles where noted)
  ['gallery/exide-inverter-range.jpg',       photo.batteryPile,         900,  700, 'entropy'],
  ['products/luminous-inverter-battery.webp',photo.batteryPliers,       900,  700, 'entropy'],
  ['products/amaron-inverter-battery.jpg',   photo.batteryRows,         900,  700, 'left'],
  ['products/exide-car-battery.jpg',         photo.carBatteryWires,     900,  700, 'entropy'],
  ['products/amaron-car-battery.jpg',        photo.carBatteryClose,     900,  700, 'entropy'],
  ['products/powerzone-commercial-battery.jpg', photo.carBatteryAlt,    900,  700, 'entropy'],
  ['products/amptek-ebike-battery.jpg',      photo.bikeCharging,        900,  700, 'entropy'],
  ['products/ipower-ebike-battery.jpg',      photo.eScooter,            900,  700, 'entropy'],
  ['products/eastman-solar-battery.webp',    photo.solarStorage,        900,  700, 'entropy'],
  ['products/eastman-solar-combo.webp',      photo.generatorInverters,  900,  700, 'right'],
  ['products/waaree-solar-panel.webp',       photo.solarMono,           900,  700, 'entropy'],
  ['gallery/waaree-solar.webp',              photo.solarRooftop,        900,  700, 'entropy'],
  ['products/microtek-home-inverter.jpg',    photo.generatorInverters,  900,  700, 'left'],
  ['products/eastman-solar-inverter.webp',   photo.houseSolar,          900,  700, 'entropy'],
  ['products/microtek-online-ups.jpg',       photo.serverRacks,         900,  700, 'entropy'],
  ['products/microtek-line-interactive-ups.jpg', photo.chargers,        900,  700, 'entropy'],
  ['products/battery-charger.jpg',           photo.chargers,            900,  700, 'left'],
  ['gallery/battery-charger.jpg',            photo.batteryPliers,       900,  700, 'right'],

  // Gallery
  ['gallery/exide-automotive.jpg',           photo.carBatteryWires,    1200,  800, 'left'],
  ['gallery/powerzone-battery.jpg',          photo.batteryRows,        1200,  800, 'right'],
  ['gallery/luminous-battery.webp',          photo.batteryPliers,      1200,  800, 'left'],
  ['gallery/amaron-battery.jpg',             photo.carBatteryClose,    1200,  800, 'right'],
  ['gallery/ipower-battery.jpg',             photo.bikeCharging,       1200,  800, 'right'],
  ['gallery/amptek-ebike.jpg',               photo.eScooter,           1200,  800, 'left'],
  ['gallery/eastman-inverter.webp',          photo.generatorInverters, 1200,  800, 'entropy'],
  ['gallery/eastman-battery.webp',           photo.solarStorage,       1200,  800, 'right'],
  ['gallery/microtek-ups.jpg',               photo.serverRacks,        1200,  800, 'entropy'],
  ['gallery/eastman-combo.webp',             photo.houseSolar,         1200,  800, 'left'],
  ['gallery/microtek-battery-banner.jpg',    photo.batteryPile,        1200,  800, 'entropy'],
  ['gallery/eastman-hero.webp',              photo.solarSky,           1200,  800, 'entropy'],
  ['gallery/solar-rooftop-2.jpg',            photo.solarRooftop,       1200,  800, 'entropy'],
  ['gallery/solar-farm.jpg',                 photo.solarDesert,        1200,  800, 'entropy'],
  ['gallery/solar-aerial.jpg',               photo.solarAerial,        1200,  800, 'entropy'],
  ['gallery/ev-charging.jpg',                photo.evChargerOutdoor,   1200,  800, 'entropy'],
  ['gallery/service-electrician.jpg',        photo.electricianTest,    1200,  800, 'entropy'],
  ['gallery/ev-engine.jpg',                  photo.evEngine,           1200,  800, 'entropy'],
  ['gallery/garage-service.jpg',             photo.garageCar,          1200,  800, 'entropy'],
  ['gallery/solar-installer.jpg',            photo.solarInstaller,     1200,  800, 'entropy']
];

function formatFor(name) {
  const ext = path.extname(name).toLowerCase();
  if (ext === '.webp') return 'webp';
  if (ext === '.png') return 'png';
  return 'jpg';
}

(async () => {
  let ok = 0;
  let failed = 0;
  for (const [name, id, w, h, crop] of files) {
    const dest = path.join(root, name);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const url = `https://images.unsplash.com/photo-${id}?fm=${formatFor(name)}&q=82&w=${w}&h=${h}&fit=crop&crop=${crop}`;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 1000) throw new Error('response too small');
      fs.writeFileSync(dest, buf);
      ok++;
      console.log(`OK   ${name} ${buf.length}`);
    } catch (err) {
      failed++;
      console.error(`FAIL ${name}: ${err.message}`);
    }
  }
  console.log(`\nDownloaded ${ok} images, ${failed} failed.`);
  process.exit(failed ? 1 : 0);
})();
