let allPlaces = [];
let allCities = [];
let selectedCity = '';
let selectedCategory = '';
let selectedPlace = null;

function onReady() {
  // Setup navbar login on all pages
  setupNavbarLogin();
  
  // Landing page (hero only)
  if (document.querySelector('body.landing-page')) {
    initLandingPage();
  }
  
  // Explore page (cities grid)
  if (document.querySelector('body.explore-page')) {
    initExplorePage();
  }
  
  // City page
  if (document.getElementById('categoriesContainer')) {
    initCityPage();
  }
  
  // Place details page
  if (document.getElementById('detailsName')) {
    initPlaceDetails();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', onReady);
} else {
  onReady();
}

/* ===== NAVBAR SETUP ===== */
function setupNavbarLogin() {
  const loginNavBtn = document.getElementById('loginNavBtn');
  const loginModal = document.getElementById('loginModal');
  const closeLoginBtn = document.getElementById('closeLoginBtn');
  const loginForm = document.getElementById('loginForm');
  
  if (loginNavBtn) {
    loginNavBtn.addEventListener('click', () => {
      if (loginModal) {
        loginModal.classList.remove('hidden');
      }
    });
  }
  
  if (closeLoginBtn) {
    closeLoginBtn.addEventListener('click', () => {
      if (loginModal) {
        loginModal.classList.add('hidden');
      }
    });
  }
  
  if (loginModal) {
    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) {
        loginModal.classList.add('hidden');
      }
    });
  }
  
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Login successful! Welcome to HangoutHub.');
      if (loginModal) {
        loginModal.classList.add('hidden');
      }
      loginForm.reset();
    });
  }
}

/* ===== LANDING PAGE ===== */
function initLandingPage() {
  const exploreBtn = document.getElementById('exploreBtn');
  
  // Explore button navigates to explore page
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      window.location.href = 'explore.html';
    });
  }
}

/* ===== EXPLORE PAGE ===== */
function initExplorePage() {
  const citySearchBox = document.getElementById('citySearchBox');
  
  // Load data
  fetch('data.json')
    .then(r => r.json())
    .then(data => {
      allPlaces = data;
      buildCitiesList();
      
      // Search functionality
      if (citySearchBox) {
        citySearchBox.addEventListener('input', (e) => {
          const searchTerm = e.target.value.toLowerCase();
          filterCities(searchTerm);
        });
      }
    })
    .catch(err => console.error('Failed to load data:', err));
}

function buildCitiesList() {
  // Extract unique cities
  const cityMap = new Map();
  allPlaces.forEach(place => {
    if (!cityMap.has(place.city)) {
      const places = allPlaces.filter(p => p.city === place.city);
      const avgRating = places.reduce((sum, p) => sum + (p.rating || 0), 0) / places.length;
      const coverImage = places[0]?.coverImage || `assets/${place.city.toLowerCase()}-cover.jpg`;
      
      cityMap.set(place.city, {
        city: place.city,
        count: places.length,
        avgRating: avgRating.toFixed(1),
        coverImage: coverImage
      });
    }
  });

  allCities = Array.from(cityMap.values());
  displayCities(allCities);
}

function displayCities(cities) {
  const citiesGrid = document.getElementById('citiesGrid');
  if (!citiesGrid) return;
  
  citiesGrid.innerHTML = '';
  
  if (cities.length === 0) {
    citiesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No cities found</p>';
    return;
  }
  
  cities.forEach(city => {
    const card = document.createElement('div');
    card.className = 'city-card';
    card.innerHTML = `
      <img src="${city.coverImage}" alt="${city.city}" class="city-card-image" onerror="this.src='assets/hero.jpg'">
      <div class="city-card-overlay">
        <div class="city-card-content">
          <h3 class="city-card-name">${city.city}</h3>
          <p class="city-card-meta">${city.count} places · ⭐ ${city.avgRating}</p>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => {
      navigateToCity(city.city);
    });
    
    citiesGrid.appendChild(card);
  });
}

function filterCities(searchTerm) {
  const filtered = allCities.filter(city => 
    city.city.toLowerCase().includes(searchTerm)
  );
  displayCities(filtered);
}

function navigateToCity(cityName) {
  localStorage.setItem('selectedCity', cityName);
  window.location.href = 'city.html';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  if (email && password) {
    alert('Login successful! Welcome to HangoutHub.');
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('loginForm').reset();
  }
}

/* ===== CITY PAGE ===== */
function initCityPage() {
  const backHomeBtn = document.getElementById('backHomeBtn');
  const selectedCity = localStorage.getItem('selectedCity');
  
  if (!selectedCity) {
    window.location.href = 'index.html';
    return;
  }

  // Fetch data
  fetch('data.json')
    .then(r => r.json())
    .then(data => {
      allPlaces = data;
      loadCityPage(selectedCity);
    })
    .catch(err => console.error('Failed to load data:', err));

  // Back button - use browser history
  if (backHomeBtn) {
    backHomeBtn.addEventListener('click', () => {
      localStorage.removeItem('selectedCity');
      window.history.back();
    });
  }
}

function loadCityPage(cityName) {
  // Set city title and cover image
  document.getElementById('cityTitle').innerText = cityName;
  
  const cityPlaces = allPlaces.filter(p => p.city === cityName);
  if (cityPlaces.length === 0) return;
  
  const coverImage = cityPlaces[0].coverImage || `assets/${cityName.toLowerCase()}-cover.jpg`;
  document.getElementById('cityCoverImg').src = coverImage;
  
  // Get unique categories for this city
  const categories = [...new Set(cityPlaces.map(p => p.category))].sort();
  
  // Display categories
  displayCategories(categories, cityName);
}

function displayCategories(categories, cityName) {
  const categoriesContainer = document.getElementById('categoriesContainer');
  if (!categoriesContainer) return;
  
  categoriesContainer.innerHTML = '';
  
  categories.forEach((category, index) => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    if (index === 0) btn.classList.add('active');
    btn.innerText = category;
    
    btn.addEventListener('click', () => {
      displayPlacesForCategory(cityName, category);
      
      // Update active button
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
    
    categoriesContainer.appendChild(btn);
  });
  
  // Load first category by default
  if (categories.length > 0) {
    displayPlacesForCategory(cityName, categories[0]);
  }
}

function displayPlacesForCategory(cityName, category) {
  const placesGrid = document.getElementById('placesGrid');
  const placesHeading = document.getElementById('placesHeading');
  const noPlacesMsg = document.getElementById('noPlacesMsg');
  
  if (!placesGrid) return;
  
  const places = allPlaces.filter(p => 
    p.city === cityName && p.category === category
  );
  
  if (placesHeading) {
    placesHeading.innerText = `${category} in ${cityName}`;
  }
  
  placesGrid.innerHTML = '';
  
  if (places.length === 0) {
    if (noPlacesMsg) noPlacesMsg.style.display = 'block';
    return;
  }
  
  if (noPlacesMsg) noPlacesMsg.style.display = 'none';
  
  places.forEach(place => {
    const card = document.createElement('div');
    card.className = 'place-card';
    const mainImg = (place.images && place.images.length) ? place.images[0] : (place.image || 'assets/hero.jpg');
    
    card.innerHTML = `
      <img src="${mainImg}" alt="${place.name}" class="place-card-image" onerror="this.src='assets/hero.jpg'">
      <div class="place-card-content">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        <div class="place-card-meta">
          <span class="category-badge">${place.category}</span>
          <span class="rating-badge">⭐ ${place.rating}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => {
      navigateToPlace(place);
    });
    
    placesGrid.appendChild(card);
  });
}

function navigateToPlace(place) {
  localStorage.setItem('selectedPlace', JSON.stringify(place));
  window.location.href = 'place.html';
}


/* ===== PLACE DETAILS PAGE ===== */
function initPlaceDetails() {
  const backCityBtn = document.getElementById('backCityBtn');
  const backCityPageBtn = document.getElementById('backCityPageBtn');
  const placeData = localStorage.getItem('selectedPlace');
  
  if (!placeData) {
    window.location.href = 'index.html';
    return;
  }

  selectedPlace = JSON.parse(placeData);
  
  // Populate details
  document.getElementById('detailsName').innerText = selectedPlace.name;
  document.getElementById('detailsDescription').innerText = selectedPlace.description || selectedPlace.category;
  document.getElementById('detailsRating').innerText = selectedPlace.rating || '4.0';
  document.getElementById('detailsCategory').innerText = selectedPlace.category;
  
  const mainImg = (selectedPlace.images && selectedPlace.images.length) ? selectedPlace.images[0] : (selectedPlace.image || 'assets/hero.jpg');
  const detailsMainImage = document.getElementById('detailsMainImage');
  detailsMainImage.src = mainImg;
  detailsMainImage.onerror = function() { this.src = 'assets/hero.jpg'; };

  // Map link
  const mapLink = document.getElementById('detailsMapLink');
  if (mapLink) {
    mapLink.href = selectedPlace.map || '#';
  }

  // Features
  const featuresList = document.getElementById('detailsFeaturesList');
  if (featuresList && selectedPlace.features && selectedPlace.features.length) {
    featuresList.innerHTML = selectedPlace.features
      .map(f => `<div class="feature-tag">${f}</div>`)
      .join('');
  }

  // Thumbnails
  const thumbsContainer = document.getElementById('detailsThumbs');
  if (thumbsContainer && selectedPlace.images && selectedPlace.images.length > 1) {
    thumbsContainer.innerHTML = selectedPlace.images
      .slice(0, 4)
      .map((img, i) => `
        <img src="${img}" alt="thumb ${i}" onerror="this.src='assets/hero.jpg'" style="cursor: pointer;" onclick="document.getElementById('detailsMainImage').src='${img}'">
      `)
      .join('');
  }

  // Back buttons
  if (backCityBtn) {
    backCityBtn.addEventListener('click', goBackToCity);
  }
  if (backCityPageBtn) {
    backCityPageBtn.addEventListener('click', goBackToCity);
  }
}

function goBackToCity() {
  localStorage.removeItem('selectedPlace');
  window.history.back();
}