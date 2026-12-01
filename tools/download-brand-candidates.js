const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '_brand-candidates');
fs.mkdirSync(outDir, { recursive: true });

const files = [
  ['exide-hero-agmi.jpg', 'https://docs.exideindustries.com/images/inside-banner-exide-agmi-desktop.jpg'],
  ['exide-inverter-banner.jpg', 'https://www.exidecare.com/images/batteries-for-inverter_middle_banner2.jpg'],
  ['exide-inverter-range.jpg', 'https://www.exidecare.com/images/battery-range-2-inverter.jpg'],
  ['exide-auto-banner.jpg', 'https://docs.exideindustries.com/images/automotive-banner-desktop-141124.jpg'],
  ['exide-four-wheeler.jpg', 'https://docs.exideindustries.com/images/four-wheller-battery1.jpg'],
  ['amaron-banner.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/s3fs-public/banner/Tubular%20Batteries%20Web%20page%20banner.jpg'],
  ['amaron-short-front.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/styles/product_images/s3/inv-battery-front-image/Short%20Tubular%20Battery_Front%20side_1.jpg?itok=Nr5aS4Qj'],
  ['amaron-tall-front.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/s3fs-public/Product%20Images/tall-front%20%281%29%20%281%29_0.jpg'],
  ['amaron-short.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/s3fs-public/Product%20Images/short-front.jpg'],
  ['luminous-ampbox.webp', 'https://www.luminousindia.com/styles/webp_image/azblob/2026-05/cd54205e-b44d-4d3f-8c5d-114bdb37446a.png.webp'],
  ['luminous-redcharge.webp', 'https://www.luminousindia.com/styles/webp_image/azblob/2026-05/7d55cb0f-bef0-4f7e-9e25-60e676e0c37a.png.webp'],
  ['luminous-inverlast.webp', 'https://www.luminousindia.com/styles/webp_image/azblob/2026-05/49c802ec-f5e4-4c72-8ba8-f539618acb38.png.webp'],
  ['luminous-solar.webp', 'https://www.luminousindia.com/styles/webp_image/azblob/2026-05/3c363245-bc54-4d17-92d9-e3f0a1645cdf.png.webp'],
  ['powerzone-banner.webp', 'https://www.powerzoneworld.com/wp-content/uploads/2025/04/inverter-desktop-banner.webp'],
  ['powerzone-battery.jpg', 'https://www.powerzoneworld.com/wp-content/uploads/2025/04/inverter-battery.jpg'],
  ['powerzone-battery2.jpg', 'https://www.powerzoneworld.com/wp-content/uploads/2025/04/powerzone-battery.jpg'],
  ['amptek-inverter-banner.webp', 'https://amptekindia.com/wp-content/uploads/2026/09/inverter-page-1-1024x362.webp'],
  ['amptek-inverter-cluster.webp', 'https://amptekindia.com/wp-content/uploads/2026/08/Inverter-cluster-1024x820.webp'],
  ['amptek-ebike-battery.png', 'https://amptekindia.com/wp-content/uploads/2026/03/ev-batteries-lithium-1024x693.png'],
  ['ipower-banner.webp', 'https://ipowerbatteries.in/wp-content/uploads/2025/03/Shop-product-banner-1.webp'],
  ['ipower-inverter-ess.png', 'https://ipowerbatteries.in/wp-content/uploads/2026/05/inverter-ess.png'],
  ['ipower-battery.png', 'https://ipowerbatteries.in/wp-content/uploads/2026/04/51.230.png'],
  ['ipower-ipib.png', 'https://ipowerbatteries.in/wp-content/uploads/2026/05/ipib12150.png'],
  ['microtek-battery-banner.jpg', 'https://cms.microtek.in/upload/product_subcategory/Web-Banner--TT-Battery----Microtek--1--1786974801536.jpg'],
  ['microtek-ups-banner.jpg', 'https://cms.microtek.in/upload/product_subcategory/Web-Banner-Inverters----Microtek--2--1786617595604.jpg'],
  ['microtek-dura-long.jpg', 'https://cms.microtek.in/upload/product_series/Dura-Long---Microtek-1780856687684.jpg'],
  ['microtek-dura-strong.jpg', 'https://cms.microtek.in/upload/product_series/Dura-Strong---Microtek-1781108981166.jpg'],
  ['eastman-hero.webp', 'https://eastmanpowersolutions.in/images/header/Inverter%20Batteries-compressed.webp'],
  ['eastman-battery.webp', 'https://eastmanpowersolutions.in/images/inverter-batteries-compressed.webp'],
  ['eastman-home-inverter.webp', 'https://eastmanpowersolutions.in/images/home-inverter-compressed.webp'],
  ['eastman-combo.webp', 'https://eastmanpowersolutions.in/images/lithtec-complete-combo-compressed.webp'],
  ['eastman-regular.webp', 'https://eastmanpowersolutions.in/images/battery-regular-series-compressed.webp'],
  ['waaree-earth.webp', 'https://www.waaree.com/upload/media/earth_solar_1748325218.webp']
];

(async () => {
  for (const [name, url] of files) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(path.join(outDir, name), buf);
      console.log(`${name} ${buf.length}`);
    } catch (err) {
      console.error(`FAILED ${name}: ${err.message}`);
    }
  }
})();
