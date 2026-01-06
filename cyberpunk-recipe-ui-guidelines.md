# Cyberpunk Health Recipe Aggregator - UI Guidelines

## Overview
A futuristic health recipe app with neon aesthetics, dark backgrounds, and glowing interactive elements.

---

## Color Palette

### Primary Colors
```css
--bg-primary: #0a0015;        /* Deep purple-black */
--bg-secondary: #1a0033;      /* Dark purple */
--bg-card: rgba(26, 0, 51, 0.8); /* Semi-transparent card bg */

--neon-cyan: #00ffff;         /* Primary neon */
--neon-magenta: #ff00ff;      /* Secondary neon */
--neon-pink: #ff1493;         /* Accent pink */
--neon-blue: #0084ff;         /* Electric blue */
--neon-green: #39ff14;        /* Toxic green (for healthy tags) */

--text-primary: #ffffff;      /* White */
--text-secondary: #b3b3ff;    /* Light purple-ish */
--text-glow: #00ffff;         /* Cyan for glowing text */
```

### Health Tag Colors
- **High Protein**: `#ff1493` (Hot pink)
- **Low Calorie**: `#39ff14` (Neon green)
- **Vegan**: `#00ffff` (Cyan)
- **Keto**: `#ff00ff` (Magenta)
- **Low Carb**: `#0084ff` (Electric blue)

---

## Typography

### Fonts
```css
--font-primary: 'Courier New', 'Consolas', monospace;
--font-display: 'Orbitron', 'Share Tech Mono', monospace; /* Optional for headers */
```

### Text Styles
- **Headers (H1)**: 36px, uppercase, letter-spacing: 3px, cyan glow
- **Headers (H2)**: 24px, uppercase, letter-spacing: 2px, magenta glow
- **Body Text**: 16px, normal case, white
- **Small Text**: 12px, uppercase, letter-spacing: 1px
- **Recipe Titles**: 20px, bold, white with subtle glow

---

## Glow Effects

### Text Glow
```css
text-shadow:
  0 0 10px currentColor,
  0 0 20px currentColor,
  0 0 30px currentColor;
```

### Box Glow
```css
box-shadow:
  0 0 10px var(--neon-cyan),
  0 0 20px var(--neon-cyan),
  inset 0 0 20px rgba(0, 255, 255, 0.1);
```

### Button Hover Glow
```css
box-shadow:
  0 0 15px var(--neon-magenta),
  0 0 30px var(--neon-magenta),
  0 0 45px var(--neon-magenta);
```

---

## Layout & Spacing

### Grid System
- Use CSS Grid for recipe card layout
- Gap between cards: 24px
- Cards per row: 3 (desktop), 2 (tablet), 1 (mobile)

### Spacing Scale
```css
--space-xs: 4px;
--space-sm: 8px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
--space-2xl: 48px;
```

### Container
- Max width: 1400px
- Padding: 32px
- Centered with margin auto

---

## Components

### 1. Recipe Card
```
Dimensions: Flexible width, min-height 400px
Background: rgba(26, 0, 51, 0.8)
Border: 2px solid #00ffff
Box Shadow: 0 0 20px #00ffff, inset 0 0 20px rgba(0,255,255,0.1)
Border radius: 0px (sharp corners)
Padding: 20px

Structure:
├── Image (full width, height: 200px, object-fit: cover)
│   └── Cyan border bottom: 2px
├── Title (20px, bold, white, margin-top: 16px)
├── Calories (14px, cyan color, margin-top: 8px)
│   └── Format: "CALORIES: 450 KCAL"
└── Health Tags Container (margin-top: 12px)
    └── Tags (inline, gap: 8px)
```

**Hover Effect:**
- Scale: 1.02
- Box shadow intensifies
- Border color shifts to magenta
- Transition: 0.3s ease

### 2. Search Bar
```
Width: 100%
Max-width: 600px
Height: 50px
Background: rgba(26, 0, 51, 0.6)
Border: 2px solid #ff00ff
Box Shadow: 0 0 15px #ff00ff
Padding: 16px
Font: 16px monospace
Color: white
Placeholder color: rgba(255, 255, 255, 0.5)
Text transform: uppercase

Focus state:
- Box shadow: 0 0 25px #ff00ff, 0 0 50px #ff00ff
- Border color: #00ffff
```

### 3. Health Tags
```
Display: inline-block
Padding: 6px 12px
Font size: 11px
Text transform: uppercase
Letter spacing: 1px
Font weight: bold
Border: 1px solid currentColor
Background: transparent

Glow effect based on tag type:
- HIGH PROTEIN: border & text #ff1493, box-shadow: 0 0 10px #ff1493
- LOW CALORIE: border & text #39ff14, box-shadow: 0 0 10px #39ff14
- VEGAN: border & text #00ffff, box-shadow: 0 0 10px #00ffff
```

### 4. Filter Buttons
```
Padding: 12px 24px
Background: transparent
Border: 2px solid #00ffff
Color: #00ffff
Font: 14px monospace uppercase
Letter spacing: 2px
Cursor: pointer
Transition: 0.3s

Hover:
- Background: rgba(0, 255, 255, 0.1)
- Box shadow: 0 0 20px #00ffff

Active/Selected:
- Background: rgba(0, 255, 255, 0.2)
- Border color: #ff00ff
- Color: #ff00ff
- Box shadow: 0 0 20px #ff00ff
```

### 5. Main Header
```
Text: "CYBERPUNK HEALTH RECIPES" or "NEON NUTRITION"
Font size: 48px
Text transform: uppercase
Letter spacing: 5px
Text align: center
Margin bottom: 48px

Gradient text effect:
background: linear-gradient(90deg, #00ffff, #ff00ff, #00ffff);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
animation: gradient-shift 3s ease infinite;

Text shadow (on the gradient):
filter: drop-shadow(0 0 20px #00ffff);
```

---

## Special Effects

### 1. Scanline Overlay (Optional)
```css
/* Add to body::before */
content: "";
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background: repeating-linear-gradient(
  0deg,
  rgba(0, 255, 255, 0.03),
  rgba(0, 255, 255, 0.03) 1px,
  transparent 1px,
  transparent 2px
);
pointer-events: none;
z-index: 9999;
```

### 2. Grid Background
```css
/* Add to body */
background-image:
  linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px),
  linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px);
background-size: 50px 50px;
```

### 3. Glitch Animation (On Hover - Optional)
```css
@keyframes glitch {
  0% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
  100% { transform: translate(0); }
}
```

### 4. Gradient Shift Animation
```css
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
```

---

## Interactions

### Loading State
- Pulsing cyan/magenta border animation
- Text: "LOADING DATA..." in glowing cyan

### Empty State
- Large glowing icon or text
- Message: "NO RECIPES FOUND" in magenta
- Sub-text: "Try different filters" in white

### Error State
- Red neon glow (#ff0033)
- Message: "ERROR: CONNECTION FAILED" in red
- Retry button with red neon border

---

## Mobile Responsive

### Breakpoints
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

### Mobile Adjustments
- Header font size: 28px
- Card grid: 1 column
- Reduce glow intensity by 50%
- Search bar: full width
- Padding: 16px instead of 32px

---

## Performance Notes

1. **Limit glows**: Use sparingly on important elements only
2. **Reduce animations on mobile**: Lower-end devices may struggle
3. **Image optimization**: Compress recipe images to < 100KB
4. **Backdrop-filter**: Use with caution (performance impact)

---

## Quick Reference - CSS Variables

```css
:root {
  /* Colors */
  --bg-primary: #0a0015;
  --bg-secondary: #1a0033;
  --neon-cyan: #00ffff;
  --neon-magenta: #ff00ff;
  --neon-pink: #ff1493;
  --neon-green: #39ff14;

  /* Spacing */
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;

  /* Effects */
  --glow-cyan: 0 0 20px #00ffff;
  --glow-magenta: 0 0 20px #ff00ff;

  /* Typography */
  --font-mono: 'Courier New', monospace;
}
```

---

## Implementation Priority

### Must Have (40 min sprint)
1. Dark purple-black background
2. Cyan/magenta neon borders on cards
3. Glowing text shadows on headers
4. Health tags with colored glows
5. Grid layout for recipe cards

### Nice to Have (If time permits)
1. Scanline overlay
2. Grid background pattern
3. Glitch animations
4. Gradient text header
5. Advanced hover effects

---

## Example Component Hierarchy

```
App
├── Header (gradient glowing text)
├── SearchBar (magenta glow, cyan focus)
├── FilterBar (cyan buttons, magenta active state)
└── RecipeGrid
    └── RecipeCard × N
        ├── Image (cyan bottom border)
        ├── Title (white, subtle glow)
        ├── Calories (cyan text)
        └── HealthTags (individual colored glows)
```

---

**Remember**: Cyberpunk is about high contrast, neon colors, and a futuristic tech aesthetic. Keep it bold, glowing, and electric!