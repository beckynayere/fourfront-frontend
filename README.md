# Investment Club Dashboard

A modern, responsive membership dashboard for an investment club built with Bootstrap 5.

## Features Implemented

### 🎨 Bootstrap CDN Integration
- **CSS**: Bootstrap 5.3.2 via jsDelivr CDN
- **JavaScript**: Bootstrap Bundle (includes Popper)
- **Icons**: Bootstrap Icons 1.11.1

### ✨ Smooth Animations & Transitions
- **Fade-in animations**: Cards animate in with staggered delays on page load
- **Hover effects**: Stat cards lift and scale on hover with smooth transitions
- **Collapse transitions**: Membership cards smoothly expand/collapse
- **Icon rotation**: Chevron icons rotate when accordion expands

### 🌙 Dark Mode Toggle
- Fully functional dark/light mode switch in the navbar
- Persists user preference in localStorage
- Smooth color transitions between themes
- Custom dark theme with gradient backgrounds

### ⏳ Loading Spinner
- Full-page loading overlay on initial page load
- Automatically hides after 800ms
- Smooth fade-out transition
- Bootstrap's built-in spinner component

### 🔢 Animated Counters
- Numbers animate from 0 to target value
- Smooth easing animation over 2 seconds
- Triggers after loading spinner hides
- Uses requestAnimationFrame for smooth performance

### 📚 Bootstrap Icons
- Used throughout for visual consistency
- Icons include: gem, moon/sun, info-circle, person-fill, award, currency-exchange, envelope, graph icons, and more

## Design Decisions

### 1. Color Scheme
- **Primary**: Bootstrap's default primary (purple/blue gradient)
- **Background**: Light gray (#f5f5f5) for light mode, deep navy (#1a1a2e) for dark mode
- **Accents**: Gold/yellow for premium feel (verified badge)

### 2. Typography
- Bootstrap's default sans-serif font stack
- Clear hierarchy with headings and small text
- Gradient text effect on stat numbers for visual interest

### 3. Layout
- Responsive grid: 2 columns on mobile, 4 columns on desktop
- Card-based design with shadows for depth
- Generous spacing with Bootstrap utility classes

### 4. User Experience
- Immediate visual feedback on interactions
- Form validation with error messages
- Loading states on form submission
- Accessible color contrasts

## File Structure
```
investment-club/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom styles & animations
├── js/
│   └── script.js       # JavaScript functionality
└── README.md           # This file
```

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Bootstrap 5 requires no polyfills for these browsers

## Performance Considerations
- CDN delivery for Bootstrap resources
- CSS animations use transform for GPU acceleration
- requestAnimationFrame for counter animations
- Lazy loading of non-critical resources
