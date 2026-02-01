# HangoutHub - Testing Guide

## Quick Start

### 1. Start the Server
```bash
cd c:\Users\kolli\OneDrive\Desktop\local-hangout-hub
node server.js
# Server will run on http://localhost:3000
```

### 2. Open in Browser
Navigate to: `http://localhost:3000`

---

## Testing Workflow

### ✅ Test 1: Landing Page
**Steps:**
1. Load `http://localhost:3000`
2. Verify navbar appears with "HangoutHub" logo and "Login / Sign Up" button
3. Verify hero section with title and "Explore Places" button
4. Click "Explore Places" → Should navigate to explore.html
5. Click "Login / Sign Up" → Should open login modal
6. Close modal → Click anywhere outside modal or close button

**Expected Results:**
- Navbar sticky at top
- Hero content centered and responsive
- Modal opens/closes smoothly
- Navigation works without errors

---

### ✅ Test 2: Explore Page - City Selection
**Steps:**
1. Click "Explore Places" on home page (or go to `/explore.html`)
2. Verify navbar shows "← Home" button
3. Verify search bar and category filter visible
4. Verify 8 city cards displayed (Mumbai, Chennai, etc.)
5. Each city card shows: city name, count of places, average rating
6. Click on a city card (e.g., Mumbai)

**Expected Results:**
- City selected and persisted in localStorage
- Page shows "Hangouts in Mumbai" heading
- 6 places display below
- Search bar and filters available
- "Change City" and search results info appears

---

### ✅ Test 3: Search Functionality
**Steps:**
1. Select a city (e.g., Mumbai)
2. In search bar, type "Beach"
3. Verify places filter in real-time
4. See "Found X places matching your search" message
5. Clear search by clicking "Clear Search" button
6. Verify all places show again

**Expected Results:**
- Search filters by name, description, category
- Results update as you type
- Found X message displays
- Clear button resets search
- All places show when cleared

---

### ✅ Test 4: Category Filter
**Steps:**
1. Select a city
2. Click category dropdown
3. Select a category (e.g., "Beach")
4. Verify only places in that category show

**Expected Results:**
- Dropdown shows all categories from data
- Filtering works correctly
- "Found X places" message updates
- Combining search + category filter works

---

### ✅ Test 5: Place Card Navigation
**Steps:**
1. Select a city and view places
2. Click on any place card (e.g., "Juhu Beach")
3. Verify navigation to place.html

**Expected Results:**
- Page navigates to place.html
- URL shows place.html
- Place details load correctly
- No JavaScript errors in console

---

### ✅ Test 6: Place Details Page
**Steps:**
1. View a place from explore page
2. Verify all details display:
   - Large place image
   - Place name (H1)
   - Category badge
   - Rating (stars)
   - Description/About section
   - Features & Amenities list
3. Scroll down to see action buttons
4. Verify thumbnail gallery (if multiple images)
5. Click a thumbnail → main image should swap

**Expected Results:**
- All place data displays correctly
- Images load with fallback support
- Features display as tags
- Thumbnails are clickable and swap main image
- "Get Directions" link is functional
- "Back to Places" button visible

---

### ✅ Test 7: Back Navigation from Place Details
**Steps:**
1. On place details page
2. Click "← Back" button in navbar
3. Verify navigation back to explore page
4. Verify same city is still selected
5. Verify place card still shows

**Expected Results:**
- Returns to explore page
- City selection preserved
- All places for that city display
- localStorage state maintained

---

### ✅ Test 8: Home Navigation
**Steps:**
1. On explore page, click "← Home" in navbar
2. Verify navigation back to index.html
3. Verify landing page loads

**Expected Results:**
- Returns to landing page
- localStorage cleared for city selection
- Can navigate to explore again

---

### ✅ Test 9: Responsive Design
**Steps:**
1. Open app on desktop
2. Press F12 to open DevTools
3. Click responsive design mode (Ctrl+Shift+M)
4. Test on Mobile view (375px width)
5. Test on Tablet view (768px width)
6. Test Navbar responsive
7. Test search bar responsive
8. Test place cards responsive
9. Test modal responsive

**Expected Results:**
- All elements stack properly on mobile
- Text remains readable
- Buttons remain touchable
- Images scale appropriately
- No horizontal scrolling
- Modal centered and accessible

---

### ✅ Test 10: Image Loading
**Steps:**
1. Verify city cover images load
2. Verify place images load
3. Open DevTools Network tab
4. Check image requests
5. Verify fallback (hero.jpg) appears if images are broken

**Expected Results:**
- All images load with correct paths
- Fallback images work if primary fails
- No 404 errors in console

---

## Testing Checklist

### Navigation ✓
- [ ] Landing → Explore
- [ ] Explore → Home
- [ ] Explore → Place Details
- [ ] Place Details → Explore
- [ ] Logo click → Home
- [ ] Navbar buttons functional

### Search & Filter ✓
- [ ] Search by place name works
- [ ] Search by description works
- [ ] Search by category works
- [ ] Real-time filtering works
- [ ] Category dropdown filters correctly
- [ ] Combined search + filter works
- [ ] Clear search button resets
- [ ] Found X message displays

### Display & UI ✓
- [ ] All 8 cities display
- [ ] City cards show images
- [ ] 6 places per city show
- [ ] Place cards show all info
- [ ] Place details page shows all data
- [ ] Images load with fallbacks
- [ ] Navbar sticky positioning
- [ ] Modal opens/closes

### Responsive ✓
- [ ] Mobile view (375px)
- [ ] Tablet view (768px)
- [ ] Desktop view (1200px+)
- [ ] Touch-friendly buttons
- [ ] No horizontal scroll
- [ ] Text readable on all sizes

### Data ✓
- [ ] All 48 places load
- [ ] All 8 cities load
- [ ] All categories available
- [ ] Ratings display correctly
- [ ] Features/Amenities show
- [ ] Maps links are valid

### Console ✓
- [ ] No JavaScript errors
- [ ] No 404s for resources
- [ ] localStorage working
- [ ] All event listeners attached
- [ ] Fetch data successful

---

## Common Issues & Fixes

### Issue: Search not working
**Solution:**
- Check browser console for errors
- Verify searchBox element exists in HTML
- Clear browser cache and reload
- Check if JavaScript loaded correctly

### Issue: Images not loading
**Solution:**
- Verify image paths are correct in data.json
- Check assets folder contains images
- Images should use relative paths (assets/...)
- Fallback to hero.jpg should appear if images missing

### Issue: Navigation not working
**Solution:**
- Check localStorage is not blocked
- Verify button IDs match in HTML and JS
- Check if page elements are loading before JS attaches listeners
- Clear browser cache

### Issue: Place details not showing
**Solution:**
- Verify place.html file exists
- Check localStorage.selectedPlace has data
- Verify all element IDs in place.html match JavaScript
- Check browser console for errors

### Issue: Modal not opening
**Solution:**
- Verify loginModal element exists in HTML
- Check if setupNavbarLogin() is called
- Verify button ID is "loginNavBtn"
- Check CSS hidden class is applied correctly

---

## Data Validation

### Expected Data Counts:
- **Cities**: 8 (Mumbai, Chennai, Bengaluru, Delhi, Kolkata, Hyderabad, Pune, Ahmedabad)
- **Places**: 48 (6 per city)
- **Categories**: 12 (Beach, Park, Mall, Entertainment, Cafe, Gaming, Historical, Religious, Shopping, Nature, Food, Cultural)

### Data Fields per Place:
- id, city, category, name, description
- image, images (array), rating, map
- features (array), coverImage

### Sample Query Results:
```javascript
// All places should have these properties:
place.id       // Unique identifier
place.city     // City name
place.name     // Place name
place.category // Category
place.image    // Single image path
place.images   // Array of images
place.rating   // Rating number (4.0-4.6)
place.features // Array of strings
place.map      // Google Maps link
```

---

## Browser Compatibility Testing

### ✅ Tested On:
- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile Chrome
- Mobile Safari

### Supported Versions:
- ES6 JavaScript (no polyfills needed)
- CSS Grid and Flexbox
- Fetch API
- localStorage

---

## Performance Testing

### Metrics to Check:
1. **Page Load Time**: Should load in < 2 seconds
2. **Search Response**: Should filter instantly (< 100ms)
3. **Image Load**: Should display within 1-2 seconds
4. **Navigation**: Should transition smoothly (< 500ms)

### Tools:
- DevTools Performance tab
- Network tab for image loading
- Console for timing measurements

---

## Deployment Testing (Netlify)

### Pre-deployment Checklist:
- [ ] All links use relative paths
- [ ] No localhost references
- [ ] Images use assets/ relative paths
- [ ] No backend dependencies
- [ ] All static files included
- [ ] HTML meta tags present
- [ ] CSS fully loaded
- [ ] JavaScript loaded after DOM

### Deploy Steps:
1. Build production version
2. Test on Netlify preview
3. Verify all features work
4. Check responsive design
5. Test on mobile devices
6. Verify images load
7. Test navigation flow

---

## Success Criteria

✅ **All tests pass** when:
1. Landing page loads with navbar
2. Login modal opens/closes
3. Explore page shows 8 cities
4. Can select city and see 6 places
5. Search filters places in real-time
6. Category filter works
7. Place cards navigate to place.html
8. Place details display all information
9. Back buttons work correctly
10. All images load with fallbacks
11. Responsive design works on all devices
12. No errors in browser console
13. localStorage preserves state
14. Navigation flow is smooth

---

## Support

For issues:
1. Check browser console for errors
2. Verify all HTML element IDs exist
3. Check data.json for valid JSON
4. Verify image paths in assets folder
5. Check localStorage is not blocked
6. Test in different browsers
7. Clear cache and reload

---

**Last Updated**: 2024
**Status**: Ready for Testing ✅
