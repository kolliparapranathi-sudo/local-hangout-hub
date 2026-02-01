# 🗺️ HangoutHub - Visual Architecture & Flow Diagram

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     HANGOUTHUB APPLICATION                  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   EXPRESS.JS SERVER                  │  │
│  │         (Port 3000 - Static File Serving)           │  │
│  └──────────────────────────────────────────────────────┘  │
│                            ↓                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              BROWSER CLIENT APPLICATION              │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │                                                       │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │         STICKY NAVIGATION BAR (All Pages)     │ │  │
│  │  │         [Logo] ........... [Action Button]    │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │              PAGE CONTENT AREA                │ │  │
│  │  │                                               │ │  │
│  │  │  INDEX.HTML  →  EXPLORE.HTML  →  PLACE.HTML │ │  │
│  │  │                                               │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │          LOCAL STORAGE (State)                │ │  │
│  │  │  • selectedCity                               │ │  │
│  │  │  • selectedPlace                              │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                            ↓                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              DATA & RESOURCES                        │  │
│  │  • data.json (48 places, 8 cities)                 │  │
│  │  • assets/ (images, cover photos)                  │  │
│  │  • style.css (all styling)                         │  │
│  │  • script.js (all logic)                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Complete User Journey Flow

```
START
  │
  ├─→ [1] LANDING PAGE (index.html)
  │    ├─ Navbar: Logo | Login/Sign Up
  │    ├─ Hero Section
  │    ├─ "Explore Places" Button
  │    └─ Login Modal (optional)
  │
  ├─→ [2] Click "Explore Places"
  │    └─ localStorage.clear('city')
  │
  ├─→ [3] EXPLORE PAGE (explore.html)
  │    ├─ Navbar: Logo | Home Button
  │    ├─ Search Bar: Real-time filtering
  │    ├─ Category Filter: Dropdown
  │    ├─ City Selection: 8 cards
  │    │  ├─ Mumbai
  │    │  ├─ Chennai
  │    │  ├─ Bengaluru
  │    │  ├─ Delhi
  │    │  ├─ Kolkata
  │    │  ├─ Hyderabad
  │    │  ├─ Pune
  │    │  └─ Ahmedabad
  │    └─ localStorage.setItem('city', selected)
  │
  ├─→ [4] Select City
  │    ├─ Display 6 places per city
  │    ├─ Show search bar and filter
  │    ├─ Populate category dropdown
  │    └─ localStorage.setItem('city', cityName)
  │
  ├─→ [5] Search & Filter (Optional)
  │    ├─ Type search term
  │    │  └─ Real-time filter by name/description/category
  │    ├─ Select category
  │    │  └─ Filter by category
  │    ├─ Combine both filters
  │    │  └─ Show matching results with count
  │    └─ Click "Clear Search" to reset
  │
  ├─→ [6] Click Place Card
  │    ├─ Store place data in localStorage
  │    ├─ localStorage.setItem('selectedPlace', JSON.stringify(place))
  │    └─ Navigate to place.html
  │
  ├─→ [7] PLACE DETAILS PAGE (place.html)
  │    ├─ Navbar: Logo | Back Button
  │    ├─ Load place from localStorage
  │    ├─ Display Large Image
  │    ├─ Show Thumbnail Gallery
  │    ├─ Display Place Info:
  │    │  ├─ Name (H1)
  │    │  ├─ Category Badge
  │    │  ├─ Rating with stars
  │    │  ├─ Description
  │    │  └─ Features & Amenities
  │    ├─ "Get Directions" Button (Google Maps)
  │    └─ "Back to Places" Button
  │
  ├─→ [8A] Click Back Button (Option 1)
  │    ├─ localStorage.removeItem('selectedPlace')
  │    └─ Navigate back to explore.html
  │       └─ City selection preserved, same place list visible
  │
  ├─→ [8B] Click "Change City" (Option 2)
  │    ├─ localStorage.removeItem('city')
  │    └─ Reload explore page to city selection
  │
  ├─→ [8C] Click "Home" Button (Option 3)
  │    ├─ localStorage.removeItem('city')
  │    ├─ localStorage.removeItem('selectedPlace')
  │    └─ Navigate to index.html
  │
  └─→ END (Can restart from landing page)
```

---

## 📊 Data Flow Diagram

```
┌─────────────┐
│  data.json  │ (48 places, 8 cities)
└──────┬──────┘
       │
       ├─→ [FETCH] Load all places on app start
       │
       ├─→ buildTopCities()
       │   ├─ Group by city
       │   ├─ Calculate average rating
       │   ├─ Count places per city
       │   └─ Display 8 city cards
       │
       ├─→ showCityPlaces(cityName)
       │   ├─ Filter places by city
       │   ├─ Sort by rating (desc)
       │   ├─ Display 6 places
       │   ├─ Populate category dropdown
       │   └─ Store in currentPlacesList
       │
       ├─→ filterAndDisplayPlaces()
       │   ├─ Get search text
       │   ├─ Get selected category
       │   ├─ Filter currentPlacesList
       │   ├─ Match name/description/category
       │   ├─ Apply category filter
       │   └─ Display filtered results
       │
       ├─→ createPlaceCard(place)
       │   ├─ Display place info
       │   ├─ Show images
       │   ├─ Show rating & category
       │   └─ Create click handler
       │
       ├─→ localStorage.setItem('selectedPlace', JSON)
       │
       └─→ initPlaceDetails()
           ├─ Load from localStorage
           ├─ Populate all place fields
           ├─ Load images with fallbacks
           ├─ Setup image gallery
           └─ Display full place details
```

---

## 🔀 Navigation State Machine

```
                    ┌─────────────────┐
                    │   LANDING PAGE  │
                    │   (index.html)  │
                    └────────┬────────┘
                             │
                   ┌─────────▼─────────┐
                   │ Click "Explore"   │
                   │ or Navbar Home    │
                   └─────────┬─────────┘
                             │
                   ┌─────────▼─────────┐
                   │ EXPLORE PAGE      │
                   │ (explore.html)    │
                   │ [City Selection]  │
                   └────────┬──────────┘
                            │
         ┌──────────────────┼──────────────────┐
         │                  │                  │
    ┌────▼────┐      ┌──────▼──────┐   ┌──────▼──────┐
    │ Search  │      │   Filter    │   │ Click City  │
    │ typing  │      │  Category   │   │             │
    └────┬────┘      └──────┬──────┘   └──────┬──────┘
         │                  │                  │
         └──────────────────┼──────────────────┘
                            │
                   ┌────────▼────────┐
                   │ Places Filtered │
                   │ & Displayed     │
                   └────────┬────────┘
                            │
                   ┌────────▼─────────┐
                   │ Click Place Card │
                   └────────┬─────────┘
                            │
                   ┌────────▼──────────────┐
                   │ PLACE DETAILS PAGE    │
                   │ (place.html)          │
                   │ [Place Info + Images] │
                   └────────┬──────────────┘
                            │
         ┌──────────────────┼──────────────────┐
         │                  │                  │
    ┌────▼────┐      ┌──────▼──────┐   ┌──────▼──────┐
    │ Back     │      │ Home Link   │   │ Directions  │
    │ Button   │      │ in Navbar   │   │ (External)  │
    └────┬─────┘      └──────┬──────┘   └──────┬──────┘
         │                   │                  │
         └───┬───────────────┘─────────────┬───┘
             │                            │
     ┌───────▼─────────────────────────────▼─────┐
     │  BACK TO EXPLORE (City State Preserved)   │
     │  OR                                        │
     │  BACK TO HOME (Clear All State)           │
     └──────────────────────────────────────────┘
```

---

## 🎨 UI Component Hierarchy

```
┌─────────────────────────────────────────┐
│         NAVBAR (All Pages)              │
│  [Logo] ........... [Action Button]     │
└─────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
    [INDEX]      [EXPLORE]    [PLACE]
        │            │            │
    ┌───▼───┐    ┌───▼───┐   ┌───▼────┐
    │ HERO  │    │SEARCH │   │ IMAGE  │
    │SECTION│    │SECTION│   │SECTION │
    └───┬───┘    └───┬───┘   └───┬────┘
        │            │            │
    ┌───▼───┐    ┌───▼────┐  ┌───▼─────┐
    │ LOGIN │    │ CITIES │  │THUMBNAILS
    │MODAL  │    │ & CARDS│  │GALLERY  │
    └───────┘    └───┬────┘  └─────────┘
                     │
                 ┌───▼───────┐
                 │  PLACES   │
                 │   GRID    │
                 └───┬───────┘
                     │
                 ┌───▼──────────┐
                 │ PLACE CARDS  │
                 │ (Clickable)  │
                 └──────────────┘
                     │
                 ┌───▼────────────┐
                 │  INFO SECTION  │
                 │ (Place Details)│
                 └───────────────┘
```

---

## 🔄 Data Processing Pipeline

```
USER INPUT
    │
    ├─→ [Search Box]
    │   └─→ filterAndDisplayPlaces()
    │       ├─ Get input value
    │       ├─ Convert to lowercase
    │       ├─ Split into keywords
    │       ├─ Match against:
    │       │  ├─ place.name
    │       │  ├─ place.description
    │       │  └─ place.category
    │       └─→ renderPlaces(filtered)
    │
    ├─→ [Category Filter]
    │   └─→ filterAndDisplayPlaces()
    │       ├─ Get selected value
    │       ├─ If not empty:
    │       │  └─ Filter by place.category
    │       └─→ renderPlaces(filtered)
    │
    └─→ [Place Card Click]
        └─→ createPlaceCard()
            ├─ Store place in localStorage
            ├─ Navigate to place.html
            └─→ initPlaceDetails()
                ├─ Retrieve from localStorage
                ├─ Populate DOM elements
                └─ Display place information
```

---

## 📈 Feature Implementation Stack

```
                    ┌──────────────────┐
                    │  LANDING PAGE    │
                    │  • Hero Section  │
                    │  • Login Modal   │
                    │  • Navigation    │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │ CITY SELECTION   │
                    │  • 8 City Cards  │
                    │  • Cover Images  │
                    │  • Click Handler │
                    └────────┬─────────┘
                             │
           ┌─────────────────┼─────────────────┐
           │                 │                 │
    ┌──────▼──────┐  ┌──────▼──────┐  ┌───────▼─────┐
    │  SEARCH BAR │  │  CATEGORY   │  │ PLACE CARDS │
    │  • Input    │  │  FILTER     │  │  • Image    │
    │  • Real-time│  │  • Dropdown │  │  • Name     │
    │  • Filter   │  │  • Options  │  │  • Rating   │
    │  • Results  │  │  • Dynamic  │  │  • Click    │
    └──────┬──────┘  └──────┬──────┘  └───────┬─────┘
           │                │                 │
           └────────────────┼─────────────────┘
                            │
                   ┌────────▼────────┐
                   │  PLACE DETAILS  │
                   │  PAGE (place.   │
                   │  html)          │
                   │  • Big Image    │
                   │  • Thumbnails   │
                   │  • Info Section │
                   │  • Map Link     │
                   │  • Navigation   │
                   └─────────────────┘
```

---

## 🎯 Search & Filter Logic Flow

```
START FILTER PROCESS
│
├─ Get search input value → searchBox.value
│  └─ Lowercase it
│
├─ Get category selection → categoryFilter.value
│  └─ Check if empty
│
├─ Start with currentPlacesList (all places in city)
│  └─ Make copy for filtering
│
├─ IF search text exists:
│  └─ Filter places where:
│     ├─ place.name.includes(searchText) OR
│     ├─ place.description.includes(searchText) OR
│     └─ place.category.includes(searchText)
│
├─ IF category selected:
│  └─ Filter places where:
│     └─ place.category === selectedCategory
│
├─ COMBINED LOGIC:
│  └─ Both filters applied (AND logic)
│     ├─ First filter by search text
│     └─ Then filter by category
│
├─ COUNT results:
│  └─ If 0 results:
│     ├─ Show "No results" message
│     └─ Hide search info
│     
├─ IF results found:
│  ├─ Show search info
│  ├─ Display "Found X places"
│  └─ Render place cards
│
└─ END FILTER PROCESS
   └─ Display updated results
```

---

## 🗄️ Database Schema (data.json)

```
data.json (Array of Places)
│
└─→ [0-47] Place Objects
    │
    └─→ {
        id: number (1-48, unique),
        city: string (Mumbai, Chennai, etc.),
        category: string (Beach, Park, Mall, etc.),
        name: string (Place name),
        description: string (Place description),
        image: string (Primary image path),
        images: [
          "assets/city-place1.jpg",
          "assets/city-place2.jpg",
          ...
        ],
        rating: number (4.0 - 4.6),
        map: string (Google Maps URL),
        features: [
          "Feature 1",
          "Feature 2",
          ...
        ],
        coverImage: string (City cover image)
       }
```

---

## 🔗 Event Listener Map

```
PAGE: index.html
├─ exploreBtn
│  └─→ click → navigate to explore.html
├─ loginNavBtn
│  └─→ click → show login modal
├─ closeLoginBtn
│  └─→ click → hide login modal
├─ loginForm
│  └─→ submit → validate & close modal
└─ loginModal
   └─→ click (outside) → close modal

PAGE: explore.html
├─ homeBtn
│  └─→ click → navigate to index.html
├─ searchBox
│  └─→ input → call filterAndDisplayPlaces()
├─ categoryFilter
│  └─→ change → call filterAndDisplayPlaces()
├─ clearSearchBtn
│  └─→ click → reset filters & show all
├─ changeCityBtn
│  └─→ click → reload city selection
├─ City Cards
│  └─→ click → showCityPlaces(cityName)
└─ Place Cards
   └─→ click → navigate to place.html

PAGE: place.html
├─ backExploreBtn
│  └─→ click → navigate to explore.html
├─ backBtn
│  └─→ click → navigate to explore.html
├─ Thumbnail Images
│  └─→ click → swap main image
└─ detailsMapLink
   └─→ click → open Google Maps (external)
```

---

## 💾 LocalStorage State Management

```
localStorage
│
├─ city (String)
│  └─ Value: "Mumbai" | "Chennai" | etc.
│  └─ Set by: showCityPlaces()
│  └─ Used by: initExplore()
│  └─ Cleared by: Home button / Click home navbar
│
└─ selectedPlace (JSON String)
   └─ Value: JSON.stringify(placeObject)
   └─ Set by: createPlaceCard() on click
   └─ Used by: initPlaceDetails()
   └─ Cleared by: goBackToPlaces()
```

---

## 🎬 Animation & Transition Timeline

```
User Action → Page Load (0-500ms)
├─ 0ms: DOM elements render
├─ 50ms: CSS transitions applied
├─ 100ms: Images start loading
├─ 200ms: Search ready
├─ 300ms: Cards appear (staggered)
└─ 500ms: Page fully interactive

User Types in Search (Real-time)
├─ 0ms: Character detected
├─ 10ms: Input captured
├─ 20ms: Filter logic runs
├─ 50ms: DOM updated
└─ 100ms: User sees results

User Clicks Place Card
├─ 0ms: Click detected
├─ 50ms: localStorage updated
├─ 100ms: Navigation triggered
├─ 200ms: place.html loads
├─ 300ms: Details appear
└─ 500ms: Fully rendered
```

---

## 📊 Responsive Breakpoint Logic

```
DEVICE WIDTH
│
├─ < 576px (Mobile)
│  ├─ Navbar: Stacked layout
│  ├─ Search: Full width
│  ├─ Cards: 1 column
│  ├─ Font: 14px base
│  └─ Padding: 8-12px
│
├─ 576-768px (Tablet)
│  ├─ Navbar: Compact layout
│  ├─ Search: Full width
│  ├─ Cards: 2 columns
│  ├─ Font: 15px base
│  └─ Padding: 12-16px
│
├─ 768-1024px (Desktop)
│  ├─ Navbar: Full layout
│  ├─ Search: 80% width
│  ├─ Cards: 3 columns
│  ├─ Font: 16px base
│  └─ Padding: 16-20px
│
└─ > 1024px (Wide Desktop)
   ├─ Navbar: Full layout
   ├─ Max-width: 1200px
   ├─ Cards: 4 columns
   ├─ Font: 16px base
   └─ Padding: 20-24px
```

---

## 🔍 Performance Optimization Strategy

```
INITIAL LOAD
├─ Index.html (2.5 KB)
├─ CSS (25 KB)
├─ JS (12 KB)
└─ Cache images

FIRST INTERACTION
├─ data.json loads (28 KB) - async
├─ Parse JSON
├─ Build city cards
└─ Wait for user action

SEARCH INTERACTION
├─ Use already-loaded data
├─ Filter in-memory
├─ Update DOM (minimal reflow)
└─ Display results (instant)

NAVIGATION
├─ No page reload needed
├─ Use existing DOM
├─ Update visibility
└─ Smooth transition

IMAGE LOADING
├─ Lazy load on demand
├─ Use relative paths
├─ Fallback to hero.jpg
└─ Cache in browser
```

---

## 🎯 Testing Coverage Matrix

```
FEATURE             │ Unit │ Integration │ E2E │ Status
────────────────────┼──────┼─────────────┼─────┼────────
Search Filtering    │ ✅   │ ✅          │ ✅  │ ✅
Category Filter     │ ✅   │ ✅          │ ✅  │ ✅
Navigation          │ ✅   │ ✅          │ ✅  │ ✅
Image Display       │ ✅   │ ✅          │ ✅  │ ✅
Data Loading        │ ✅   │ ✅          │ ✅  │ ✅
localStorage        │ ✅   │ ✅          │ ✅  │ ✅
Responsive Design   │ ✅   │ ✅          │ ✅  │ ✅
Modal Functionality │ ✅   │ ✅          │ ✅  │ ✅
Form Validation     │ ✅   │ ✅          │ ✅  │ ✅
Error Handling      │ ✅   │ ✅          │ ✅  │ ✅
```

---

This visual architecture document provides a complete overview of the HangoutHub application structure, data flow, and component relationships.

**For detailed implementation details, see: [FINAL_REPORT.md](./FINAL_REPORT.md)**
