# Infinite Imagination Battle Arena - Landing Page

A high-performance, visually stunning landing page built with Next.js, Three.js, and Framer Motion for IIBA - a Web3-powered, AI-driven RPG battle platform.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion & GSAP
- **3D Graphics:** Three.js
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation
- **Effects:** Canvas Confetti

## ✨ Features

- ⚡ **Blazing Fast:** Optimized for performance with <1.5s First Contentful Paint
- 🎨 **Stunning Visuals:** Cyberpunk aesthetic with particle effects and animations
- 📱 **Fully Responsive:** Mobile-first design that works on all devices
- ♿ **Accessible:** WCAG 2.1 AA compliant with keyboard navigation
- 🎭 **Interactive:** Smooth scroll animations and micro-interactions
- 🔒 **Type-Safe:** Full TypeScript coverage for reliability
- 🎯 **SEO Optimized:** Complete metadata and Open Graph tags

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file (optional):**
```bash
cp .env.example .env.local
```

Add your environment variables:
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
# Add other environment variables as needed
```

## 🛠️ Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

The page will auto-update as you edit files. Hot module replacement is enabled for a smooth development experience.

## 🏗️ Build

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── api/              # API routes (waitlist, contact, newsletter)
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Main landing page
│   └── globals.css       # Global styles
├── components/
│   ├── animations/       # Animation components (Three.js, GSAP)
│   ├── forms/            # Form components with validation
│   ├── layout/           # Navbar and Footer
│   ├── sections/         # Page sections (Hero, Features, etc.)
│   └── ui/               # Reusable UI components
├── lib/
│   ├── animations.ts     # Framer Motion variants
│   ├── utils.ts          # Utility functions
│   └── validations.ts    # Zod schemas
├── public/               # Static assets
└── tailwind.config.ts    # Tailwind configuration
```

## 🎨 Key Sections

1. **Hero** - Animated particle background with call-to-action
2. **Problem/Solution** - Two-column comparison layout
3. **How It Works** - Step-by-step timeline with cards
4. **Features** - 3x3 grid showcasing key features
5. **Tokenomics** - $BATTLE token economy overview
6. **Roadmap** - Development phases and milestones
7. **FAQ** - Searchable accordion with common questions
8. **CTA** - Waitlist form with email validation

## 🎯 Performance

Optimized for excellent Core Web Vitals:

- ✅ Lighthouse Score: 95+
- ✅ First Contentful Paint: <1.5s
- ✅ Largest Contentful Paint: <2.5s
- ✅ Time to Interactive: <3.5s
- ✅ Cumulative Layout Shift: <0.1

## ♿ Accessibility

- Full keyboard navigation support
- ARIA labels and semantic HTML
- Screen reader friendly
- Respects prefers-reduced-motion
- Color contrast ratios meet WCAG AA standards
- Skip to main content link

## 🚀 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and configure the build
4. Add environment variables in Vercel dashboard
5. Deploy!

### Environment Variables

Required for production:
- `NEXT_PUBLIC_GA_ID` - Google Analytics ID
- Any API keys for email services (Mailchimp, ConvertKit, etc.)

## 📝 Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  'primary-purple': '#8B5CF6',
  'primary-blue': '#3B82F6',
  'accent-pink': '#EC4899',
  // ... more colors
}
```

### Content

Update content in the respective section components in `components/sections/`

### Forms

Form submissions are handled by API routes in `app/api/`. Integrate with your preferred backend service:

- **Waitlist:** `app/api/waitlist/route.ts`
- **Contact:** `app/api/contact/route.ts`
- **Newsletter:** `app/api/newsletter/route.ts`

## 🐛 Known Issues

- Three.js particle background may impact performance on low-end devices (automatically reduced on mobile)
- Ensure proper CORS configuration when integrating with external APIs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

Proprietary - © 2025 Infinite Imagination Battle Arena Team. All rights reserved.

## 🔗 Links

- **Website:** [https://iiba.io](https://iiba.io)
- **Discord:** [Join our community](#)
- **Twitter:** [@InfiniteBattleAI](#)
- **Documentation:** [docs.iiba.io](#)

## 💬 Support

For questions or issues:
- Open an issue on GitHub
- Join our Discord community
- Email: support@iiba.io

---

**Built with ⚔️ by the IIBA Team**

*Where imagination becomes reality*

