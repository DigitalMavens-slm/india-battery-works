/* Generates inner pages from index.html's shared header/footer.
   Run: node tools/generate-pages.js */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const start = index.indexOf('<main id="content">');
const end = index.indexOf('</main>', start);
if (start === -1 || end === -1) throw new Error('Could not find <main id="content"> in index.html');

const shellBefore = index.slice(0, start);
const shellAfter = index.slice(end + '</main>'.length);

function page(opts) {
  let before = shellBefore
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${opts.title}</title>`)
    .replace(/<meta name="description" content="[\s\S]*?">/, `<meta name="description" content="${opts.description}">`)
    .replace('<li class="active"><a href="index.html">Home</a></li>', '<li><a href="index.html">Home</a></li>');

  // Set active nav link
  const activeOld = `<li><a href="${opts.file}">${opts.navLabel}</a></li>`;
  const activeNew = `<li class="active"><a href="${opts.file}">${opts.navLabel}</a></li>`;
  if (before.includes(activeOld)) {
    before = before.replace(activeOld, activeNew);
  } else {
    // handle Products dropdown parent case if needed
    before = before.replace(`<li><a href="${opts.file}">${opts.navLabel} `, `<li class="active"><a href="${opts.file}">${opts.navLabel} `);
  }

  return before + '<main id="content">\n' + opts.body + '\n  </main>' + shellAfter;
}

const icons = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.7"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.09 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.09 10a16 16 0 0 0 5.91 5.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>'
};

const pageHero = (title, sub) => `
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb"><a href="index.html">Home</a><span>/</span><span>${title}</span></div>
        <h1>${title}</h1>
        <p>${sub}</p>
      </div>
    </section>`;

/* ---------------- ABOUT ---------------- */
const aboutBody = pageHero('About Us', 'Serving Salem since 1948 with batteries, inverters and power backup systems.') + `

    <section class="section">
      <div class="container split">
        <div class="split-media reveal">
          <img src="assets/img/power-range.jpg" alt="Photo placeholder — add a battery range image">
        </div>
        <div class="split-content reveal">
          <p class="eyebrow">Our story</p>
          <h2 class="section-title">Three generations in the power business.</h2>
          <p>India Battery Works was established in 1948 by Mr. A. Mohamed Sheriff, among the earliest battery dealerships in South India. From a single store, the business grew across Salem and the surrounding districts.</p>
          <p>The range expanded with the market. Inverters, UPS systems, solar modules, e-bike battery packs and complete power backup systems now sit alongside the original automotive and inverter battery lines.</p>
          <p>The business is now led by the third generation, Mohammed Arshat and Mohammed Talha, who continue to serve homeowners, motorists and commercial customers across the region.</p>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">What we stand for</p>
          <h2 class="section-title">Principles that govern every sale.</h2>
          <p class="section-sub">Customers return because we size systems correctly, supply only genuine stock and stay accountable after the invoice.</p>
        </div>
        <div class="grid-3">
          <div class="card reveal">
            <div class="card-icon">${icons.check}</div>
            <h3>Impartial recommendations</h3>
            <p>We match capacity and model to measured load and usage, not to the highest price point.</p>
          </div>
          <div class="card reveal">
            <div class="card-icon">${icons.check}</div>
            <h3>Authorised stock</h3>
            <p>All products are sourced through authorised distribution and carry full manufacturer warranty.</p>
          </div>
          <div class="card reveal">
            <div class="card-icon">${icons.check}</div>
            <h3>Accountable service</h3>
            <p>Installation, warranty processing and after-sales support remain with our team, not a third party.</p>
          </div>
        </div>
      </div>
    </section>
`;
/* ---------------- PRODUCTS ---------------- */
const products = [
  ['inverter', 'gallery/exide-inverter-range.jpg', 'Inverter Battery', 'Exide', 'Tubular battery engineered for extended backup and daily charge cycles.', 'Popular'],
  ['inverter', 'products/luminous-inverter-battery.jpg', 'Inverter Battery', 'Luminous', 'Tall tubular construction for stable output during long outages.', ''],
  ['inverter', 'products/amaron-inverter-battery.jpg', 'Inverter Battery', 'Amaron', 'Low-maintenance battery with predictable backup for home use.', ''],
  ['automotive', 'products/exide-car-battery.jpg', 'Car Battery', 'Exide', 'High cranking output and extended service life for cars and SUVs.', 'Bestseller'],
  ['automotive', 'products/amaron-car-battery.jpg', 'Car Battery', 'Amaron', 'Sealed automotive battery built for consistent cold starts.', ''],
  ['automotive', 'products/powerzone-commercial-battery.jpg', 'Commercial Vehicle Battery', 'Powerzone', 'Heavy-duty plate design for trucks and high-vibration duty.', ''],
  ['ebike', 'products/amptek-ebike-battery.jpg', 'E-Bike Battery', 'Amptek', 'Lithium pack for electric two-wheelers with stable range.', ''],
  ['ebike', 'products/ipower-ebike-battery.jpg', 'E-Bike Battery', 'iPower', 'Commuter-grade e-bike pack rated for daily charging cycles.', ''],
  ['solar-battery', 'products/eastman-solar-battery.jpg', 'Solar Battery', 'Eastman', 'Deep-cycle battery rated for daily solar charge and discharge.', ''],
  ['solar-battery', 'products/eastman-solar-combo.jpg', 'Solar Combo', 'Eastman', 'Matched battery and inverter set for small home solar systems.', ''],
  ['solar-panel', 'products/waaree-solar-panel.jpg', 'Solar Panel', 'Waaree', 'High-efficiency module for residential and commercial rooftops.', ''],
  ['solar-panel', 'gallery/waaree-solar.jpg', 'Rooftop Solar Panel', 'Waaree', 'Rooftop module built for high-temperature Indian conditions.', ''],
  ['inverter-machine', 'products/microtek-home-inverter.jpg', 'Home Inverter', 'Microtek', 'Pure sine wave output for appliances and sensitive electronics.', ''],
  ['inverter-machine', 'products/eastman-solar-inverter.jpg', 'Solar Inverter', 'Eastman', 'Solar-ready inverter with high conversion efficiency.', ''],
  ['ups', 'products/microtek-online-ups.jpg', 'Online UPS', 'Microtek', 'Continuous, conditioned power for servers and medical equipment.', ''],
  ['ups', 'products/microtek-line-interactive-ups.jpg', 'Line Interactive UPS', 'Microtek', 'Compact line-interactive protection for workstations and small offices.', ''],
  ['charger', 'products/battery-charger.jpg', 'Battery Charger', 'Generic', 'Microprocessor charger with staged charging control.', ''],
  ['charger', 'gallery/battery-charger.jpg', 'Chargers & Accessories', 'Assorted', 'Cabling, connectors and maintenance accessories for installations.', '']
];

const categoryLabel = {
  inverter: 'Inverter Batteries',
  automotive: 'Automotive Batteries',
  ebike: 'E-Bike Batteries',
  'solar-battery': 'Solar Batteries',
  'solar-panel': 'Solar Panels',
  'inverter-machine': 'Inverters',
  ups: 'UPS Systems',
  charger: 'Chargers & Accessories'
};

const filterTabs = [
  ['all', 'All products'],
  ['inverter', 'Inverter Batteries'],
  ['automotive', 'Automotive'],
  ['ebike', 'E-Bike'],
  ['solar-battery', 'Solar Batteries'],
  ['solar-panel', 'Solar Panels'],
  ['inverter-machine', 'Inverters'],
  ['ups', 'UPS'],
  ['charger', 'Chargers']
];

const tabsHtml = filterTabs.map((t, i) => `<button class="filter-tab${i === 0 ? ' active' : ''}" data-filter="${t[0]}">${t[1]}</button>`).join('\n          ');

const seenCats = new Set();
const cardsHtml = products.map(p => {
  const [cat, img, name, brand, desc, badge] = p;
  const anchor = seenCats.has(cat) ? '' : (seenCats.add(cat), ` id="${cat}"`);
  return `
          <article class="product-card reveal" data-category="${cat}"${anchor}>
            <div class="product-media">
              <img src="assets/img/${img}" alt="Photo placeholder — ${name.toLowerCase()}" loading="lazy">
              ${badge ? `<span class="product-badge">${badge}</span>` : ''}
            </div>
            <div class="product-body">
              <p class="product-brand">${brand}</p>
              <h3>${name}</h3>
              <p>${desc}</p>
              <a href="https://wa.me/919500721007?text=${encodeURIComponent(`Hi, I'm interested in ${brand} ${name}. Please share details.`)}" class="btn btn-outline" target="_blank" rel="noopener">Enquire on WhatsApp</a>
            </div>
          </article>`;
}).join('');

const productsBody = pageHero('Products', 'Inverter and automotive batteries, solar modules, inverters and UPS systems from authorised manufacturers.') + `

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Our range</p>
          <h2 class="section-title">Choose by category.</h2>
          <p class="section-sub">Filter the catalogue by category, or share your load and usage and we will specify the correct model.</p>
        </div>

        <div class="filter-tabs reveal" aria-label="Product filters">
          ${tabsHtml}
        </div>

        <div class="product-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>
`;
/* ---------------- SERVICES ---------------- */
const servicesBody = pageHero('Services', 'Specification, installation, warranty support and maintenance for every product we sell.') + `

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">What we do</p>
          <h2 class="section-title">Support from specification to service.</h2>
          <p class="section-sub">Every engagement covers assessment, supply, installation and after-sales support, handled by our own team.</p>
        </div>

        <div class="grid-3">
          <div class="card service-card reveal">
            <div class="service-num">01</div>
            <h3>Supply of batteries and inverters</h3>
            <p>Authorised stock for domestic, automotive, commercial and solar applications.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">02</div>
            <h3>Installation</h3>
            <p>Inverters, UPS systems, batteries and solar arrays installed to manufacturer specification.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">03</div>
            <h3>Site assessment</h3>
            <p>On-site load measurement and capacity calculation before any purchase commitment.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">04</div>
            <h3>Battery replacement</h3>
            <p>Vehicle and inverter batteries replaced with correct fitment and post-install testing.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">05</div>
            <h3>Warranty support</h3>
            <p>Warranty claims filed and tracked with the manufacturer on your behalf.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">06</div>
            <h3>Solar consultation</h3>
            <p>System sizing, subsidy guidance and payback estimates for rooftop solar.</p>
          </div>
        </div>
      </div>
    </section>
`;

/* ---------------- BRANDS ---------------- */
const brandList = [
  ['Exide', 'exide.png'],
  ['Amaron', 'amaron.png'],
  ['Luminous', 'luminous.png'],
  ['SF Sonic', 'sf.png'],
  ['Eastman', 'eastman.png'],
  ['Okaya', 'okaya.png'],
  ['Waaree', 'waaree.png'],
  ['AMS', 'ams.png'],
  ['Amaze', 'amaze.png'],
  ['Elak', 'elak.png'],
  ['GVC', 'gvc.png'],
  ['Oxygen', 'oxygen.png'],
  ['Thimson', 'thimson.png']
];

const brandCards = brandList.map(([name, file]) => `
          <div class="brand-tile reveal"><img src="assets/img/brands/${file}" alt="${name}" loading="lazy"></div>`).join('');

const brandsBody = pageHero('Brands', 'Authorised distribution for battery, inverter, UPS and solar manufacturers.') + `

    <section class="section">
      <div class="container">
        <div class="section-head center reveal">
          <p class="eyebrow">Authorised dealer</p>
          <h2 class="section-title">Authorised brands, genuine stock.</h2>
          <p class="section-sub">Products are procured through official channels, so every unit carries valid warranty and technical support.</p>
        </div>
        <div class="brand-grid">
          ${brandCards}
        </div>
      </div>
    </section>
`;
/* ---------------- GALLERY ---------------- */
const galleryImages = [
  ['gallery/exide-inverter-range.jpg', 'Inverter battery range'],
  ['gallery/exide-automotive.jpg', 'Automotive battery'],
  ['gallery/powerzone-battery.jpg', 'Power backup batteries'],
  ['gallery/luminous-battery.jpg', 'Battery installation'],
  ['gallery/amaron-battery.jpg', 'Automotive battery'],
  ['gallery/ipower-battery.jpg', 'E-bike battery'],
  ['gallery/amptek-ebike.jpg', 'E-bike charging'],
  ['gallery/waaree-solar.jpg', 'Rooftop solar installation'],
  ['gallery/eastman-inverter.jpg', 'Inverter installation'],
  ['gallery/eastman-battery.jpg', 'Solar battery system'],
  ['gallery/microtek-ups.jpg', 'UPS installation'],
  ['gallery/eastman-combo.jpg', 'Solar combo system'],
  ['gallery/battery-charger.jpg', 'Battery chargers and accessories'],
  ['gallery/microtek-battery-banner.jpg', 'Battery range'],
  ['gallery/eastman-hero.jpg', 'Solar panels'],
  ['gallery/solar-rooftop-2.jpg', 'Residential rooftop solar'],
  ['gallery/solar-farm.jpg', 'Solar installation'],
  ['gallery/solar-aerial.jpg', 'Solar panel array'],
  ['gallery/ev-charging.jpg', 'EV charging'],
  ['gallery/service-electrician.jpg', 'Service and installation'],
  ['gallery/ev-engine.jpg', 'Electric vehicle power'],
  ['gallery/garage-service.jpg', 'Vehicle battery service'],
  ['gallery/solar-installer.jpg', 'Solar panel installation']
];

const galleryItems = galleryImages.map(([src, alt]) => `
          <button class="gallery-item reveal" aria-label="Open image: ${alt}">
            <img src="assets/img/${src}" alt="Photo placeholder — ${alt.toLowerCase()}" loading="lazy">
          </button>`).join('');

const galleryBody = pageHero('Gallery', 'Products, installations and service work completed across Salem.') + `

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Our work &amp; products</p>
          <h2 class="section-title">Products and installations.</h2>
          <p class="section-sub">Showroom displays, completed installations and service work. Select any image to view it at full size.</p>
        </div>

        <div class="gallery-grid" id="galleryGrid">
          ${galleryItems}
        </div>
      </div>
    </section>

    <div class="lightbox" id="lightbox" aria-hidden="true">
      <button class="lightbox-close" id="lightboxClose" aria-label="Close">&times;</button>
      <button class="lightbox-prev" id="lightboxPrev" aria-label="Previous image">&#8249;</button>
      <img id="lightboxImg" src="assets/img/${galleryImages[0][0]}" alt="Gallery image">
      <button class="lightbox-next" id="lightboxNext" aria-label="Next image">&#8250;</button>
    </div>`;

/* ---------------- CONTACT ---------------- */
const contactBody = pageHero('Contact Us', 'Call, message or visit our Meyyanur showroom. We respond to enquiries during business hours.') + `

    <section class="section">
      <div class="container contact-grid">
        <div class="contact-details reveal">
          <div>
            <p class="eyebrow">Get in touch</p>
            <h2 class="section-title">Talk to our team.</h2>
            <p class="section-sub">Share your load requirement, vehicle model or site details and we will reply with a specification and price.</p>
          </div>

          <div class="contact-block">
            <h3>Address</h3>
            <p>569, Meyyanur Main Rd,<br>Opposite Gokulam Hospital,<br>Meyyanur, Salem, Tamil Nadu 636004</p>
          </div>

          <div class="contact-block">
            <h3>Phone / WhatsApp</h3>
            <p><a href="tel:+919500721007">+91 95007 21007</a></p>
          </div>

          <div class="contact-block">
            <h3>Email</h3>
            <p><a href="mailto:info@apexpowerhouse.com">info@apexpowerhouse.com</a></p>
          </div>

          <div class="contact-block">
            <h3>Business hours</h3>
            <p>Monday – Saturday: 9:00 AM – 7:00 PM<br>Sunday: Closed</p>
          </div>

          <div class="contact-map">
            <iframe title="India Battery Works location" src="https://www.google.com/maps?q=569%2C%20Meyyanur%20Main%20Rd%2C%20Opposite%20Gokulam%20Hospital%2C%20Meyyanur%2C%20Salem%2C%20Tamil%20Nadu%20636004&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>

        <div class="form-card reveal">
          <h2>Send an enquiry</h2>
          <p>Include your load, vehicle model or site details for a faster response.</p>

          <div class="form-success" id="formSuccess" role="status" aria-live="polite">
            Thank you. Your WhatsApp message window has been opened with your enquiry details.
          </div>

          <form id="contactForm" novalidate>
            <div class="form-row">
              <div class="form-group">
                <label for="name">Full name <span class="req">*</span></label>
                <input type="text" id="name" name="name" autocomplete="name" required>
                <div class="error-text">Please enter your name.</div>
              </div>
              <div class="form-group">
                <label for="phone">Phone number <span class="req">*</span></label>
                <input type="tel" id="phone" name="phone" autocomplete="tel" required>
                <div class="error-text">Please enter a valid phone number.</div>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="email">Email (optional)</label>
                <input type="email" id="email" name="email" autocomplete="email">
                <div class="error-text">Please enter a valid email address.</div>
              </div>
              <div class="form-group">
                <label for="product">Product / service</label>
                <select id="product" name="product">
                  <option value="">Select an option</option>
                  <option>Inverter Battery</option>
                  <option>Automotive Battery</option>
                  <option>E-Bike Battery</option>
                  <option>Solar Battery / Panel</option>
                  <option>Inverter</option>
                  <option>UPS System</option>
                  <option>Installation / Service</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="message">Message <span class="req">*</span></label>
              <textarea id="message" name="message" rows="5" required placeholder="Describe your requirement, load or vehicle model..."></textarea>
              <div class="error-text">Please enter your message.</div>
            </div>

            <button type="submit" class="btn btn-primary">Send enquiry ${icons.arrow}</button>
            <p class="form-note">This form opens WhatsApp with your message so you can send it directly to us.</p>
          </form>
        </div>
      </div>
    </section>`;
const pages = [
  { file: 'about.html', navLabel: 'About', title: 'About Us | India Battery Works, Salem', description: 'India Battery Works has supplied batteries, inverters and power backup systems in Salem since 1948. The story, values and people behind the business.', body: aboutBody },
  { file: 'products.html', navLabel: 'Products', title: 'Products | India Battery Works, Salem', description: 'Browse inverter and automotive batteries, solar modules, inverters, UPS systems and chargers from authorised brands at India Battery Works, Salem.', body: productsBody },
  { file: 'services.html', navLabel: 'Services', title: 'Services | India Battery Works, Salem', description: 'Load assessment, supply, installation, battery replacement, warranty support and solar consultation from India Battery Works, Salem.', body: servicesBody },
  { file: 'brands.html', navLabel: 'Brands', title: 'Brands | India Battery Works, Salem', description: 'Authorised dealer in Salem for Exide, Amaron, Luminous, SF Sonic, Eastman, Okaya, Waaree and other battery and power brands.', body: brandsBody },
  { file: 'gallery.html', navLabel: 'Gallery', title: 'Gallery | India Battery Works, Salem', description: 'Showroom products, completed installations and service work from India Battery Works, Salem.', body: galleryBody },
  { file: 'contact.html', navLabel: 'Contact', title: 'Contact Us | India Battery Works, Salem', description: 'Contact India Battery Works in Salem for batteries, inverters, UPS systems and solar solutions. Call, WhatsApp or send an enquiry.', body: contactBody }
];

for (const p of pages) {
  let html = page(p);
  // Special case: Products nav item contains SVG and has has-dropdown class
  if (p.file === 'products.html') {
    html = html.replace(
      '<li class="has-dropdown">\n          <a href="products.html">Products ',
      '<li class="has-dropdown active">\n          <a href="products.html">Products '
    );
  }
  html = html.replace(/[ \t]+$/gm, '');
  fs.writeFileSync(path.join(root, p.file), html, 'utf8');
  console.log(`Generated ${p.file}`);
}
