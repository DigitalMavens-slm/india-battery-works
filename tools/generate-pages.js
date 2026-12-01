/* Generates the inner pages from index.html's shared header/footer.
   Run: node tools/generate-pages.js   */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const start = index.indexOf('<main id="content">');
const end = index.indexOf('</main>', start);
const shellBefore = index.slice(0, start);
const shellAfter = index.slice(end + '</main>'.length);

function page(opts) {
  let before = shellBefore
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${opts.title}</title>`)
    .replace(/<meta name="description" content="[\s\S]*?">/, `<meta name="description" content="${opts.description}">`)
    .replace('<li class="active"><a href="index.html">Home</a></li>', '<li><a href="index.html">Home</a></li>');

  const activeOld = `<li><a href="${opts.file}">${opts.navLabel}</a></li>`;
  const activeNew = `<li class="active"><a href="${opts.file}">${opts.navLabel}</a></li>`;
  before = before.replace(activeOld, activeNew);

  return before + '<main id="content">\n' + opts.body + '\n  </main>' + shellAfter;
}

const icon = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m20 6-11 11-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>'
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
        <div><h2>Have a Power Requirement?</h2><p>Our team is ready to help you find the right solution — at the right price.</p></div>
        <div class="cta-actions">
          <a href="https://wa.me/919500721007?text=Hi%2C%20I%20need%20a%20power%20solution" class="btn btn-amber" target="_blank" rel="noopener">WhatsApp Chat</a>
          <a href="contact.html" class="btn btn-light">Contact Us ${icon.arrow}</a>
        </div>
      </div>
    </section>`;

/* ---------------- ABOUT ---------------- */
const aboutBody = pageHero('About Us', 'A legacy of trust, power and progress since 1948 — one of South India’s first battery dealers and Salem’s exclusive Exide battery partner.') + `

    <section class="section">
      <div class="container split">
        <div class="split-visual reveal">
          <img src="assets/img/power-range.jpg" alt="Photo placeholder — add a battery range image">
          <div class="split-badge"><strong>1948</strong><span>Since</span></div>
        </div>
        <div class="split-content reveal">
          <span class="eyebrow">Our Story</span>
          <h2>A Legacy of Trust, Power &amp; Progress</h2>
          <p>The story of India Battery Works begins in 1948, when Mr. A. Mohamed Sheriff opened one of the first battery shops in Tamil Nadu — originally trading as India Battery House and becoming one of the earliest battery dealerships in South India. With strong technical knowledge and a clear vision, he laid the foundation for a business that would go on to serve generations of customers in and around Salem.</p>
          <p>From selling basic batteries in the early days to offering complete power backup solutions today, we have grown with the times without ever losing the trust of the people. Our range now covers inverters and inverter batteries, UPS systems and installation, automotive and e-bike batteries, solar batteries and panels, and battery chargers.</p>
          <p>Today, the legacy continues with <strong>Mohammed Arshat</strong> and <strong>Mohammed Talha</strong>, who carry it forward with the same values of honesty, a customer-first approach and quality service. Whether you need the best inverter for your house, UPS installation in Salem, or want to switch to solar energy, our team is ready to help.</p>
          <p>As the exclusive Exide battery partner for Salem district and a trusted dealer for Eastman, PowerZone, Microtek, Luminous, UTL and more, we are proud to be known as one of the most trusted battery and inverter distributors &amp; dealers in Salem.</p>
          <a href="contact.html" class="btn btn-primary">Talk to Our Team ${icon.arrow}</a>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">Our Journey</span><h2 class="section-title">Milestones That Made Us</h2><p class="section-sub">From one small counter in 1948 to a trusted name across Salem and beyond.</p></div>
        <div class="features-grid">
          <div class="process-step reveal"><span class="step-no">48</span><div><h3>1948 — The Beginning</h3><p>Founded by Mr. A. Mohamed Sheriff as one of South India’s first battery dealerships.</p></div></div>
          <div class="process-step reveal"><span class="step-no">01</span><div><h3>Generations of Trust</h3><p>Served generations of families, businesses and institutions across Tamil Nadu.</p></div></div>
          <div class="process-step reveal"><span class="step-no">02</span><div><h3>Growing with the Times</h3><p>Expanded from basic batteries into inverters, UPS, solar and e-bike power solutions.</p></div></div>
          <div class="process-step reveal"><span class="step-no">03</span><div><h3>Trusted Brand Partnerships</h3><p>Became the exclusive Exide battery partner for Salem district, alongside other leading brands.</p></div></div>
          <div class="process-step reveal"><span class="step-no">04</span><div><h3>The Next Generation</h3><p>Mohammed Arshat and Mohammed Talha continue the family legacy today.</p></div></div>
          <div class="process-step reveal"><span class="step-no">→</span><div><h3>Tomorrow — Powering Progress</h3><p>Growing our solar and clean-energy offerings for homes and businesses across Salem.</p></div></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">What Drives Us</span><h2 class="section-title">Our Core Values</h2></div>
        <div class="features-grid">
          <div class="feature reveal"><div class="feature-icon">${icon.check}</div><div><h3>Legacy of Trust</h3><p>Seventy-five years of keeping our word and earning our customers’ confidence.</p></div></div>
          <div class="feature reveal"><div class="feature-icon">${icon.check}</div><div><h3>Quality Always</h3><p>Only genuine, warranty-backed products from trusted manufacturers.</p></div></div>
          <div class="feature reveal"><div class="feature-icon">${icon.check}</div><div><h3>Customer First</h3><p>Honest advice and the right solution for your need — never upselling.</p></div></div>
          <div class="feature reveal"><div class="feature-icon">${icon.check}</div><div><h3>Deep Expertise</h3><p>Decades of hands-on knowledge across every category we sell.</p></div></div>
          <div class="feature reveal"><div class="feature-icon">${icon.check}</div><div><h3>Responsiveness</h3><p>Fast quotes, faster delivery and support when it matters most.</p></div></div>
          <div class="feature reveal"><div class="feature-icon">${icon.check}</div><div><h3>Community</h3><p>Proud to be a Salem family business serving local families and enterprises.</p></div></div>
        </div>
      </div>
    </section>

    <section class="stats-band">
      <div class="container stats-grid">
        <div class="stat-item reveal"><strong data-count="75" data-suffix="+">0</strong><span>Years of Legacy</span></div>
        <div class="stat-item reveal"><strong data-count="15" data-suffix="+">0</strong><span>Brand Partnerships</span></div>
        <div class="stat-item reveal"><strong data-count="10" data-suffix="K+">0</strong><span>Customers Served</span></div>
        <div class="stat-item reveal"><strong data-count="40" data-suffix="+">0</strong><span>Service Locations</span></div>
      </div>
    </section>
` + cta;

/* ---------------- PRODUCTS ---------------- */
/* [category, image, name, brand, description, badge, image alt text] */
const products = [
  ['inverter', 'gallery/exide-inverter-range.jpg', 'Inverter Battery', 'Exide', 'Exide Invatubular tall tubular battery with high cyclic life for homes and small offices.', 'Best Seller', 'Assorted inverter batteries arranged on a workbench'],
  ['inverter', 'products/luminous-inverter-battery.jpg', 'Inverter Battery', 'Luminous', 'Luminous Inverlast tubular battery delivering reliable backup during outages.', '', 'Battery being tested with pliers in a workshop'],
  ['inverter', 'products/amaron-inverter-battery.jpg', 'Inverter Battery', 'Amaron', 'Factory-charged short tubular battery with excellent recovery and long life.', '', 'Rows of lead-acid batteries with red and blue terminals'],
  ['automotive', 'products/exide-car-battery.jpg', 'Car Battery', 'Exide', 'High cranking power and long life for passenger cars and SUVs.', 'Popular', 'Car battery with jumper cables connected'],
  ['automotive', 'products/amaron-car-battery.jpg', 'Car Battery', 'Amaron', 'Amaron automotive battery range with dependable starting power.', '', 'Close-up of a car battery'],
  ['automotive', 'products/powerzone-commercial-battery.jpg', 'Commercial Battery', 'Powerzone', 'Heavy-duty battery built for commercial vehicles and generators.', '', 'Automotive battery with cables attached'],
  ['ebike', 'products/amptek-ebike-battery.jpg', 'E-Bike Battery Pack', 'Amptek', 'High-density lithium pack with smart BMS and fast charging.', 'New', 'Electric bike being charged'],
  ['ebike', 'products/ipower-ebike-battery.jpg', 'E-Bike Battery Pack', 'Ipower', 'Long-range lithium battery pack for electric scooters and bicycles.', '', 'Electric scooter parked outdoors'],
  ['solar-battery', 'products/eastman-solar-battery.jpg', 'Solar Battery', 'Eastman', 'Low-maintenance tubular battery ideal for home solar systems.', 'Best Seller', 'Wall-mounted solar power and energy storage system'],
  ['solar-battery', 'products/eastman-solar-combo.jpg', 'Solar Battery Combo', 'Eastman', 'LithTec battery and inverter combo designed for daily solar cycles.', '', 'Power inverter beside a generator'],
  ['solar-panel', 'products/waaree-solar-panel.jpg', 'Monocrystalline Panel', 'Waaree', 'High-efficiency Waaree module with excellent low-light performance.', 'Popular', 'Solar panels seen in black and white'],
  ['solar-panel', 'gallery/waaree-solar.jpg', 'Solar Panel Installation', 'Waaree', 'Durable, weather-resistant panels for residential rooftops.', '', 'Solar panels installed on a tiled residential roof'],
  ['inverter-machine', 'products/microtek-home-inverter.jpg', 'Home Inverter', 'Microtek', 'Pure sine wave inverter with voltage regulation and smart display.', '', 'Wall-mounted power inverters beside a generator'],
  ['inverter-machine', 'products/eastman-solar-inverter.jpg', 'Solar Inverter', 'Eastman', 'MPPT-based solar inverter for maximum energy harvest.', 'New', 'House with solar panels on the roof'],
  ['ups', 'products/microtek-online-ups.jpg', 'Online UPS', 'Microtek', 'Double-conversion protection for servers and sensitive electronics.', '', 'Server racks in a data centre'],
  ['ups', 'products/microtek-line-interactive-ups.jpg', 'Line-Interactive UPS', 'Microtek', 'Compact backup for desktops, routers and point-of-sale systems.', '', 'White power adapters and electronic devices'],
  ['charger', 'products/battery-charger.jpg', 'Battery Charger', 'India Battery Works', 'Automatic smart charger with multi-stage charging and safety cut-off.', '', 'White charging adapters and electronic devices'],
  ['charger', 'gallery/battery-charger.jpg', 'Battery Accessories', 'Assorted', 'Terminals, cables, indicators and other installation accessories.', '', 'Battery terminals and tools on a workbench']
];

let productCards = '';
products.forEach((p, i) => {
  const anchor = ['inverter','automotive','ebike','solar-battery','solar-panel','inverter-machine','ups','charger'].includes(p[0]) && products.findIndex(x => x[0] === p[0]) === i
    ? `<span id="${p[0]}"></span>` : '';
  productCards += `
          <div class="product-card reveal" data-category="${p[0]}">${anchor}
            <div class="product-thumb"><img src="assets/img/${p[1]}" alt="Photo placeholder — add ${p[2]} image" loading="lazy"><span class="product-tag" ${p[5] ? '' : 'style="display:none"'}>${p[5]}</span></div>
            <div class="product-body">
              <div class="product-brand">${p[3]}</div>
              <h3>${p[2]}</h3>
              <p>${p[4]}</p>
              <a href="contact.html?enquiry=${p[2]}" class="btn btn-outline">Enquire Now</a>
            </div>
          </div>`;
});

const productsBody = pageHero('Our Products', 'Explore our complete range of batteries, inverters, solar equipment and power backup systems from India\'s leading brands.') + `

    <section class="section">
      <div class="container">
        <div class="filter-tabs reveal">
          <button class="filter-tab active" data-filter="all">All Products</button>
          <button class="filter-tab" data-filter="inverter">Inverter Batteries</button>
          <button class="filter-tab" data-filter="automotive">Automotive</button>
          <button class="filter-tab" data-filter="ebike">E-Bike</button>
          <button class="filter-tab" data-filter="solar-battery">Solar Batteries</button>
          <button class="filter-tab" data-filter="solar-panel">Solar Panels</button>
          <button class="filter-tab" data-filter="inverter-machine">Inverters</button>
          <button class="filter-tab" data-filter="ups">UPS Systems</button>
          <button class="filter-tab" data-filter="charger">Chargers</button>
        </div>
        <div class="product-grid">${productCards}
        </div>
        <div class="text-center" style="margin-top:38px">
          <p style="color:var(--muted);margin-bottom:16px">Can't find what you're looking for? We source products on request.</p>
          <a href="contact.html" class="btn btn-primary">Ask Our Experts ${icon.arrow}</a>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">Buying Guide</span><h2 class="section-title">Choosing the Right Battery</h2><p class="section-sub">A few quick answers to the questions we hear most often.</p></div>
        <div class="accordion">
          <div class="acc-item reveal"><button class="acc-header">What size inverter battery do I need?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>It depends on your load (watts of appliances) and required backup time. Share your usage details with our team and we'll calculate the right battery capacity (Ah) and inverter rating for you — free of cost.</p></div></div>
          <div class="acc-item reveal"><button class="acc-header">How long does an inverter battery last?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>A well-maintained tubular inverter battery typically lasts 4–6 years. Regular water topping, clean terminals and avoiding deep discharges will help it last longer.</p></div></div>
          <div class="acc-item reveal"><button class="acc-header">Do you provide installation and warranty support?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>Yes. Every product we sell comes with the manufacturer's warranty, and our technicians provide professional installation. We also offer annual maintenance contracts (AMC) for long-term peace of mind.</p></div></div>
          <div class="acc-item reveal"><button class="acc-header">Are the products genuine?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>Absolutely. We are an authorised dealer for all the brands we stock, and every product comes with proper billing and warranty documentation.</p></div></div>
        </div>
      </div>
    </section>
` + cta;

/* ---------------- SERVICES ---------------- */
const servicesBody = pageHero('Our Services', 'From selection and installation to maintenance and replacement — we support your power systems for their entire life.') + `

    <section class="section">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">What We Do</span><h2 class="section-title">Complete Power Care</h2><p class="section-sub">Our trained technicians and service vehicles are ready to assist you across Salem and beyond.</p></div>
        <div class="service-grid">
          <div class="service-card reveal"><span class="service-num">01</span><div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a1 1 0 0 0 0-1.4l-1.6-1.6a1 1 0 0 0-1.4 0l-3.8 3.8z"/><path d="m17 10-5 5m-4-4L3 16l4 4 5-5"/></svg></div><h3>Battery Installation</h3><p>Safe, tidy installation of inverter, automotive and solar batteries with proper testing.</p></div>
          <div class="service-card reveal"><span class="service-num">02</span><div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4m0 12v4M4.9 4.9l2.8 2.8m8.6 8.6 2.8 2.8M2 12h4m12 0h4M4.9 19.1l2.8-2.8m8.6-8.6 2.8-2.8"/><circle cx="12" cy="12" r="3"/></svg></div><h3>AMC Contracts</h3><p>Scheduled check-ups, water topping and servicing to keep your backup system ready.</p></div>
          <div class="service-card reveal"><span class="service-num">03</span><div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 3h13v13H1zM14 8h4l4 4v4h-8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div><h3>Fast Delivery</h3><p>Same-day delivery within Salem and prompt service across nearby towns.</p></div>
          <div class="service-card reveal"><span class="service-num">04</span><div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div><h3>Solar Site Inspection</h3><p>Roof assessment, shadow analysis and system sizing before any solar installation.</p></div>
          <div class="service-card reveal"><span class="service-num">05</span><div class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8"/><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-3"/></svg></div><h3>AMC for Solar</h3><p>Panel cleaning, inverter health checks and performance monitoring for solar plants.</p></div>
          <div class="service-card reveal"><span class="service-num">06</span><div class="service-icon">${icon.phone}</div><h3>Free Consultation</h3><p>Not sure what to buy? Our experts assess your needs and suggest the best-fit solution.</p></div>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">How It Works</span><h2 class="section-title">Our Service Process</h2></div>
        <div style="max-width:760px;margin:0 auto">
          <div class="process-step reveal"><span class="step-no">1</span><div><h3>Share Your Requirement</h3><p>Call, WhatsApp or fill in our enquiry form with your location and power needs.</p></div></div>
          <div class="process-step reveal"><span class="step-no">2</span><div><h3>Site Assessment &amp; Quote</h3><p>We evaluate your load/site conditions and share a transparent, no-obligation quote.</p></div></div>
          <div class="process-step reveal"><span class="step-no">3</span><div><h3>Delivery &amp; Installation</h3><p>Genuine products delivered and installed by our trained technicians.</p></div></div>
          <div class="process-step reveal"><span class="step-no">4</span><div><h3>Testing &amp; Handover</h3><p>Complete performance testing, warranty documentation and a quick user walkthrough.</p></div></div>
          <div class="process-step reveal"><span class="step-no">5</span><div><h3>Ongoing Support</h3><p>AMC, servicing and replacement support for the full life of your system.</p></div></div>
        </div>
      </div>
    </section>
` + cta;

/* ---------------- BRANDS ---------------- */
const brandNames = [
  ['EXIDE','Power Backup','exide.png'],['AMARON','Automotive','amaron.png'],['LUMINOUS','Inverters &amp; Solar','luminous.png'],['MICROTEK','UPS &amp; Inverters',''],
  ['EASTMAN','Batteries &amp; Solar','eastman.png'],['UTL','Solar Solutions',''],['POWERZONE','Batteries',''],['OKAYA','Power Backup','okaya.png'],
  ['AMS','Batteries','ams.png'],['WAAREE','Solar Panels','waaree.png'],['AMAZE','Solar','amaze.png'],['SF','Automotive','sf.png'],
  ['OXYGEN','Energy','oxygen.png'],['GVC','Batteries','gvc.png'],['THIMSON','Batteries','thimson.png'],['ELAK','Batteries','elak.png'],
  ['AMPTEK','E-Bike',''],['IPOWER','E-Bike','']
];
let brandTiles = '';
brandNames.forEach(b => {
  const mark = b[2]
    ? `<img src="assets/img/brands/${b[2]}" alt="${b[0]} logo">`
    : `${b[0]}`;
  brandTiles += `\n          <div class="brand-tile reveal">${mark}<span>${b[1]}</span></div>`;
});

const brandsBody = pageHero('Brands We Deal With', 'We are authorised dealers and distributors for India\'s most trusted names in batteries, power backup and renewable energy.') + `

    <section class="section">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">Our Partners</span><h2 class="section-title">Only Genuine. Only Trusted.</h2><p class="section-sub">Every brand we stock is carefully chosen for quality, reliability and dependable after-sales support — including our exclusive Exide battery partnership for Salem district. All products come with valid manufacturer warranty.</p></div>
        <div class="brands-grid">${brandTiles}
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container split">
        <div class="split-content reveal">
          <span class="eyebrow">Authorised Dealer</span>
          <h2>Why Buying From an Authorised Dealer Matters</h2>
          <ul class="check-list">
            <li>${icon.check}<span>100% genuine products with proper invoices and warranty cards.</span></li>
            <li>${icon.check}<span>Full manufacturer warranty — no doubts at claim time.</span></li>
            <li>${icon.check}<span>Access to the latest models and technical support.</span></li>
            <li>${icon.check}<span>Expert guidance to pick the right product for your application.</span></li>
          </ul>
          <a href="products.html" class="btn btn-primary">Browse Products ${icon.arrow}</a>
        </div>
        <div class="split-visual reveal"><img src="assets/img/brand-authorised.jpg" alt="Photo placeholder — add an authorised service image"></div>
      </div>
    </section>
` + cta;

/* ---------------- GALLERY ---------------- */
const shots = [
  ['gallery/exide-inverter-range.jpg','Assorted inverter batteries on a workbench'],
  ['gallery/exide-automotive.jpg','Car battery with jumper cables connected'],
  ['gallery/powerzone-battery.jpg','Rows of lead-acid batteries with red and blue terminals'],
  ['gallery/luminous-battery.jpg','Battery terminals being tested with pliers'],
  ['gallery/amaron-battery.jpg','Close-up of a car battery'],
  ['gallery/ipower-battery.jpg','Electric bike being charged'],
  ['gallery/amptek-ebike.jpg','Electric scooter parked outdoors'],
  ['gallery/waaree-solar.jpg','Solar panels installed on a tiled roof'],
  ['gallery/eastman-inverter.jpg','Wall-mounted power inverters and generator'],
  ['gallery/eastman-battery.jpg','Wall-mounted solar energy storage system'],
  ['gallery/microtek-ups.jpg','Server racks protected by UPS systems'],
  ['gallery/eastman-combo.jpg','Residential home with rooftop solar panels'],
  ['gallery/battery-charger.jpg','Charging adapters and electronic devices'],
  ['gallery/microtek-battery-banner.jpg','A collection of batteries ready for installation'],
  ['gallery/eastman-hero.jpg','Solar panels under a blue sky'],
  ['gallery/solar-rooftop-2.jpg','Solar panels fitted to a residential roof'],
  ['gallery/solar-farm.jpg','Large solar farm in an open field'],
  ['gallery/solar-aerial.jpg','Aerial view of rows of solar panels'],
  ['gallery/ev-charging.jpg','Electric vehicle charger connected outdoors'],
  ['gallery/service-electrician.jpg','Electrician testing an electrical panel'],
  ['gallery/ev-engine.jpg','Electric car engine and battery components'],
  ['gallery/garage-service.jpg','Car being serviced in a garage'],
  ['gallery/solar-installer.jpg','Technician installing a solar power system']
];
let galleryItems = '';
shots.forEach(s => { galleryItems += `\n          <button class="gallery-item reveal" aria-label="View photo placeholder"><img src="assets/img/${s[0]}" alt="Photo placeholder — add gallery image" loading="lazy"></button>`; });

const galleryBody = pageHero('Gallery', 'A closer look at the batteries, inverters, solar systems and power backup equipment we work with every day.') + `

    <section class="section">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">Gallery</span><h2 class="section-title">See Our Work</h2><p class="section-sub">Click any image to view it full screen.</p></div>
        <div class="gallery-grid">${galleryItems}
        </div>
      </div>
    </section>
` + cta + `

    <div class="lightbox" id="lightbox">
      <button class="lightbox-close" aria-label="Close">&times;</button>
      <button class="lightbox-prev" aria-label="Previous">&#8249;</button>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E" alt="Gallery preview">
      <button class="lightbox-next" aria-label="Next">&#8250;</button>
    </div>`;

/* ---------------- CONTACT ---------------- */
const contactBody = pageHero('Contact Us', 'Visit our showroom, give us a call or send a message — we\'re always happy to help with your power requirements.') + `

    <section class="section">
      <div class="container contact-grid">
        <div class="reveal">
          <div class="contact-info-card">
            <h2>Get In Touch</h2>
            <div class="info-row"><div class="info-icon">${icon.pin}</div><div><h3>Visit Our Showroom</h3><p>569, Meyyanur Main Rd, Opposite Gokulam Hospital,<br>Meyyanur, Salem, Tamil Nadu 636004</p></div></div>
            <div class="info-row"><div class="info-icon">${icon.phone}</div><div><h3>Call Us</h3><p><a href="tel:+919500721007">+91 95007 21007</a></p></div></div>
            <div class="info-row"><div class="info-icon">${icon.mail}</div><div><h3>Email Us</h3><p><a href="mailto:info@apexpowerhouse.com">info@apexpowerhouse.com</a></p></div></div>
            <div class="info-row"><div class="info-icon">${icon.clock}</div><div><h3>Business Hours</h3><p>Monday – Saturday: 9:00 AM – 7:00 PM<br>Sunday: 10:00 AM – 2:00 PM</p></div></div>
          </div>
          <div class="map-embed">
            <iframe title="Our location on map" src="https://maps.google.com/maps?q=Meyyanur%20Main%20Rd%2C%20Salem%20636004&t=&z=13&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
          <a href="https://www.google.com/maps/search/?api=1&query=India+Battery+Works%2C+Meyyanur%2C+Salem+636004" target="_blank" rel="noopener" class="btn btn-outline" style="margin-top:16px;width:100%">Get Directions</a>
        </div>

        <div class="form-card reveal">
          <h2>Send Us an Enquiry</h2>
          <p>Tell us what you need and our team will get back to you shortly.</p>
          <div class="form-success" id="formSuccess">Thank you! Your enquiry has been received. Our team will contact you soon.</div>
          <form id="contactForm" novalidate>
            <div class="form-row">
              <div class="form-group"><label for="name">Full Name <span class="req">*</span></label><input type="text" id="name" name="name" placeholder="Your name" required><span class="error-text">Please enter your name.</span></div>
              <div class="form-group"><label for="phone">Phone Number <span class="req">*</span></label><input type="tel" id="phone" name="phone" placeholder="10-digit mobile number" required><span class="error-text">Please enter your phone number.</span></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label for="email">Email Address <span class="req">*</span></label><input type="email" id="email" name="email" placeholder="you@example.com" required><span class="error-text">Please enter a valid email address.</span></div>
              <div class="form-group"><label for="product">Interested In</label><select id="product" name="product"><option value="">Select a category</option><option>Inverter Batteries</option><option>Automotive Batteries</option><option>E-Bike Batteries</option><option>Solar Batteries &amp; Panels</option><option>Inverters</option><option>UPS Systems</option><option>Service / AMC</option><option>Other</option></select></div>
            </div>
            <div class="form-group"><label for="message">Your Message <span class="req">*</span></label><textarea id="message" name="message" placeholder="Tell us about your requirement..." required></textarea><span class="error-text">Please enter your message.</span></div>
            <button type="submit" class="btn btn-primary">Send Enquiry ${icon.arrow}</button>
            <p class="form-note">* Required fields. We respect your privacy and will never share your details.</p>
          </form>
        </div>
      </div>
    </section>

    <section class="section bg-light">
      <div class="container">
        <div class="section-head center reveal"><span class="eyebrow">FAQ</span><h2 class="section-title">Frequently Asked Questions</h2></div>
        <div class="accordion">
          <div class="acc-item reveal"><button class="acc-header">Do you offer free delivery?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>Yes, we offer free delivery within Salem city limits on most battery and power backup products. For outstation orders, delivery charges are shared upfront in the quote.</p></div></div>
          <div class="acc-item reveal"><button class="acc-header">What warranty do batteries come with?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>Warranty varies by brand and product category — typically 24 to 60 months for inverter and automotive batteries. We provide all warranty documentation at the time of purchase.</p></div></div>
          <div class="acc-item reveal"><button class="acc-header">Do you handle solar installations end-to-end?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>Yes. We handle site inspection, system design, supply, installation, testing and ongoing AMC for residential and small commercial solar projects.</p></div></div>
          <div class="acc-item reveal"><button class="acc-header">How quickly can you attend to a service request?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg></button><div class="acc-body"><p>For customers within Salem, we usually respond within 24 hours. AMC customers receive priority scheduling.</p></div></div>
        </div>
      </div>
    </section>`;

const pages = [
  { file: 'about.html', navLabel: 'About Us', title: 'About Us | India Battery Works, Salem', description: 'India Battery Works — a legacy of trust since 1948, one of South India’s first battery dealers and Salem’s exclusive Exide battery partner.', body: aboutBody },
  { file: 'products.html', navLabel: 'Products', title: 'Products | Batteries, Inverters & Solar | India Battery Works', description: 'Browse inverter batteries, automotive batteries, e-bike batteries, solar panels, inverters and UPS systems from top brands.', body: productsBody },
  { file: 'services.html', navLabel: 'Services', title: 'Services | Installation, AMC & Support | India Battery Works', description: 'Battery installation, annual maintenance contracts, solar site inspection and fast delivery across Salem.', body: servicesBody },
  { file: 'brands.html', navLabel: 'Brands', title: 'Brands We Deal With | India Battery Works', description: 'Authorised dealer for Exide, Amaron, Luminous, Microtek, Eastman, UTL and other trusted power brands.', body: brandsBody },
  { file: 'gallery.html', navLabel: 'Gallery', title: 'Gallery | India Battery Works, Salem', description: 'Browse representative photos of batteries, inverters, solar installations, EV charging and power backup work.', body: galleryBody },
  { file: 'contact.html', navLabel: 'Contact Us', title: 'Contact Us | India Battery Works, Salem', description: 'Contact India Battery Works in Salem for batteries, inverters, solar solutions and service support.', body: contactBody }
];

pages.forEach(p => {
  fs.writeFileSync(path.join(root, p.file), page(p), 'utf8');
  console.log('Generated ' + p.file);
});
