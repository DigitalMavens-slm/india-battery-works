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

const cta = `
    <section class="cta-band">
      <div class="container cta-inner">
        <div class="cta-copy">
          <p class="eyebrow">Need help choosing?</p>
          <h2>Get the right power solution for your need.</h2>
          <p>Tell us what you need and we’ll recommend the right product with clear pricing and support.</p>
        </div>
        <div class="cta-actions">
          <a href="contact.html" class="btn btn-primary">Get a quote</a>
          <a href="https://wa.me/919500721007" class="btn btn-ghost-light" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </section>`;
/* ---------------- ABOUT ---------------- */
const aboutBody = pageHero('About Us', 'A Salem power solutions business built on trust, practical advice and dependable service since 1948.') + `

    <section class="section">
      <div class="container split">
        <div class="split-media reveal">
          <img src="assets/img/power-range.jpg" alt="Photo placeholder — add a battery range image">
        </div>
        <div class="split-content reveal">
          <p class="eyebrow">Our story</p>
          <h2 class="section-title">Built on trust. Focused on power.</h2>
          <p>India Battery Works began in 1948, when Mr. A. Mohamed Sheriff opened one of South India's early battery dealerships. What started as a small shop grew into a trusted name for batteries and power backup across Salem and nearby districts.</p>
          <p>Over the decades, we expanded from batteries into complete power solutions — inverters, UPS systems, solar products and e-bike batteries — while keeping the same values: honest advice, genuine products and dependable service.</p>
          <p>Today, the legacy is carried forward by the next generation, Mohammed Arshat and Mohammed Talha, with a continued focus on helping customers choose the right solution for their home, vehicle or business.</p>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">What we stand for</p>
          <h2 class="section-title">Simple values, consistent service.</h2>
          <p class="section-sub">The reason customers come back is simple — we recommend what fits, sell genuine products, and support them after the sale.</p>
        </div>
        <div class="grid-3">
          <div class="card reveal">
            <div class="card-icon">${icons.check}</div>
            <h3>Honest guidance</h3>
            <p>We recommend the right product for your load and usage, not the most expensive one.</p>
          </div>
          <div class="card reveal">
            <div class="card-icon">${icons.check}</div>
            <h3>Genuine brands</h3>
            <p>Every product we sell is sourced through authorised channels and backed by manufacturer warranty.</p>
          </div>
          <div class="card reveal">
            <div class="card-icon">${icons.check}</div>
            <h3>Long-term support</h3>
            <p>From installation to service and warranty help, we stay available when customers need us.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Milestones</p>
          <h2 class="section-title">A legacy that keeps growing.</h2>
        </div>
        <div class="process-grid">
          <div class="process-step reveal">
            <div class="process-num">1948</div>
            <h3>Founded in Salem</h3>
            <p>Mr. A. Mohamed Sheriff starts India Battery Works, serving local customers with quality batteries.</p>
          </div>
          <div class="process-step reveal">
            <div class="process-num">1990s</div>
            <h3>Growing with the city</h3>
            <p>The business expands its range and becomes a trusted name for power backup in Salem.</p>
          </div>
          <div class="process-step reveal">
            <div class="process-num">2000s</div>
            <h3>Complete power solutions</h3>
            <p>Inverters, UPS systems, automotive and solar products are added to serve every power need.</p>
          </div>
          <div class="process-step reveal">
            <div class="process-num">Today</div>
            <h3>Next generation</h3>
            <p>Mohammed Arshat and Mohammed Talha carry the legacy forward with modern products and the same values.</p>
          </div>
        </div>
      </div>
    </section>
` + cta;
/* ---------------- PRODUCTS ---------------- */
const products = [
  ['inverter', 'gallery/exide-inverter-range.jpg', 'Inverter Battery', 'Exide', 'Reliable tubular battery designed for long backup and everyday home use.', 'Popular'],
  ['inverter', 'products/luminous-inverter-battery.jpg', 'Inverter Battery', 'Luminous', 'Tall tubular battery built for consistent performance during power cuts.', ''],
  ['inverter', 'products/amaron-inverter-battery.jpg', 'Inverter Battery', 'Amaron', 'Low-maintenance inverter battery with dependable backup.', ''],
  ['automotive', 'products/exide-car-battery.jpg', 'Car Battery', 'Exide', 'High cranking power and long life for cars and SUVs.', 'Bestseller'],
  ['automotive', 'products/amaron-car-battery.jpg', 'Car Battery', 'Amaron', 'Durable automotive battery designed for reliable starts.', ''],
  ['automotive', 'products/powerzone-commercial-battery.jpg', 'Commercial Vehicle Battery', 'Powerzone', 'Heavy-duty battery for commercial vehicles and demanding use.', ''],
  ['ebike', 'products/amptek-ebike-battery.jpg', 'E-Bike Battery', 'Amptek', 'Efficient lithium battery pack for electric two-wheelers.', ''],
  ['ebike', 'products/ipower-ebike-battery.jpg', 'E-Bike Battery', 'iPower', 'Reliable e-bike battery built for daily commuting.', ''],
  ['solar-battery', 'products/eastman-solar-battery.jpg', 'Solar Battery', 'Eastman', 'Deep-cycle solar battery made for regular charge and discharge.', ''],
  ['solar-battery', 'products/eastman-solar-combo.jpg', 'Solar Combo', 'Eastman', 'Matched battery and inverter combo for home solar setups.', ''],
  ['solar-panel', 'products/waaree-solar-panel.jpg', 'Solar Panel', 'Waaree', 'High-efficiency solar panel for residential and commercial installations.', ''],
  ['solar-panel', 'gallery/waaree-solar.jpg', 'Rooftop Solar Panel', 'Waaree', 'Durable rooftop panel designed for Indian weather conditions.', ''],
  ['inverter-machine', 'products/microtek-home-inverter.jpg', 'Home Inverter', 'Microtek', 'Pure sine wave inverter for safe, stable home power backup.', ''],
  ['inverter-machine', 'products/eastman-solar-inverter.jpg', 'Solar Inverter', 'Eastman', 'Solar-ready inverter for efficient energy conversion.', ''],
  ['ups', 'products/microtek-online-ups.jpg', 'Online UPS', 'Microtek', 'Clean, uninterrupted power for offices and sensitive equipment.', ''],
  ['ups', 'products/microtek-line-interactive-ups.jpg', 'Line Interactive UPS', 'Microtek', 'Compact UPS protection for computers and small office setups.', ''],
  ['charger', 'products/battery-charger.jpg', 'Battery Charger', 'Generic', 'Smart charger for safe and efficient battery charging.', ''],
  ['charger', 'gallery/battery-charger.jpg', 'Chargers & Accessories', 'Assorted', 'Chargers, cables and accessories for installation and maintenance.', '']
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

const productsBody = pageHero('Products', 'Batteries, inverters, UPS systems and solar products from trusted brands — with the right guidance for your need.') + `

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Our range</p>
          <h2 class="section-title">Find the right product.</h2>
          <p class="section-sub">Browse by category or ask us for a recommendation based on your load, usage and budget.</p>
        </div>

        <div class="filter-tabs reveal" aria-label="Product filters">
          ${tabsHtml}
        </div>

        <div class="product-grid">
          ${cardsHtml}
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Not sure what to buy?</p>
          <h2 class="section-title">We’ll help you choose.</h2>
          <p class="section-sub">Share your requirement — home backup, vehicle, shop, office or solar — and we’ll recommend the right capacity and brand.</p>
        </div>
        <div class="grid-3">
          <div class="card reveal"><div class="card-icon">${icons.check}</div><h3>Right sizing</h3><p>We match battery and inverter capacity to your actual load and backup needs.</p></div>
          <div class="card reveal"><div class="card-icon">${icons.check}</div><h3>Genuine brands</h3><p>Authorised products with manufacturer warranty and proper billing.</p></div>
          <div class="card reveal"><div class="card-icon">${icons.check}</div><h3>Installation support</h3><p>Delivery, installation and after-sales help available across Salem.</p></div>
        </div>
      </div>
    </section>
` + cta;
/* ---------------- SERVICES ---------------- */
const servicesBody = pageHero('Services', 'Sales, installation and support — practical help before and after you buy.') + `

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">What we do</p>
          <h2 class="section-title">Complete power support.</h2>
          <p class="section-sub">We don’t just sell products. We help you choose the right one, install it properly, and keep it running.</p>
        </div>

        <div class="grid-3">
          <div class="card service-card reveal">
            <div class="service-num">01</div>
            <h3>Battery &amp; inverter sales</h3>
            <p>Genuine products from leading brands for home, vehicle, commercial and solar use.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">02</div>
            <h3>Installation</h3>
            <p>Safe installation of inverters, UPS systems, batteries and solar setups by experienced technicians.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">03</div>
            <h3>Site assessment</h3>
            <p>We check your load requirement and recommend the right capacity before you buy.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">04</div>
            <h3>Battery replacement</h3>
            <p>Quick replacement for vehicle and inverter batteries with proper fitment and testing.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">05</div>
            <h3>Warranty support</h3>
            <p>Help with warranty claims and manufacturer coordination when you need service.</p>
          </div>
          <div class="card service-card reveal">
            <div class="service-num">06</div>
            <h3>Solar consultation</h3>
            <p>Practical guidance on solar panels, batteries and inverters for homes and businesses.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">How it works</p>
          <h2 class="section-title">A simple, clear process.</h2>
        </div>
        <div class="process-grid">
          <div class="process-step reveal"><div class="process-num">1</div><h3>Enquire</h3><p>Call, WhatsApp or visit us with your requirement.</p></div>
          <div class="process-step reveal"><div class="process-num">2</div><h3>Get the right recommendation</h3><p>We suggest the right product based on your need and budget.</p></div>
          <div class="process-step reveal"><div class="process-num">3</div><h3>Delivery &amp; installation</h3><p>We deliver and install with proper setup and safety checks.</p></div>
          <div class="process-step reveal"><div class="process-num">4</div><h3>After-sales support</h3><p>We’re available for service, maintenance and warranty help.</p></div>
        </div>
      </div>
    </section>
` + cta;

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

const brandsBody = pageHero('Brands', 'We deal with trusted battery, inverter, UPS and solar brands — genuine products with manufacturer warranty.') + `

    <section class="section">
      <div class="container">
        <div class="section-head center reveal">
          <p class="eyebrow">Authorised dealer</p>
          <h2 class="section-title">Brands you can trust.</h2>
          <p class="section-sub">We source products through proper channels so you get genuine quality, warranty support and the right model for your requirement.</p>
        </div>
        <div class="brand-grid">
          ${brandCards}
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container split">
        <div class="split-content reveal">
          <p class="eyebrow">Why authorised matters</p>
          <h2 class="section-title">Genuine products. Real support.</h2>
          <p>Buying from an authorised dealer means you get the right product, valid warranty, and support when you need it. We help you choose the model that fits your load, usage and budget.</p>
          <ul class="check-list">
            <li>${icons.check}<span>Manufacturer warranty and genuine billing</span></li>
            <li>${icons.check}<span>Correct model and capacity recommendation</span></li>
            <li>${icons.check}<span>Installation and after-sales assistance</span></li>
          </ul>
          <a href="contact.html" class="btn btn-primary">Ask for a recommendation</a>
        </div>
        <div class="split-media reveal">
          <img src="assets/img/brand-authorised.jpg" alt="Photo placeholder — add an authorised service image" loading="lazy">
        </div>
      </div>
    </section>
` + cta;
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

const galleryBody = pageHero('Gallery', 'A look at our products, installations and power solutions. Replace these placeholders with your own photos anytime.') + `

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Our work &amp; products</p>
          <h2 class="section-title">Photos from the field.</h2>
          <p class="section-sub">Product displays, installations and service moments. Tap any photo to view it larger.</p>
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
    </div>
` + cta;

/* ---------------- CONTACT ---------------- */
const contactBody = pageHero('Contact Us', 'Call, WhatsApp or send a message. We’ll help you find the right power solution.') + `

    <section class="section">
      <div class="container contact-grid">
        <div class="contact-details reveal">
          <div>
            <p class="eyebrow">Get in touch</p>
            <h2 class="section-title">We’re here to help.</h2>
            <p class="section-sub">Visit our store, give us a call, or send your requirement. We’ll respond with the right recommendation.</p>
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
          <p>Share your requirement and we’ll get back to you.</p>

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
              <textarea id="message" name="message" rows="5" required placeholder="Tell us what you need..."></textarea>
              <div class="error-text">Please enter your message.</div>
            </div>

            <button type="submit" class="btn btn-primary">Send enquiry ${icons.arrow}</button>
            <p class="form-note">This form opens WhatsApp with your message so you can send it directly to us.</p>
          </form>
        </div>
      </div>
    </section>
` + cta;
const pages = [
  { file: 'about.html', navLabel: 'About', title: 'About Us | India Battery Works, Salem', description: 'Learn about India Battery Works — a trusted Salem battery and power solutions dealer since 1948.', body: aboutBody },
  { file: 'products.html', navLabel: 'Products', title: 'Products | India Battery Works, Salem', description: 'Explore inverter batteries, automotive batteries, solar products, inverters, UPS systems and chargers at India Battery Works, Salem.', body: productsBody },
  { file: 'services.html', navLabel: 'Services', title: 'Services | India Battery Works, Salem', description: 'Battery sales, inverter and UPS installation, site assessment, replacement and after-sales support in Salem.', body: servicesBody },
  { file: 'brands.html', navLabel: 'Brands', title: 'Brands | India Battery Works, Salem', description: 'Authorised dealer for Exide, Amaron, Luminous, SF Sonic, Eastman, Okaya, Waaree and more in Salem.', body: brandsBody },
  { file: 'gallery.html', navLabel: 'Gallery', title: 'Gallery | India Battery Works, Salem', description: 'Photos of products, installations and power solutions from India Battery Works, Salem.', body: galleryBody },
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
