const pageKey = document.body.dataset.page;
const contentRequest = fetch('/assets/guide-content.json').then((response) => {
  if (!response.ok) throw new Error('Guide content could not be loaded');
  return response.json();
});

const navItems = [
  { label: 'Home', href: '/', icon: '⌂', key: 'home' },
  { label: 'Arrive / Leave', href: '/arrive-leave.html', icon: '⌁', key: 'arrive-leave' },
  { label: 'Picks', href: '/explore.html', icon: '◎', key: 'explore' },
  { label: 'Apartment', href: '/the-apartment.html', icon: '▤', key: 'the-apartment' },
  { label: 'Contact', href: '/contact.html', icon: '⌕', key: 'contact' },
];

const routePages = {
  'before-you-fly': {
    title: 'Before You Fly',
    eyebrow: 'Before you arrive',
    lead: 'A few simple things to prepare before your flight.',
    contentKey: 'fly',
    image: '/assets/photos/explore/neighbourhood-poster.webp',
    imageAlt: 'A map of the neighbourhood around the apartment',
  },
  'getting-here': {
    title: 'Getting Here',
    eyebrow: 'Before you arrive',
    lead: 'The easiest ways to get from the airport and around Copenhagen.',
    contentKey: 'getting',
    image: '/assets/photos/explore/marble-church.webp',
    imageAlt: 'The Marble Church in Copenhagen',
  },
  'check-in': {
    title: 'Check In',
    eyebrow: 'Arrive / Leave',
    lead: 'Check in between 15:00 and 17:00 · follow these steps to get settled.',
    contentKey: 'checkin',
    image: '/assets/photos/explore/neighbourhood-poster.webp',
    imageAlt: 'A map of the neighbourhood around the apartment',
  },
  'check-out': {
    title: 'Check Out',
    eyebrow: 'Arrive / Leave',
    lead: 'A quick guide for your departure day.',
    contentKey: 'checkout',
  },
  'first-day': {
    title: 'Your First Day',
    eyebrow: 'During your stay',
    lead: 'A relaxed first-day itinerary, from breakfast to an easy evening.',
    contentKey: 'firstday',
    image: '/assets/photos/places/buka-bakery.webp',
    imageAlt: 'Buka Bakery on Esplanaden',
  },
  essentials: {
    title: 'Essentials',
    eyebrow: 'During your stay',
    lead: 'Groceries, transit, pharmacy and the practical details close to home.',
    contentKey: 'essentials',
  },
  running: {
    title: 'Running & Walking Routes',
    eyebrow: 'During your stay',
    lead: 'Two scenic routes from the doorstep.',
    contentKey: 'run',
    image: '/assets/photos/explore/kastellet.webp',
    imageAlt: 'The historic Kastellet fortress in Copenhagen',
  },
  'arrive-leave': {
    title: 'Arrive & Leave',
    eyebrow: 'Your stay',
    lead: 'Everything you need for check-in and check-out, in two quick guides.',
    customContent: '<div class="route-card-grid"><a class="route-card" href="/check-in.html"><div><h2>Check In</h2><p>Between 15:00 and 17:00 · Step-by-step arrival guide</p></div><span>Open arrival guide →</span></a><a class="route-card" href="/check-out.html"><div><h2>Check Out</h2><p>Leaving checklist and key return</p></div><span>Open departure guide →</span></a></div>',
  },
  'the-apartment': {
    title: 'The Apartment',
    eyebrow: 'A few useful details',
    lead: 'Our home in a restored 1880s grain warehouse, set in a quiet courtyard near Amalienborg and the Marble Church.',
    image: '/assets/photos/explore/marble-church.webp',
    imageAlt: 'The Marble Church, a few minutes from the apartment',
    customContent: '<p>Our apartment is on the first floor of a restored 1880s grain warehouse, set in a quiet courtyard a few minutes from Amalienborg Palace and the Marble Church.</p><h3>Kitchen</h3><ul><li>There are two faucets; the small one provides cold water.</li><li>There is a Nespresso machine, with coffee and tea next to it—please help yourself.</li><li>The tap water is excellent to drink.</li></ul><h3>Bathroom &amp; laundry</h3><ul><li>Shampoo, conditioner, body wash and a hairdryer are provided. Towels are on the beds.</li><li>Our building dates from the 1880s, so hot water can take up to a minute to arrive. Nothing is broken.</li><li>The washer and dryer in the apartment are free to use. Detergent is in the right side of the closet opposite the machine. Please use one pink cupfull of the “Anti kalk” powder for each wash, add it to the detergent drawer.</li><li>When you use the dryer, please empty the water tank in the top-left corner into the toilet.</li></ul><h3>Sleeping &amp; comfort</h3><ul><li>An extra single bed measures 120 × 200 cm.</li><li>A high chair is in the wardrobe in the small bedroom.</li><li>All bedrooms have blackout curtains on the windows.</li><li>Radiators have numbered dials. A setting of 3 is about 20°C; please give it half an hour to warm up.</li><li>There is no air conditioning, but the quiet courtyard means you can leave the windows open. Portable fans are in the closets.</li></ul><h3>Entry &amp; deliveries</h3><p>For deliveries, ask the driver to press “Billund Engsig” on the intercom at the street gate, then buzz them in from the handset by the door. There is a second intercom at the courtyard door, so you may need to buzz twice.</p><h3>Private areas</h3><p>A few spaces are marked private (under the beds and labelled items in wardrobes), and the office stays locked. Thank you for leaving them be.</p><h3>TV</h3><p>Streaming apps are installed and AirPlay is supported, but Chromecast is not. Your home Netflix or Disney+ library may differ in Denmark.</p><h3>House rules</h3><ul><li>Quiet hours are 22:00–07:00.</li><li>No smoking inside or in the courtyard.</li><li>Maximum 5 guests.</li><li>Parties or other social events are not allowed.</li><li>Please sort rubbish at the courtyard recycling station: food, glass, paper, cardboard, plastic, metal, batteries and electronics. Deposit bottles and cans can be returned at supermarkets.</li><li>Please leave outdoor shoes by the door.</li></ul>',
  },
  contact: {
    title: 'Contact',
    eyebrow: 'We are here to help',
    lead: 'Locked out or something broken? Call or text us and we will help as quickly as we can.',
    customContent: '<div class="contact-actions" aria-label="Contact Lise and Sune"><a href="tel:+4531504355">Call Sune · +45 31 50 43 55</a><a href="tel:+4553519552">Call Lise · +45 53 51 95 52</a><a href="https://wa.me/4531504355" target="_blank" rel="noopener noreferrer">WhatsApp Sune</a></div><div class="emergency"><p><strong>Emergency</strong> 112</p><p><strong>Non-urgent medical help</strong> 1813</p></div>',
  },
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function navigation(activeKey) {
  return `<nav class="bottom-nav" aria-label="Main navigation">${navItems.map((item) => `<a href="${item.href}"${item.key === activeKey ? ' aria-current="page"' : ''}><span class="nav-icon" aria-hidden="true">${item.icon}</span><span>${item.label}</span></a>`).join('')}</nav>`;
}

function installShell(activeKey, mainMarkup) {
  document.body.innerHTML = `<header class="site-topbar"><a class="site-brand" href="/">CPH GUIDE</a></header>${mainMarkup}${navigation(activeKey)}`;
}

async function renderPage() {
  if (pageKey === 'explore') {
    const guideContent = await contentRequest;
    renderExplore(guideContent);
    return;
  }

  const route = routePages[pageKey];
  if (!route) {
    document.body.innerHTML = '<main class="route-main"><h1>Page not found</h1><a href="/">Return to the guide</a></main>';
    return;
  }

  const guideContent = await contentRequest;
  const pageContent = route.customContent ?? guideContent.pages[route.contentKey] ?? '<p>This guide is not available right now.</p>';
  document.title = `${route.title} — CPH Guide`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = route.lead;
  const cover = route.image ? `<figure class="route-cover"><img src="${route.image}" alt="${escapeHTML(route.imageAlt)}" loading="lazy"></figure>` : '';
  installShell(pageKey === 'arrive-leave' ? 'arrive-leave' : pageKey === 'the-apartment' ? 'the-apartment' : pageKey === 'contact' ? 'contact' : pageKey === 'running' || pageKey === 'essentials' || pageKey === 'first-day' ? 'explore' : 'arrive-leave', `<main class="route-main"><a class="back-link" href="/">← Back to the guide</a><header class="route-heading"><p class="eyebrow">${escapeHTML(route.eyebrow)}</p><h1>${escapeHTML(route.title)}</h1><p class="lead">${escapeHTML(route.lead)}</p></header>${cover}<section class="rich-copy" aria-label="${escapeHTML(route.title)} details">${pageContent}</section></main>`);
}

const categoryDefinitions = [
  { match: /^MUST SEE/, key: 'must-see', query: 'must-see', title: 'Must See & Do', filterTitle: 'Must See', image: '/assets/photos/explore/marble-church.webp', pick: 'The Marble Church', summary: 'The classics, plus a few places we keep coming back to.' },
  { match: /^COFFEE/, key: 'coffee-bakeries', query: 'coffee-bakeries', title: 'Coffee & Bakeries', image: '/assets/photos/places/buka-bakery.webp', pick: 'Buka Bakery', summary: 'Fresh pastries, excellent coffee and neighbourhood favourites.' },
  { match: /^BREAKFAST/, key: 'breakfast-brunch', query: 'breakfast-brunch', title: 'Breakfast & Brunch', image: '/assets/photos/places/kismet.webp', pick: 'Kismet', summary: 'A good start to a slow Copenhagen morning.' },
  { match: /^SMØRREBRØD|^SMORREBR/, key: 'smorrebrod', query: 'smørrebrød', title: 'Smørrebrød', image: '/assets/photos/places/palaegade.webp', pick: 'Restaurant Amalie', summary: 'Open sandwiches and Danish classics, done properly.' },
  { match: /^DINNER/, key: 'dinner', query: 'dinner', title: 'Dinner', image: '/assets/photos/places/locale-21.webp', pick: 'Bottega Barlie', summary: 'Dinner spots for easy evenings and special occasions.' },
  { match: /^TAKEAWAY/, key: 'takeaway', query: 'takeaway', title: 'Takeaway', image: '/assets/photos/places/district-tonkin.webp', pick: 'District Tonkin', summary: 'Local favourites for a relaxed night in.' },
  { match: /^BARS/, key: 'bars-nightlife', query: 'bars-nightlife', title: 'Bars & Nightlife', image: '/assets/photos/places/bird.webp', pick: 'Bird', summary: 'Cocktails, wine and a few good late-night places.' },
  { match: /^COPENHAGEN WITH CHILDREN|^FAMILY/, key: 'family', query: 'family', title: 'Copenhagen with Children', image: '/assets/photos/explore/kongens-have-playground.webp', pick: 'Kongens Have', summary: 'Playgrounds, parks and memorable family days.' },
  { match: /^ESSENTIALS/, key: 'essentials', query: 'essentials', title: 'Essentials', image: null, pick: 'Alma', summary: 'Groceries, pharmacy, transport and safety close to home.' },
];

const categoryOrder = ['must-see', 'coffee-bakeries', 'breakfast-brunch', 'smorrebrod', 'dinner', 'takeaway', 'bars-nightlife', 'family', 'essentials'];
const placePhotos = {
  'the marble church': '/assets/photos/explore/marble-church.webp',
  'buka bakery': '/assets/photos/places/buka-bakery.webp',
  'hart bageri': '/assets/photos/places/hart-bageri.webp',
  'bagt': '/assets/photos/places/bagt.webp',
  'format': '/assets/photos/places/format-designmuseum.webp',
  'kismet': '/assets/photos/places/kismet.webp',
  'restaurant palaegade': '/assets/photos/places/palaegade.webp',
  'locale 21': '/assets/photos/places/locale-21.webp',
  'district tonkin': '/assets/photos/places/district-tonkin.webp',
  'bird': '/assets/photos/places/bird.webp',
  'kongens have the kings garden': '/assets/photos/explore/kongens-have-playground.webp',
};

function normalizeText(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function seasonalBadge(card) {
  const label = card.querySelector('.place-badge:not(.pick)')?.textContent.trim().toLowerCase();
  return label === 'summer' || label === 'winter' ? label : null;
}

function getCategoryData(guideContent) {
  const parsed = new DOMParser().parseFromString(guideContent.pages.eat, 'text/html');
  const originalSections = [...parsed.querySelectorAll('.place-category')];
  const categories = originalSections.map((section) => {
    const label = section.querySelector('h4')?.textContent.trim() ?? 'Recommendations';
    const definition = categoryDefinitions.find((item) => item.match.test(label.toUpperCase()));
    const slug = definition?.key ?? normalizeText(label).replace(/\s+/g, '-');
    const cards = [...section.querySelectorAll('.place-card')];
    return {
      ...definition,
      key: definition?.key ?? slug,
      query: definition?.query ?? slug,
      title: definition?.title ?? label,
      pick: definition?.pick ?? cards[0]?.querySelector('h5')?.textContent.trim() ?? 'Local favourites',
      summary: definition?.summary ?? 'A few local places we recommend.',
      image: definition?.image ?? null,
      section: section.cloneNode(true),
      count: cards.length,
    };
  });

  return categories.sort((a, b) => categoryOrder.indexOf(a.key) - categoryOrder.indexOf(b.key));
}

function addPlacePhotos(section, fallbackImage) {
  section.querySelectorAll('.place-card').forEach((card, index) => {
    const name = card.querySelector('h5')?.textContent ?? '';
    const normalizedName = normalizeText(name);
    const matchedName = Object.keys(placePhotos).find((candidate) => normalizedName === normalizeText(candidate));
    const source = (matchedName && placePhotos[matchedName]) || (index === 0 ? fallbackImage : null);
    if (!source) return;
    const image = document.createElement('img');
    image.className = 'place-photo';
    image.src = source;
    image.alt = name;
    image.loading = 'lazy';
    card.prepend(image);
  });
}

function renderExplore(guideContent) {
  document.title = 'Explore — CPH Guide';
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = 'Our favourite restaurants, cafés, sights and neighbourhood essentials in Copenhagen.';

  const categories = getCategoryData(guideContent);
  const url = new URL(window.location.href);
  let activeSeason = url.searchParams.get('season') === 'summer' ? 'summer' : 'winter';
  const selectedCategory = categories.find((category) => category.query === url.searchParams.get('category') || category.key === url.searchParams.get('category')) ?? null;
  const parsed = new DOMParser().parseFromString(guideContent.pages.eat, 'text/html');
  const offSeasonCount = (season) => [...parsed.querySelectorAll('.place-card')].filter((card) => {
    const badge = seasonalBadge(card);
    return badge && badge !== season;
  }).length;
  const offSeasonCopy = (count) => count ? `${count} seasonal ${count === 1 ? 'pick isn’t' : 'picks aren’t'} on right now. ` : '';

  installShell('explore', `<div class="explore-season"><span class="season-name" id="season-label">${activeSeason === 'summer' ? 'Summer guide' : 'Winter guide'}</span><div class="season-switch" role="group" aria-label="Guide edition"><button type="button" data-season="summer" aria-pressed="${activeSeason === 'summer'}">Summer</button><button type="button" data-season="winter" aria-pressed="${activeSeason === 'winter'}">Winter</button></div></div><p class="season-note" id="season-note"><span id="seasonal-count">${offSeasonCopy(offSeasonCount(activeSeason))}</span><button type="button" id="seasonal-toggle" aria-expanded="false">Planning ahead? Show them</button></p><nav class="category-filters" aria-label="Recommendation categories"><a href="/explore.html"${selectedCategory ? '' : ' aria-current="page"'}>All</a>${categories.map((category) => `<a href="/explore.html?category=${encodeURIComponent(category.query)}&amp;season=${activeSeason}"${selectedCategory?.key === category.key ? ' aria-current="page"' : ''}>${escapeHTML(category.filterTitle ?? category.title.replace('Copenhagen with Children', 'Family'))}</a>`).join('')}</nav><section class="explore-map-wrap" aria-label="Neighbourhood map"><div id="neighbourhood-map" aria-label="Map showing the area around our apartment in Copenhagen"></div></section><main class="explore-content" id="recommendation-content"></main><a class="floating-home" href="/" aria-label="Return to the guide home">⌂</a>`);

  const content = document.getElementById('recommendation-content');
  const seasonToggle = document.getElementById('seasonal-toggle');
  let includeOffSeason = false;

  const renderRecommendations = () => {
    if (!selectedCategory) {
      const rows = categories.map((category) => {
        const more = category.count > 1 ? `and ${category.count - 1} more` : 'Open guide';
        return `<a class="category-row" href="/explore.html?category=${encodeURIComponent(category.query)}&amp;season=${activeSeason}">${category.image ? `<img src="${category.image}" alt="" loading="lazy">` : '<span class="category-placeholder" aria-hidden="true">CPH</span>'}<span class="category-row-copy"><span class="category-title">${escapeHTML(category.title)}</span><span class="category-pick">${escapeHTML(category.pick)}</span><span class="category-count">${escapeHTML(more)}</span></span><span class="category-arrow" aria-hidden="true">›</span></a>`;
      }).join('');
      const upcoming = includeOffSeason ? categories.flatMap((category) => {
        if (!category.section) return [];
        return [...category.section.querySelectorAll('.place-card')]
          .filter((card) => {
            const season = seasonalBadge(card);
            return season && season !== activeSeason;
          })
          .map((card) => ({
            name: card.querySelector('h5')?.textContent.trim() ?? 'Seasonal pick',
            category: category.title,
            description: card.querySelector('.place-description')?.textContent.trim() ?? '',
          }));
      }) : [];
      const upcomingMarkup = upcoming.length ? `<section class="seasonal-upcoming"><h2>Seasonal picks to plan for</h2>${upcoming.map((pick) => `<article><p class="eyebrow">${escapeHTML(pick.category)}</p><h3>${escapeHTML(pick.name)}</h3><p>${escapeHTML(pick.description)}</p></article>`).join('')}</section>` : '';
      const runningRow = '<a class="category-row" href="/running.html"><img src="/assets/photos/explore/kastellet.webp" alt="" loading="lazy"><span class="category-row-copy"><span class="category-title">Running &amp; Walking</span><span class="category-pick">Routes from our door</span><span class="category-count">along the harbour</span></span><span class="category-arrow" aria-hidden="true">›</span></a>';
      content.innerHTML = `<header class="explore-heading"><span class="explore-symbol" aria-hidden="true">◉</span><h1>Our Recommendations</h1><p>Hand-picked by Lise &amp; Sune</p></header><div class="category-list">${rows}${runningRow}</div>${upcomingMarkup}<section class="explore-next"><a href="/first-day.html">Your First Day →</a><a href="/before-you-fly.html">Before You Fly</a></section><p class="explore-footer">Photos: <a href="https://commons.wikimedia.org/wiki/File:162511_Julemarked_Kongens_Nytorv_Kobenhavn_0026_(31614091112).jpg" target="_blank" rel="noopener noreferrer">Johan Wessman / News Øresund</a> (CC BY 2.0); <a href="https://commons.wikimedia.org/wiki/File:Sm%C3%B8rrebr%C3%B8d_in_Copenhagen_01.jpg" target="_blank" rel="noopener noreferrer">Kritzolina</a> (CC BY-SA 4.0); <a href="https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_579.JPG" target="_blank" rel="noopener noreferrer">Dornum72</a> (CC BY-SA 3.0); <a href="https://commons.wikimedia.org/wiki/File:Kastellet_(1).jpg" target="_blank" rel="noopener noreferrer">Joseolgon</a> (CC BY-SA 4.0). Other images are supplied by the venues.</p>`;
      seasonToggle.textContent = includeOffSeason ? 'Hide off-season picks' : 'Planning ahead? Show them';
      seasonToggle.setAttribute('aria-expanded', String(includeOffSeason));
      return;
    }

    const section = selectedCategory.section.cloneNode(true);
    section.classList.add('category-detail');
    addPlacePhotos(section, selectedCategory.image);
    content.innerHTML = `<header class="explore-heading"><span class="explore-symbol" aria-hidden="true">◉</span><h1>${escapeHTML(selectedCategory.title)}</h1><p>${escapeHTML(selectedCategory.summary)}</p></header>`;
    content.append(section);
    const next = document.createElement('section');
    next.className = 'explore-next';
    next.innerHTML = `${selectedCategory.key === 'essentials' ? '<a href="/essentials.html">Apartment essentials →</a>' : ''}<a href="/running.html">Running &amp; Walking Routes →</a><a href="/first-day.html">Your First Day →</a><a href="/explore.html">All recommendations</a>`;
    content.append(next);
    applySeasonFilter();
  };

  const applySeasonFilter = () => {
    content.querySelectorAll('.place-card').forEach((card) => {
      const season = seasonalBadge(card);
      const hiddenForSeason = season && season !== activeSeason && !includeOffSeason;
      card.classList.toggle('off-season', Boolean(hiddenForSeason));
      card.classList.toggle('off-season-visible', Boolean(season && season !== activeSeason && includeOffSeason));
    });
    seasonToggle.textContent = includeOffSeason ? 'Hide off-season picks' : 'Planning ahead? Show them';
    seasonToggle.setAttribute('aria-expanded', String(includeOffSeason));
  };

  document.querySelectorAll('[data-season]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-season]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      const season = button.dataset.season;
      activeSeason = season;
      includeOffSeason = false;
      document.getElementById('season-label').textContent = `${season === 'summer' ? 'Summer' : 'Winter'} guide`;
      document.getElementById('seasonal-count').textContent = offSeasonCopy(offSeasonCount(season));
      url.searchParams.set('season', season);
      history.replaceState(null, '', url);
      renderRecommendations();
    });
  });

  seasonToggle.addEventListener('click', () => {
    includeOffSeason = !includeOffSeason;
    if (selectedCategory) applySeasonFilter();
    else renderRecommendations();
  });

  renderRecommendations();
  if (window.L) {
    const mapElement = document.getElementById('neighbourhood-map');
    mapElement.style.background = '#e9e5df';
    mapElement.parentElement.style.backgroundImage = 'none';
    mapElement.parentElement.style.backgroundColor = '#e9e5df';
    const map = window.L.map(mapElement, { scrollWheelZoom: false, zoomControl: false }).setView([55.6867, 12.5886], 14);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    window.L.control.zoom({ position: 'bottomright' }).addTo(map);
    const homeIcon = window.L.divIcon({
      className: 'home-marker',
      html: '<span aria-hidden="true"><b>⌂</b></span>',
      iconSize: [40, 44],
      iconAnchor: [20, 42],
    });
    window.L.marker([55.6867, 12.5886], { icon: homeIcon }).addTo(map).bindPopup('Our neighbourhood');
  } else {
    const map = document.getElementById('neighbourhood-map');
    map.setAttribute('aria-label', 'Map of the neighbourhood around our apartment');
  }
}

renderPage().catch(() => {
  document.title = 'CPH Guide';
  document.body.innerHTML = '<header class="site-topbar"><a class="site-brand" href="/">CPH GUIDE</a></header><main class="route-main"><h1>Guide content is unavailable</h1><p>Please return to the home page and try again.</p><a href="/">Return to the guide</a></main>';
});
