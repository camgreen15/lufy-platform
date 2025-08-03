# Lufy Platform Style Guide

## 🎨 Design System Overview

This guide documents the visual design system for Lufy, a multi-tenant SaaS platform for music creators. The design emphasizes **dark themes**, **glass-morphism effects**, **neon accents**, and **interactive backgrounds** to create a modern, immersive experience.

---

## 🎯 Core Design Principles

### 1. **Background Always Visible**
- The WebGL fluid simulation background must always be visible and interactive
- Content layers above the background should allow background interaction
- Use proper z-index layering and pointer event management

### 2. **Glass-Morphism First**
- All cards and containers use backdrop-blur effects
- Transparent backgrounds with subtle borders
- Layered depth through opacity and blur

### 3. **Neon Accent System**
- Strategic use of neon colors for highlights and CTAs
- Gradient combinations for premium feel
- Animated glow effects for primary actions

---

## 🌈 Color Palette

### Primary Colors
```css
--neon-blue: #00d4ff;     /* Primary brand color */
--neon-purple: #8b5cf6;   /* Secondary brand color */
--neon-pink: #ff006e;     /* Accent color */
```

### Dark Theme Base
```css
--dark-900: #0f0f23;      /* Primary background */
--dark-800: #16213e;      /* Secondary background */
--dark-700: #1a1a2e;      /* Tertiary background */
```

### Semantic Colors
```css
--text-primary: #ffffff;   /* Primary text */
--text-secondary: #d1d5db; /* Secondary text (gray-300) */
--text-muted: #9ca3af;     /* Muted text (gray-400) */
--text-subtle: #6b7280;    /* Subtle text (gray-500) */
```

---

## 📝 Typography

### Font Stack
```css
font-family: 'Poppins', sans-serif; /* Headings & UI */
font-family: 'Inter', sans-serif;   /* Body text (fallback) */
```

### Typography Scale
```css
/* Headings */
.text-4xl { font-size: 2.25rem; }  /* Hero titles */
.text-3xl { font-size: 1.875rem; } /* Section titles */
.text-2xl { font-size: 1.5rem; }   /* Card titles */
.text-xl { font-size: 1.25rem; }   /* Subtitles */
.text-lg { font-size: 1.125rem; }  /* Large body */

/* Body Text */
.text-base { font-size: 1rem; }    /* Default body */
.text-sm { font-size: 0.875rem; }  /* Small text */
.text-xs { font-size: 0.75rem; }   /* Tiny text */
```

### Font Weights
```css
.font-bold { font-weight: 700; }     /* Headings */
.font-semibold { font-weight: 600; } /* Subheadings */
.font-medium { font-weight: 500; }   /* Buttons */
.font-normal { font-weight: 400; }   /* Body text */
```

---

## 🏗️ Layout Structure

### Page Architecture
```html
<body class="text-white min-h-screen">
    <!-- WebGL Background (Always Present) -->
    <canvas id="fluid-canvas"></canvas>
    
    <!-- Content Layer -->
    <div class="content-layer">
        <!-- Header -->
        <header class="interactive" style="pointer-events: auto;">
            <!-- Navigation content -->
        </header>
        
        <!-- Main Content -->
        <main style="pointer-events: none;">
            <!-- Sections with floating elements -->
            <section class="relative" style="pointer-events: none;">
                <!-- Floating Background Elements -->
                <div class="absolute inset-0 overflow-hidden">
                    <div class="floating-element ..."></div>
                </div>
                
                <!-- Interactive Content -->
                <div class="interactive" style="pointer-events: auto;">
                    <!-- Cards, buttons, forms -->
                </div>
            </section>
        </main>
    </div>
</body>
```

### Z-Index Layers
```css
/* Background */
#fluid-canvas { z-index: 1; }

/* Content Layer */
.content-layer { z-index: 5; }

/* Interactive Elements */
.interactive { z-index: 10; }

/* Header/Navigation */
header { z-index: 50; }

/* Modals/Overlays */
.modal { z-index: 50; }
```

---

## 🎭 Component Patterns

### Glass-Morphism Cards
```css
.glass-card {
    backdrop-filter: blur(16px);
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 1rem;
}

/* Hover States */
.glass-card:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
}
```

### Neon Buttons
```css
/* Primary CTA */
.btn-primary {
    background: linear-gradient(to right, #00d4ff, #8b5cf6);
    animation: glow 2s ease-in-out infinite alternate;
}

/* Secondary Button */
.btn-secondary {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(16px);
}
```

### Floating Elements
```css
.floating-element {
    animation: float 6s ease-in-out infinite;
    opacity: 0.1;
    filter: blur(40px);
}

.floating-element:nth-child(2) { animation-delay: -2s; }
.floating-element:nth-child(3) { animation-delay: -4s; }
```

---

## ✨ Animation System

### Keyframe Animations
```css
@keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-20px) rotate(1deg); }
    66% { transform: translateY(-10px) rotate(-1deg); }
}

@keyframes glow {
    0% { box-shadow: 0 0 5px rgba(0, 212, 255, 0.5); }
    100% { box-shadow: 0 0 20px rgba(0, 212, 255, 0.8); }
}

@keyframes slide-up {
    0% { transform: translateY(20px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
}

@keyframes fade-in {
    0% { opacity: 0; }
    100% { opacity: 1; }
}
```

### Animation Classes
```css
.animate-float { animation: float 6s ease-in-out infinite; }
.animate-glow { animation: glow 2s ease-in-out infinite alternate; }
.animate-slide-up { animation: slide-up 0.5s ease-out; }
.animate-fade-in { animation: fade-in 0.5s ease-out; }
```

---

## 🎮 Interactive Elements

### Pointer Events Management
```css
/* Content Layer - Block all interactions by default */
.content-layer {
    pointer-events: none;
}

.content-layer * {
    pointer-events: none;
}

/* Interactive Elements - Allow interactions */
.content-layer .interactive {
    pointer-events: auto;
}

.content-layer .interactive * {
    pointer-events: auto;
}
```

### Hover Effects
```css
/* Card Hover */
.card-hover:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
}

/* Button Hover */
.btn-hover:hover {
    transform: scale(1.05);
    box-shadow: 0 10px 25px rgba(0, 212, 255, 0.2);
}
```

---

## 🔧 Technical Requirements

### Required Dependencies
```html
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">

<!-- WebGL Controls (if needed) -->
<script type="text/javascript" src="WebGL-Fluid-Simulation/dat.gui.min.js"></script>

<!-- WebGL Fluid Simulation -->
<script type="text/javascript" src="WebGL-Fluid-Simulation/script.js"></script>
```

### Tailwind Configuration
```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'dark': {
                    700: '#1a1a2e',
                    800: '#16213e', 
                    900: '#0f0f23'
                },
                'neon-blue': '#00d4ff',
                'neon-purple': '#8b5cf6',
                'neon-pink': '#ff006e'
            },
            fontFamily: {
                'poppins': ['Poppins', 'sans-serif']
            }
        }
    }
}
```

---

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
.container { max-width: 100%; }

/* Tablet */
@media (min-width: 768px) {
    .md\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
    .lg\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
}

/* Large Desktop */
@media (min-width: 1280px) {
    .xl\:max-w-7xl { max-width: 80rem; }
}
```

### Mobile Considerations
- Touch-friendly button sizes (minimum 44px)
- Simplified navigation for mobile
- Reduced animation complexity on mobile
- Optimized WebGL performance settings

---

## ✅ Implementation Checklist

### For Every New Page:
- [ ] Include WebGL canvas background
- [ ] Wrap content in `.content-layer`
- [ ] Add floating background elements
- [ ] Use proper pointer event management
- [ ] Apply glass-morphism to cards
- [ ] Include neon accent colors
- [ ] Add hover animations
- [ ] Test background interaction
- [ ] Verify responsive design
- [ ] Check accessibility

### Quality Assurance:
- [ ] Background always visible and interactive
- [ ] All interactive elements work properly
- [ ] Consistent color usage
- [ ] Smooth animations
- [ ] Mobile responsiveness
- [ ] Performance optimization

---

---

## 🧩 Component Library

### Navigation Cards
```html
<div class="interactive backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer group" style="pointer-events: auto;">
    <div class="flex items-center space-x-4 mb-4">
        <div class="w-12 h-12 rounded-full bg-neon-purple/20 flex items-center justify-center group-hover:bg-neon-purple/30 transition-colors">
            <i class="fa-solid fa-music text-neon-purple text-xl"></i>
        </div>
        <div>
            <h3 class="text-lg font-semibold">Card Title</h3>
            <p class="text-sm text-gray-400">Card description</p>
        </div>
    </div>
    <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">Action text</span>
        <i class="fa-solid fa-arrow-right text-gray-400 group-hover:text-neon-purple transition-colors"></i>
    </div>
</div>
```

### Primary CTA Card
```html
<div class="backdrop-blur-lg bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-white/20 rounded-2xl p-8 mb-8 relative overflow-hidden interactive" style="pointer-events: auto;">
    <div class="absolute top-0 right-0 w-32 h-32 bg-neon-blue opacity-10 blur-2xl rounded-full -mr-10 -mt-10"></div>

    <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between">
        <div class="mb-6 md:mb-0">
            <h2 class="text-2xl font-bold font-poppins mb-3 flex items-center">
                <i class="fa-solid fa-globe text-neon-blue mr-3"></i>
                Primary Action
            </h2>
            <p class="text-gray-300 mb-4 text-lg">Description of the primary action</p>
        </div>

        <button class="interactive bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium py-4 px-8 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-neon-purple/20 animate-glow text-lg" style="pointer-events: auto;">
            <i class="fa-solid fa-edit mr-2"></i>
            Action Button
        </button>
    </div>
</div>
```

### Modal Structure
```html
<div id="modal" class="fixed inset-0 z-50 hidden bg-black/50 backdrop-blur-sm">
    <div class="flex items-center justify-center min-h-screen p-4">
        <div class="backdrop-blur-lg bg-dark-800/90 border border-white/20 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-slide-up">
            <!-- Modal Header -->
            <div class="flex items-center justify-between p-6 border-b border-white/10">
                <h3 class="text-xl font-bold font-poppins">Modal Title</h3>
                <button class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <i class="fa-solid fa-times"></i>
                </button>
            </div>

            <!-- Modal Content -->
            <div class="p-6">
                <!-- Content here -->
            </div>
        </div>
    </div>
</div>
```

---

## 🎨 Color Usage Guidelines

### When to Use Each Color

**Neon Blue (#00d4ff)**
- Primary brand elements
- Main CTAs and buttons
- Navigation highlights
- Success states
- Links and interactive elements

**Neon Purple (#8b5cf6)**
- Secondary actions
- Feature highlights
- Gradient combinations
- Premium indicators
- Creative/artistic elements

**Neon Pink (#ff006e)**
- Accent elements
- Warning states
- Special promotions
- Energy/excitement indicators
- Call-to-action variations

### Color Combinations
```css
/* Primary Gradient */
background: linear-gradient(to right, #00d4ff, #8b5cf6);

/* Secondary Gradient */
background: linear-gradient(to right, #8b5cf6, #ff006e);

/* Accent Gradient */
background: linear-gradient(to right, #ff006e, #00d4ff);

/* Triple Gradient (Hero elements) */
background: linear-gradient(to right, #00d4ff, #8b5cf6, #ff006e);
```

---

## 📐 Spacing System

### Consistent Spacing Scale
```css
/* Tailwind Spacing (rem values) */
.p-1  { padding: 0.25rem; }  /* 4px */
.p-2  { padding: 0.5rem; }   /* 8px */
.p-3  { padding: 0.75rem; }  /* 12px */
.p-4  { padding: 1rem; }     /* 16px */
.p-6  { padding: 1.5rem; }   /* 24px */
.p-8  { padding: 2rem; }     /* 32px */
.p-12 { padding: 3rem; }     /* 48px */
.p-16 { padding: 4rem; }     /* 64px */
.p-20 { padding: 5rem; }     /* 80px */
```

### Component Spacing Rules
- **Cards**: `p-6` (24px) for standard cards, `p-8` (32px) for feature cards
- **Sections**: `py-8` (32px) for mobile, `py-20` (80px) for desktop
- **Buttons**: `py-3 px-6` (12px/24px) for standard, `py-4 px-8` (16px/32px) for primary
- **Grid Gaps**: `gap-6` (24px) for card grids, `gap-4` (16px) for form elements

---

## 🔤 Icon Usage

### Font Awesome Integration
```html
<!-- Always include Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

### Icon Categories & Usage

**Navigation Icons**
- `fa-music` - Music/Audio related
- `fa-globe` - Website/Site management
- `fa-users` - Community/Fans
- `fa-calendar` - Events/Shows
- `fa-shopping-cart` - Store/Commerce
- `fa-cog` - Settings/Configuration

**Action Icons**
- `fa-edit` - Edit/Modify
- `fa-save` - Save/Confirm
- `fa-times` - Close/Cancel
- `fa-arrow-right` - Navigate/Continue
- `fa-play` - Play/Start
- `fa-download` - Download/Export

**Status Icons**
- `fa-check` - Success/Complete
- `fa-spinner fa-spin` - Loading
- `fa-exclamation-triangle` - Warning
- `fa-info-circle` - Information

### Icon Sizing
```css
.text-xs { font-size: 0.75rem; }   /* 12px - Small icons */
.text-sm { font-size: 0.875rem; }  /* 14px - Default icons */
.text-lg { font-size: 1.125rem; }  /* 18px - Medium icons */
.text-xl { font-size: 1.25rem; }   /* 20px - Large icons */
.text-2xl { font-size: 1.5rem; }   /* 24px - Hero icons */
.text-3xl { font-size: 1.875rem; } /* 30px - Feature icons */
```

---

## 🎯 Accessibility Guidelines

### Color Contrast
- Ensure minimum 4.5:1 contrast ratio for normal text
- Use 3:1 contrast ratio for large text (18px+ or 14px+ bold)
- Test neon colors against dark backgrounds
- Provide alternative indicators beyond color

### Interactive Elements
- Minimum touch target size: 44px × 44px
- Clear focus indicators for keyboard navigation
- Descriptive alt text for images
- Proper ARIA labels for complex interactions

### Motion & Animation
- Respect `prefers-reduced-motion` settings
- Provide option to disable animations
- Keep animations subtle and purposeful
- Avoid flashing or strobing effects

```css
@media (prefers-reduced-motion: reduce) {
    .animate-float,
    .animate-glow,
    .animate-slide-up {
        animation: none;
    }
}
```

---

## 🚀 Performance Considerations

### WebGL Optimization
- Reduce simulation resolution on mobile devices
- Implement frame rate limiting
- Provide fallback for unsupported devices
- Monitor GPU memory usage

### CSS Optimization
- Use `transform` and `opacity` for animations
- Minimize `backdrop-filter` usage on low-end devices
- Implement CSS containment where appropriate
- Use `will-change` sparingly

### Loading Strategy
- Load WebGL script after critical content
- Implement progressive enhancement
- Use CSS-only fallbacks for animations
- Optimize font loading with `font-display: swap`

---

## 📋 Code Standards

### HTML Structure
```html
<!-- Always use semantic HTML -->
<main>
    <section>
        <header>
            <h1>Section Title</h1>
        </header>
        <div class="content">
            <!-- Section content -->
        </div>
    </section>
</main>
```

### CSS Class Naming
- Use Tailwind utility classes primarily
- Create component classes for repeated patterns
- Follow BEM methodology for custom classes
- Keep specificity low

### JavaScript Patterns
```javascript
// Use modern ES6+ syntax
const showModal = () => {
    document.getElementById('modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
};

// Handle errors gracefully
try {
    // WebGL initialization
} catch (error) {
    console.warn('WebGL not supported, using fallback');
    // Implement fallback
}
```

---

*This comprehensive style guide ensures consistency across the entire Lufy platform while maintaining the immersive, modern aesthetic that sets the platform apart.*
