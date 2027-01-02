// EDIT THESE with your real company details
const CO = { email: 'shakshi9670@gmail.com', phone: '9670900248', whatsapp: '9670900248', address: 'Sultanpur, Uttar Pradesh, India' };

// icon | name | description | technologies
const SERVICES = `🌐|Website Development|Fast, responsive business websites.|HTML, CSS, JavaScript, PHP
🖥️|Web Application Development|Secure portals and dashboards.|React, Node.js, PostgreSQL
📱|Mobile App Development|Android and iOS apps.|Flutter, Kotlin, Swift
⚙️|Software Development|Custom software for your workflow.|Java, Python, .NET
🎨|UI/UX Design|Clear, easy-to-use interfaces.|Figma, prototyping
🛒|E-commerce Development|Online stores with payments.|Shopify, WooCommerce
📣|Digital Marketing|Campaigns that reach buyers.|Google Ads, Meta Ads
🔍|SEO Optimization|Better search visibility.|Search Console, Analytics
☁️|Cloud Computing|Hosting and migration.|AWS, Azure, Docker
💡|IT Consulting|Practical technology planning.|Audits, roadmaps
🗄️|Database Management|Design, backup and tuning.|MySQL, MongoDB
🛠️|Website Maintenance and Support|Updates, fixes and monitoring.|Backups, security patches`
  .split('\n').map(l => { const [i, n, d, t] = l.split('|'); return { i, n, d, t, id: n.toLowerCase().replace(/[^a-z]+/g, '-') }; });

// Sample projects: replace with real work
const PROJECTS = [
  ['🏫', 'School Website', 'Websites', 'HTML, CSS, JS'],
  ['🏢', 'Business Website', 'Websites', 'WordPress'],
  ['🛍️', 'Fashion Store', 'E-commerce', 'WooCommerce'],
  ['📊', 'CRM Dashboard', 'Applications', 'React, Node.js'],
  ['🚚', 'Delivery Mobile App', 'Applications', 'Flutter'],
  ['🧾', 'Billing Software', 'Applications', 'Java, MySQL']
];

const $ = s => document.querySelector(s);
const sec = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
const cards = list => `<div class="grid">${list.map(([t, d]) => `<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
const cta = () => sec('Have a project in mind?', '<p>Tell us what you need and we will plan it with you.</p><div class="row"><a class="btn" href="#quote">Get a Quote</a><a class="btn line" href="#contact">Contact Our Team</a></div>');
const serviceCards = list => `<div class="grid">${list.map(s => `<a class="card" href="#service/${s.id}"><div class="icon">${s.i}</div><h3>${s.n}</h3><p>${s.d}</p><span class="more">Learn More</span></a>`).join('')}</div>`;
const projectCards = list => list.map(p => `<div class="card"><div class="thumb">${p[0]}</div><h3>${p[1]}</h3><p>${p[2]}. Built with ${p[3]}.</p><a class="more" href="#project/${PROJECTS.indexOf(p)}">View Project</a></div>`).join('');
const hero = (h, p, extra = '') => `<section class="hero"><h1>${h}</h1><p>${p}</p>${extra}</section>`;
const team = () => sec('Our Team', cards([['Project Manager', 'Plans scope and timelines.'], ['UI/UX Designer', 'Designs user journeys.'], ['Developers', 'Build web, mobile and software.'], ['Support Engineer', 'Keeps systems running.']]));

function form(isQuote) {
  return `<form novalidate>
  <input name="name" aria-label="Name" placeholder="Name" required>
  <input name="email" type="email" aria-label="Email" placeholder="Email" required>
  <input name="phone" type="tel" aria-label="Phone number" placeholder="Phone Number" required>
  ${isQuote ? `<select name="subject" aria-label="Service">${SERVICES.map(s => `<option>${s.n}</option>`).join('')}</select>` : '<input name="subject" aria-label="Subject" placeholder="Subject" required>'}
  <textarea name="message" rows="5" aria-label="Message" placeholder="Message" required></textarea>
  <button class="btn">Submit Message</button><p role="status"></p></form>`;
}

const PAGES = {
  home: () => hero('Transforming Ideas Into Powerful Digital Solutions', 'Websites, apps, software, cloud and marketing services for growing businesses.', '<div class="row"><a class="btn" href="#services">Explore Our Services</a><a class="btn line" href="#quote">Get Started</a></div>')
    + `<section><div class="grid stats">${[['12', 'IT services'], ['6', 'Sample projects'], ['8', 'Industries']].map(([n, l]) => `<div><strong>${n}</strong>${l}</div>`).join('')}</div></section>`
    + sec('Featured Services', serviceCards(SERVICES.slice(0, 4)))
    + sec('Why Choose Us', cards([['Clear communication', 'Regular updates at every stage.'], ['Built for you', 'Solutions shaped around your goals.'], ['Ongoing support', 'Help continues after launch.']]))
    + sec('Featured Projects', `<div class="grid">${projectCards(PROJECTS.slice(0, 3))}</div>`)
    + sec('Technology and Expertise', '<p>HTML, CSS, JavaScript, React, Node.js, Python, Java, Flutter, MySQL, MongoDB, AWS and Azure.</p>')
    + sec('Client Testimonials', cards([['Sample testimonial', 'Replace with a real client’s words, used with permission.'], ['Sample testimonial', 'Add the client’s name and business here.']]))
    + cta(),
  about: () => hero('About Us', 'Express IT Solutions helps businesses use technology with confidence.')
    + sec('Our Story', '<p>We started with a simple aim: to make dependable IT services easy to access. Add your founding year and history here.</p>')
    + sec('Mission, Vision and Values', cards([['Mission', 'Deliver useful, reliable digital solutions.'], ['Vision', 'Be a trusted technology partner.'], ['Values', 'Honesty, quality, security and teamwork.'], ['Goals', 'Help clients grow and save time.']]))
    + sec('Why Trust Us', '<p>Agreed scope, transparent pricing, secure practices and post-launch support.</p>')
    + sec('How We Work', cards([['1. Discover', 'Understand your needs.'], ['2. Design', 'Plan and prototype.'], ['3. Build and test', 'Develop and check quality.'], ['4. Launch and support', 'Release and maintain.']]))
    + sec('Achievements', '<p>Add your verified awards, certifications and milestones here.</p>') + team() + cta(),
  services: () => hero('IT Services', 'Choose a service to see benefits, process and technologies.') + sec('What We Do', serviceCards(SERVICES)),
  service: id => {
    const s = SERVICES.find(x => x.id === id);
    if (!s) return PAGES.services();
    return hero(`${s.i} ${s.n}`, s.d) + sec('Benefits', cards([['Fits your business', 'Scoped to your goals.'], ['Reliable', 'Tested before delivery.'], ['Supported', 'Help after handover.']])) + sec('Process', '<p>Discuss, plan, design, build, test, launch and support.</p>') + sec('Technologies', `<p>${s.t}</p><div class="row"><a class="btn" href="#quote/${s.id}">Request This Service</a></div>`);
  },
  portfolio: () => hero('Our Projects', 'Sample projects showing the kind of work we do.') + sec('Portfolio', `<div class="row" id="filters">${['All', 'Websites', 'Applications', 'E-commerce'].map(f => `<button class="btn">${f}</button>`).join('')}</div><div class="grid row" id="projects">${projectCards(PROJECTS)}</div>`),
  project: i => {
    const p = PROJECTS[i];
    if (!p) return PAGES.portfolio();
    return hero(p[1], `Category: ${p[2]}. Technology: ${p[3]}.`) + sec('Project Details', '<p>Add the client’s challenge, your solution, results and live website link here.</p><div class="row"><a class="btn" href="#portfolio">Back to Portfolio</a></div>');
  },
  team: () => hero('Our Team', 'The roles behind every project.') + team(),
  industries: () => hero('Industries', 'Technology for different sectors.') + sec('Who We Serve', cards(['Education', 'Healthcare', 'Retail', 'Finance', 'Real Estate', 'Manufacturing', 'Logistics', 'Hospitality'].map(x => [x, `Websites and software for ${x.toLowerCase()}.`]))),
  blog: () => hero('Blog', 'Practical IT advice.') + sec('Latest Articles', cards([['Why your site must work on phones', 'Many visitors browse on mobile. Use readable text, large buttons and fast pages.'], ['Five website security basics', 'Use HTTPS, update software, back up data, use strong passwords and limit access.'], ['Before moving to the cloud', 'List your systems, estimate costs and plan backups.']])),
  careers: () => hero('Careers', 'Build useful technology with us.') + sec('Opportunities', cards([['Web Developer', 'HTML, CSS and JavaScript.'], ['UI/UX Designer', 'Figma and user research.'], ['Digital Marketing Executive', 'SEO and campaigns.']]) + `<div class="row"><a class="btn" href="mailto:${CO.email}?subject=Job%20Application">Apply by Email</a></div>`),
  contact: () => hero('Contact Us', 'Call, message or write to us.') + sec('Get in Touch', contactLinks() + form(false) + `<iframe title="Office map" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(CO.address)}&output=embed"></iframe>`),
  quote: () => hero('Get a Quote', 'Tell us about your project.') + sec('Project Request', form(true))
};

function contactLinks() {
  return `<p><a href="mailto:${CO.email}">✉️ ${CO.email}</a></p><p><a href="tel:${CO.phone}">📞 ${CO.phone}</a></p><p><a href="https://wa.me/${CO.whatsapp}" target="_blank" rel="noopener">💬 WhatsApp</a></p><p><a href="https://maps.google.com/?q=${encodeURIComponent(CO.address)}" target="_blank" rel="noopener">📍 ${CO.address}</a></p>`;
}

function render() {
  const [page, arg] = (location.hash.slice(1) || 'home').split('/');
  const name = Object.hasOwn(PAGES, page) ? page : 'home';
  $('#app').innerHTML = PAGES[name](arg);
  const parent = { service: 'services', project: 'portfolio' }[name] || name;
  document.querySelectorAll('nav > a, .drop > a').forEach(a => a.classList.toggle('active', a.hash === '#' + parent));
  $('#nav').classList.remove('open');
  $('#burger').setAttribute('aria-expanded', 'false');
  document.activeElement.blur();
  const chosen = SERVICES.find(s => s.id === arg);
  if (name === 'quote' && chosen) $('select').value = chosen.n;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

$('#dropList').innerHTML = SERVICES.map(s => `<a href="#service/${s.id}">${s.n}</a>`).join('');
$('#footContact').innerHTML = contactLinks();
$('#burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));

document.addEventListener('click', e => {
  const b = e.target.closest('#filters button');
  if (b) $('#projects').innerHTML = projectCards(PROJECTS.filter(p => b.textContent === 'All' || p[2] === b.textContent));
});

// Opens the visitor's email app; connect a backend or form service to send directly
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), out = f.querySelector('[role=status]');
  const bad = Object.values(d).some(v => !v.trim()) || !/^\S+@\S+\.\S+$/.test(d.email) || !/^\+?[\d\s-]{7,15}$/.test(d.phone);
  out.className = bad ? 'error' : 'ok';
  out.textContent = bad ? 'Fill in every field with a valid email and phone number.' : 'Your email app should open. Press Send there to deliver the message.';
  if (!bad) location.href = `mailto:${CO.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.email}\n${d.phone}`)}`;
});

window.addEventListener('hashchange', render);
render();
