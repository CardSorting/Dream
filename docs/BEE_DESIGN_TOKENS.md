# 🐝 Bee-Themed Design Tokens

This document outlines the comprehensive bee-themed design token system implemented for DreamBeesArt. The tokens are inspired by bee anatomy, honeycomb patterns, and natural bee colors.

## 🎨 Color Palette

### Primary Bee Colors
- **Honey Gold**: `#F4A261` - Primary brand color representing honey
- **Honey Gold Light**: `#F7B885` - Lighter variant for hover states
- **Honey Gold Dark**: `#E76F51` - Darker variant for pressed states
- **Pollen Yellow**: `#F1C40F` - Bright yellow representing pollen
- **Pollen Yellow Light**: `#F4D03F` - Light variant
- **Pollen Yellow Dark**: `#F39C12` - Dark variant

### Secondary Nature Colors
- **Bee Black**: `#2C3E50` - Primary text color representing bee body
- **Bee Black Light**: `#34495E` - Lighter variant
- **Bee Black Dark**: `#1A252F` - Darker variant
- **Wing White**: `#F8F9FA` - Background color representing bee wings
- **Wing White Light**: `#FFFFFF` - Pure white
- **Wing White Dark**: `#E9ECEF` - Slightly tinted white

### Accent Colors
- **Nectar Orange**: `#E67E22` - Warm orange representing nectar
- **Leaf Green**: `#27AE60` - Natural green representing nature
- **Sky Blue**: `#3498DB` - Light blue representing sky
- **Earth Brown**: `#8B4513` - Warm brown representing hive materials

## 📐 Spacing System

Based on hexagonal honeycomb proportions (1:√3 ratio):

```css
--space-xs: 0.25rem;    /* 4px - tiny honeycomb cell */
--space-sm: 0.5rem;     /* 8px - small cell */
--space-md: 0.75rem;    /* 12px - medium cell */
--space-lg: 1rem;       /* 16px - large cell */
--space-xl: 1.5rem;     /* 24px - hexagonal cluster */
--space-2xl: 2rem;      /* 32px - honeycomb section */
--space-3xl: 3rem;      /* 48px - full honeycomb */
--space-4xl: 4rem;      /* 64px - hive section */
```

### Utility Classes
- `.space-bee-xs` through `.space-bee-4xl` for margins
- `.p-bee-xs` through `.p-bee-4xl` for padding

## 🔤 Border Radius

Inspired by organic honeycomb cell shapes:

```css
--radius-xs: 0.125rem;  /* 2px - tiny honeycomb cell */
--radius-sm: 0.25rem;   /* 4px - small cell */
--radius-md: 0.5rem;    /* 8px - medium cell */
--radius-lg: 0.75rem;   /* 12px - large cell */
--radius-xl: 1rem;      /* 16px - hexagonal cluster */
--radius-2xl: 1.5rem;   /* 24px - honeycomb section */
--radius-3xl: 2rem;     /* 32px - full honeycomb */
```

### Utility Classes
- `.rounded-bee-xs` through `.rounded-bee-3xl`

## 🌟 Shadow System

Mimicking bee wing shadows and honeycomb depth:

```css
--shadow-soft: 0 2px 8px 0 rgba(44, 62, 80, 0.08), 0 1px 3px 0 rgba(44, 62, 80, 0.1);
--shadow-medium: 0 4px 16px 0 rgba(44, 62, 80, 0.12), 0 2px 6px 0 rgba(44, 62, 80, 0.08);
--shadow-strong: 0 8px 32px 0 rgba(44, 62, 80, 0.16), 0 4px 12px 0 rgba(44, 62, 80, 0.12);
--shadow-honeycomb: 0 12px 48px 0 rgba(44, 62, 80, 0.20), 0 6px 16px 0 rgba(44, 62, 80, 0.15);
```

### Utility Classes
- `.shadow-soft` - Gentle wing flutter
- `.shadow-medium` - Wing movement
- `.shadow-strong` - Wing beat
- `.shadow-honeycomb` - Deep cell shadow

## 🎬 Animation System

Bee-like movements and transitions:

```css
--animation-hover: 0.2s ease-in-out;
--animation-focus: 0.15s ease-out;
--animation-loading: 1.5s ease-in-out infinite;
--animation-transition: 0.3s ease-in-out;
--animation-bounce: 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Utility Classes
- `.animate-bee-hover` - Gentle wing flutter
- `.animate-bee-focus` - Quick bee dart
- `.animate-bee-loading` - Honey drip animation
- `.animate-bee-transition` - Smooth flight
- `.animate-bee-bounce` - Bouncy bee movement

### Keyframe Animations
- `@keyframes bee-loading` - Honey drip effect
- `@keyframes bee-bounce` - Bouncy movement

## 🌈 Gradient Backgrounds

Bee-themed gradient combinations:

```css
.bg-gradient-honey {
  background: linear-gradient(135deg, var(--honey-gold) 0%, var(--honey-gold-light) 50%, var(--pollen-yellow) 100%);
}

.bg-gradient-pollen {
  background: linear-gradient(135deg, var(--pollen-yellow) 0%, var(--pollen-yellow-light) 50%, var(--nectar-orange) 100%);
}

.bg-gradient-wings {
  background: linear-gradient(135deg, var(--wing-white) 0%, var(--wing-white-light) 50%, var(--wing-white-dark) 100%);
}

.bg-gradient-nature {
  background: linear-gradient(135deg, var(--leaf-green) 0%, var(--sky-blue) 50%, var(--honey-gold) 100%);
}
```

## 🌙 Dark Mode Support

All tokens automatically adapt to dark mode with appropriate color adjustments:

- **Background**: Switches to `--bee-black-dark`
- **Foreground**: Switches to `--wing-white`
- **Primary**: Uses `--honey-gold-light` for better contrast
- **Shadows**: Enhanced for dark backgrounds

## 🎯 Usage Examples

### Button with Bee Theme
```tsx
<Button className="bg-gradient-honey hover:shadow-honeycomb animate-bee-bounce">
  Create Art
</Button>
```

### Card with Bee Theme
```tsx
<Card className="rounded-bee-xl shadow-soft hover:shadow-medium animate-bee-hover">
  <CardHeader className="p-bee-xl">
    <CardTitle>Bee-Inspired Design</CardTitle>
  </CardHeader>
</Card>
```

### Custom Bee Styling
```tsx
<div className="bg-gradient-pollen p-bee-lg rounded-bee-2xl shadow-honeycomb animate-bee-transition">
  <h2 className="text-bee-black">Honey Collection</h2>
</div>
```

## 🔧 Implementation Notes

1. **CSS Custom Properties**: All tokens are defined as CSS custom properties for easy theming
2. **Tailwind Integration**: Tokens work seamlessly with Tailwind CSS
3. **Accessibility**: High contrast ratios maintained across all color combinations
4. **Responsive**: All tokens scale appropriately across device sizes
5. **Performance**: Optimized animations and transitions for smooth performance

## 🚀 Future Enhancements

- **Typography Scale**: Bee-inspired font weights and sizes
- **Icon System**: Custom bee-themed icons
- **Component Variants**: Additional bee-themed component styles
- **Animation Library**: Extended bee movement animations
- **Color Variations**: Seasonal bee color palettes

---

*This design token system creates a cohesive, bee-inspired visual language that captures the essence of bees while maintaining excellent usability and accessibility.*
