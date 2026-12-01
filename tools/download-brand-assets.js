/* Downloads the official brand images used by the site.
   The client has confirmed rights to use these brand website images.
   Run: node tools/download-brand-assets.js                         */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'assets', 'img');

const files = [
  // Hero / editorial
  ['hero-exide.jpg', 'https://docs.exideindustries.com/images/inside-banner-exide-agmi-desktop.jpg'],
  ['power-range.jpg', 'https://www.exidecare.com/images/batteries-for-inverter_middle_banner2.jpg'],
  ['power-range-card.jpg', 'https://www.exidecare.com/images/battery-range-2-inverter.jpg'],

  // Product thumbnails
  ['products/exide-inverter-battery.png', 'https://www.exidecare.com/images/exide-invatubular.png'],
  ['products/luminous-inverter-battery.webp', 'https://www.luminousindia.com/static/edge/public/styles/webp_image/azblob/2026-05/49c802ec-f5e4-4c72-8ba8-f539618acb38.png.webp'],
  ['products/amaron-inverter-battery.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/styles/product_images/s3/inv-battery-front-image/Short%20Tubular%20Battery_Front%20side_1.jpg?itok=Nr5aS4Qj'],
  ['products/exide-car-battery.jpg', 'https://docs.exideindustries.com/images/products-banner-four-wheeler.jpg'],
  ['products/amaron-car-battery.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/s3fs-public/banner/Tubular%20Batteries%20Web%20page%20banner.jpg'],
  ['products/powerzone-commercial-battery.jpg', 'https://www.powerzoneworld.com/wp-content/uploads/2025/04/inverter-battery.jpg'],
  ['products/amptek-ebike-battery.png', 'https://amptekindia.com/wp-content/uploads/2026/03/ev-batteries-lithium-1024x693.png'],
  ['products/ipower-ebike-battery.png', 'https://ipowerbatteries.in/wp-content/uploads/2026/04/51.230.png'],
  ['products/eastman-solar-battery.webp', 'https://eastmanpowersolutions.in/images/battery-regular-series-compressed.webp'],
  ['products/eastman-solar-combo.webp', 'https://eastmanpowersolutions.in/images/lithtec-complete-combo-compressed.webp'],
  ['products/waaree-solar-panel.webp', 'https://www.waaree.com/upload/media/earth_solar_1748325218.webp'],
  ['products/microtek-home-inverter.jpg', 'https://cms.microtek.in/upload/product_subcategory/Web-Banner-Inverters----Microtek--2--1786617595604.jpg'],
  ['products/eastman-solar-inverter.webp', 'https://eastmanpowersolutions.in/images/home-inverter-compressed.webp'],
  ['products/microtek-online-ups.png', 'https://cms.microtek.in/upload/product_subcategory/Online-UPS-new-1721657504684.png'],
  ['products/microtek-line-interactive-ups.png', 'https://cms.microtek.in/upload/product_subcategory/Line-Interactive-UPS-new-1722150259441.png'],

  // Gallery / supporting imagery
  ['gallery/exide-inverter-range.jpg', 'https://www.exidecare.com/images/battery-range-2-inverter.jpg'],
  ['gallery/exide-automotive.jpg', 'https://docs.exideindustries.com/images/automotive-banner-desktop-141124.jpg'],
  ['gallery/exide-battery-range.jpg', 'https://www.exidecare.com/images/batteries-for-inverter_middle_banner3.jpg'],
  ['gallery/luminous-battery.webp', 'https://www.luminousindia.com/static/edge/public/styles/webp_image/azblob/2026-05/71e9ae79-1ae8-406c-af84-6ab5ae2adc63.png.webp'],
  ['gallery/amaron-battery.jpg', 'https://amaron-prod-images.s3.ap-south-1.amazonaws.com/s3fs-public/Product%20Images/tall-front%20%281%29%20%281%29_0.jpg'],
  ['gallery/powerzone-battery.jpg', 'https://www.powerzoneworld.com/wp-content/uploads/2025/04/powerzone-battery.jpg'],
  ['gallery/ipower-battery.png', 'https://ipowerbatteries.in/wp-content/uploads/2026/05/ipib12150.png'],
  ['gallery/amptek-ebike.png', 'https://amptekindia.com/wp-content/uploads/2026/03/ev-batteries-lithium-1024x693.png'],
  ['gallery/waaree-solar.webp', 'https://www.waaree.com/upload/media/earth_solar_1748325218.webp'],
  ['gallery/eastman-inverter.webp', 'https://eastmanpowersolutions.in/images/home-inverter-compressed.webp'],
  ['gallery/eastman-battery.webp', 'https://eastmanpowersolutions.in/images/battery-regular-series-compressed.webp'],
  ['gallery/microtek-ups.jpg', 'https://cms.microtek.in/upload/product_category/Website-Banner-OnlineUPS-Complete-Range---Microtek-1755903342397.jpg'],
  ['gallery/eastman-combo.webp', 'https://eastmanpowersolutions.in/images/lithtec-complete-combo-compressed.webp'],
  ['gallery/microtek-battery-banner.jpg', 'https://cms.microtek.in/upload/product_subcategory/Web-Banner--TT-Battery----Microtek--1--1786974801536.jpg'],
  ['gallery/eastman-hero.webp', 'https://eastmanpowersolutions.in/images/header/Inverter%20Batteries-compressed.webp']
];

(async () => {
  for (const [name, url] of files) {
    const dest = path.join(root, name);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(dest, buf);
      console.log(`${name} ${buf.length}`);
    } catch (err) {
      console.error(`FAILED ${name}: ${err.message}`);
    }
  }
})();
