# 🎨 Seruna - Brand Guidelines

## 📱 Brand Identity

### Brand Name
**Seruna** (dari bahasa Indonesia: "Bersama" / "Serempak")

### Tagline
- **Primary**: "Merencanakan Kebahagiaan Bersama"
- **Secondary**: "Wedding Planner untuk Setiap Pasangan"
- **English**: "Planning Happiness Together"

---

## 🎨 Color Palette

### Primary Colors

#### Blue (Primary)
- **Primary-500**: `#1890ff` 
  - RGB: (24, 144, 255)
  - Usage: Buttons, links, primary actions
  - Emotion: Trust, Professional, Calm

#### Pink (Secondary)
- **Pink-500**: `#eb2f96`
  - RGB: (235, 47, 150)
  - Usage: Accents, love elements, highlights
  - Emotion: Love, Warmth, Joy

### Gradient
```css
background: linear-gradient(135deg, #1890ff 0%, #eb2f96 100%);
```

### Supporting Colors

#### Neutral Colors
- **White**: `#ffffff` - Background
- **Gray-50**: `#f8fafc` - Light background
- **Gray-100**: `#f1f5f9` - Card backgrounds
- **Gray-500**: `#64748b` - Secondary text
- **Gray-800**: `#1e293b` - Primary text

#### Status Colors
- **Green-500**: `#10b981` - Success, Completed
- **Red-500**: `#ef4444` - Error, Not completed
- **Yellow-500**: `#f59e0b` - Warning, Pending
- **Purple-500**: `#8b5cf6` - Info, Special

---

## 🔤 Typography

### Font Family
- **Primary**: Inter (Google Fonts)
- **Fallback**: system-ui, -apple-system, sans-serif

### Font Sizes
- **Heading 1**: 2rem (32px) - Bold
- **Heading 2**: 1.5rem (24px) - Bold
- **Heading 3**: 1.25rem (20px) - Semibold
- **Body**: 1rem (16px) - Regular
- **Small**: 0.875rem (14px) - Regular
- **Tiny**: 0.75rem (12px) - Medium

### Font Weights
- **Light**: 300
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

---

## 🎯 Logo Usage

### Logo Variations

#### Primary Logo
- Gradient circle background
- White heart icon
- Letter "S" in white

#### Logo Sizes
- **Large**: 200x200px (Hero sections)
- **Medium**: 100x100px (Headers)
- **Small**: 40x40px (Navigation)
- **Tiny**: 24x24px (Favicon)

### Clear Space
Minimum clear space: 20% of logo height on all sides

### Don'ts
- ❌ Don't change colors
- ❌ Don't rotate or skew
- ❌ Don't add effects (shadow, glow)
- ❌ Don't place on busy backgrounds
- ❌ Don't compress or stretch

---

## 🖼️ Visual Style

### Design Principles
1. **Clean & Modern**: Minimalist, no clutter
2. **Mobile-First**: Optimize for mobile experience
3. **Friendly**: Approachable, not intimidating
4. **Organized**: Clear hierarchy, easy to scan
5. **Delightful**: Smooth animations, pleasant interactions

### UI Elements

#### Cards
- **Border Radius**: 16px (rounded-xl)
- **Shadow**: Soft, subtle (shadow-md)
- **Padding**: 16-24px
- **Background**: White with slight transparency

#### Buttons
- **Primary**: Gradient (blue to pink)
- **Secondary**: White with border
- **Hover**: Subtle scale up (1.02)
- **Border Radius**: 12px (rounded-xl)

#### Icons
- **Library**: Lucide React
- **Size**: 20px (default), 24px (headers)
- **Style**: Outline (not filled)
- **Color**: Match text or use primary colors

#### Badges
- **Border Radius**: 999px (rounded-full)
- **Padding**: 4px 8px
- **Font Size**: 12px
- **Font Weight**: 500 (medium)

---

## 📐 Spacing System

### Base Unit: 4px

- **xs**: 4px (0.5rem)
- **sm**: 8px (1rem)
- **md**: 16px (2rem)
- **lg**: 24px (3rem)
- **xl**: 32px (4rem)
- **2xl**: 48px (6rem)

---

## 🎭 Iconography

### Icon Style
- **Type**: Outline/Stroke
- **Weight**: 2px stroke
- **Corners**: Rounded
- **Library**: Lucide React

### Common Icons
- ❤️ Heart - Love, favorites
- ✅ Check - Completed, success
- 👥 Users - Guests, people
- 💰 Dollar - Money, budget
- 📋 Clipboard - Checklist, tasks
- 🏢 Building - Vendors, business
- 📅 Calendar - Timeline, schedule
- 🎁 Gift - Seserahan, presents

---

## 🌊 Motion & Animation

### Animation Principles
1. **Subtle**: Not distracting
2. **Fast**: 200-300ms duration
3. **Natural**: Easing curves
4. **Purposeful**: Support user action

### Common Animations
```css
/* Fade In */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Hover Scale */
.hover-scale:hover {
  transform: scale(1.02);
  transition: transform 200ms ease;
}

/* Slide In */
.slide-in {
  animation: slideIn 300ms ease-out;
}
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First */
- Mobile: 320px - 639px (default)
- Tablet: 640px - 1023px (sm:)
- Desktop: 1024px - 1279px (md:)
- Large: 1280px+ (lg:)
```

---

## 🎨 Component Styles

### Bottom Navigation
- **Height**: 64px
- **Background**: White
- **Shadow**: Top shadow (shadow-lg)
- **Icons**: 24px with label
- **Active**: Primary color with scale

### Cards
- **Background**: White
- **Border Radius**: 16px
- **Shadow**: shadow-md
- **Hover**: shadow-lg + translateY(-4px)

### Modals
- **Backdrop**: Black 50% opacity
- **Content**: White, rounded-2xl
- **Max Width**: 500px (mobile: 90%)
- **Animation**: Fade + scale in

---

## ✍️ Tone of Voice

### Brand Personality
- **Friendly**: Warm, approachable
- **Helpful**: Supportive, guiding
- **Organized**: Clear, structured
- **Optimistic**: Positive, encouraging
- **Modern**: Contemporary, fresh

### Writing Style
- Use "Anda" (formal) or "kamu" (friendly)
- Short sentences, easy to read
- Action-oriented (verbs)
- Encouraging, not demanding
- Indonesian language (primary)

### Example Phrases
- ✅ "Yuk, mulai planning pernikahan impian!"
- ✅ "Sudah 80% nih, tinggal sedikit lagi!"
- ✅ "Jangan lupa konfirmasi vendor ya!"
- ❌ "Anda harus mengisi semua data"
- ❌ "Error: Data tidak valid"

---

## 🚫 Brand Don'ts

### Visual
- ❌ Don't use outdated design trends
- ❌ Don't make it look corporate/boring
- ❌ Don't use stock photos (unless high quality)
- ❌ Don't clutter the interface

### Content
- ❌ Don't be too formal/stiff
- ❌ Don't use technical jargon
- ❌ Don't be negative/discouraging
- ❌ Don't assume user knowledge

---

## 📦 Asset Library

### Provided Assets
- `/public/seruna-logo.svg` - Primary logo
- Color palette (Tailwind config)
- Font family (Google Fonts)

### External Resources
- Icons: [Lucide React](https://lucide.dev)
- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- Illustrations: (coming soon)

---

## 🎯 Brand Applications

### Website
- Clean, modern design
- Mobile-responsive
- Fast loading (<3s)
- Accessible (WCAG AA)

### Social Media
- Instagram: Photo-focused, tips & inspiration
- Facebook: Community, support groups
- TikTok: Short tips, behind-the-scenes

### Marketing Materials
- Wedding expo booth
- Digital ads (Instagram, Facebook)
- Partnership materials
- Email templates

---

## 📊 Brand Metrics

### Design Quality
- **Consistency**: 100% (all components follow guidelines)
- **Accessibility**: WCAG AA compliant
- **Performance**: Lighthouse score >90
- **Mobile UX**: >95% usability score

### Brand Recognition
- **Logo Recognition**: Target 80% in 1 year
- **Color Association**: Blue + Pink = Seruna
- **Tagline Recall**: Target 60% in 1 year

---

## 🔄 Version History

- **v1.0** (2026): Initial brand guidelines
- Future: Regular updates based on user feedback

---

## 📞 Brand Contact

For brand usage permissions or questions:
- Email: brand@seruna.app (coming soon)
- Design Team: design@seruna.app (coming soon)

---

**Seruna Brand Guidelines v1.0**

Last Updated: January 2026

---

*These guidelines ensure Seruna maintains a consistent, professional, and friendly brand identity across all touchpoints.*
