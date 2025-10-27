# Cursor AI Prompt: Infinite Imagination Battle Arena Landing Page

## PROJECT OVERVIEW

Create a high-converting, visually stunning landing page for **Infinite Imagination Battle Arena (IIBA)** - a Web3-powered, AI-driven RPG battle platform where players create characters and skills using only their imagination, then compete in epic text-based battles on the Solana blockchain.

**Target Audience:** Crypto-native gamers, RPG enthusiasts, creatives, investors, and Web3 partners.

**Primary Goal:** Drive waitlist signups, investor interest, and partnership inquiries.

---

## TECHNICAL REQUIREMENTS

### Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (primary) + GSAP (advanced effects)
- **3D Elements:** Three.js (for hero section background)
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation
- **Deployment:** Vercel-ready

### Performance Requirements
- Lighthouse score: 90+ (Performance, Accessibility, SEO)
- First Contentful Paint: <1.5s
- Lazy load all images and heavy components
- Optimize for mobile (responsive design mandatory)

---

## DESIGN DIRECTION

### Visual Theme: "Cyberpunk Fantasy Fusion"

**Color Palette:**
```css
/* Primary Colors */
--primary-purple: #8B5CF6 (Electric Purple)
--primary-blue: #3B82F6 (Cyber Blue)
--accent-pink: #EC4899 (Neon Pink)
--accent-gold: #F59E0B (Battle Gold)

/* Dark Theme Base */
--bg-dark: #0A0A0F (Deep Space Black)
--bg-darker: #050508 (Void Black)
--bg-card: #1A1A24 (Card Background)
--bg-card-hover: #252533 (Card Hover)

/* Gradients */
--gradient-hero: linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #EC4899 100%)
--gradient-card: linear-gradient(180deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)
--gradient-cta: linear-gradient(90deg, #8B5CF6 0%, #EC4899 100%)

/* Text Colors */
--text-primary: #FFFFFF
--text-secondary: #A1A1B5
--text-muted: #6B6B80
```

**Typography:**
```css
/* Headers */
font-family: 'Inter', -apple-system, sans-serif;
font-weight: 700-900 (Bold to Black)

/* Body Text */
font-family: 'Inter', sans-serif;
font-weight: 400-600 (Regular to Semi-Bold)

/* Accent/Display */
font-family: 'Space Grotesk', monospace; (for stats, numbers, code-like elements)
```

**Visual Style:**
- Dark mode only (cyberpunk aesthetic)
- Glowing neon accents (purple, blue, pink)
- Glassmorphism cards (frosted glass effect)
- Subtle grid patterns in background
- Floating particle effects
- Animated gradient borders
- Holographic shimmer effects
- Scanline overlays (subtle)

---

## PAGE STRUCTURE & SECTIONS

### 1. HERO SECTION (Above the Fold)

**Layout:**
- Full viewport height
- Centered content with three.js animated background
- Large headline + subheadline
- Dual CTA buttons (primary: Join Waitlist, secondary: Watch Demo)
- Animated stats counter below CTAs
- Scroll indicator at bottom

**Background Animation (Three.js):**
```javascript
// Floating geometric particles (cubes, pyramids, spheres)
// Slowly rotating and drifting in 3D space
// Purple/blue gradient lighting
// Depth of field blur effect
// Mouse parallax interaction (subtle)
// Color shift on hover over different sections
```

**Content:**
```
Headline: "Your Imagination is Your Weapon"
Subheadline: "Create unique characters and skills from pure imagination. 
Battle in AI-powered text narratives. Own everything as NFTs on Solana."

CTA Primary: "Join the Waitlist" (large button, gradient, glow effect)
CTA Secondary: "Watch How It Works" (outline button, opens video modal)

Stats Counter (animated on load):
[10,000+] Beta Signups
[500,000] Imagined Skills
[$BATTLE] Token Coming Soon
[Solana] Blockchain Powered
```

**Framer Motion Animations:**
- Headline: Fade in + slide up (delay: 0.2s, duration: 0.8s)
- Subheadline: Fade in + slide up (delay: 0.4s, duration: 0.8s)
- CTAs: Scale in + glow pulse (delay: 0.6s, duration: 0.6s)
- Stats: Count up animation (delay: 1s, duration: 2s, easing: easeOut)

---

### 2. PROBLEM STATEMENT SECTION

**Layout:**
- Two-column grid (desktop) / single column (mobile)
- Left: "The Problem" (traditional gaming limitations)
- Right: "The Solution" (IIBA approach)
- Dark cards with subtle glow borders
- Icons for each pain point/solution

**Visual Elements:**
- Diagonal slash divider between columns (animated neon line)
- Hover effects: Cards lift slightly + glow intensifies
- Icon animations: Bounce on scroll into view

**Content:**
```
SECTION TITLE: "Gaming Needs a Revolution"

THE PROBLEM (Left Column):
❌ Fixed Mechanics - Pre-defined skills and classes
❌ No True Ownership - Companies own your characters
❌ Pay-to-Win - Money > Skill
❌ Static Content - Limited replayability
❌ Walled Gardens - No asset interoperability

THE SOLUTION (Right Column):
✅ Infinite Creativity - Design any character/skill you imagine
✅ True Ownership - NFTs on Solana blockchain
✅ Skill-Based - Creativity and strategy win, not wallet size
✅ Limitless Content - AI generates unique battles
✅ Web3 Economy - Trade, earn, and own your creations
```

**Animations:**
- Section title: Slide from left (delay: 0s when in viewport)
- Problem cards: Stagger fade in from left (delay: 0.1s each)
- Solution cards: Stagger fade in from right (delay: 0.1s each)
- Divider line: Draw animation from top to bottom (1.5s duration)

---

### 3. HOW IT WORKS (STEP-BY-STEP)

**Layout:**
- Vertical timeline with 4 major steps
- Left-right alternating cards (desktop) / stacked (mobile)
- Connecting line with animated progress indicator
- Visual mockups/illustrations for each step

**Visual Design:**
- Numbered circles with gradient backgrounds (1, 2, 3, 4)
- Timeline line with gradient (purple to pink)
- Cards with glassmorphism effect
- Animated dot traveling down timeline on scroll

**Content:**
```
SECTION TITLE: "How It Works"

STEP 1: Create Your Character
"Write your hero's name, backstory, and attributes. 
Allocate 100 points across Strength, Agility, Intellect, 
Defense, Stamina, and Luck. Mint as NFT for FREE."

[Visual: Character creation interface mockup]

STEP 2: Design Unique Skills
"Describe your powers in natural language. Want a 'Void 
Blade that ignores armor'? Write it. AI analyzes for 
balance. Create up to 5 skills per character."

[Visual: Skill creation text editor with example]

STEP 3: Battle & Earn
"Enter ranked battles or tournaments. AI generates epic 
text narratives of your combat. Win to earn $BATTLE 
tokens and climb the ELO leaderboard."

[Visual: Battle narrative excerpt with glowing text]

STEP 4: Upgrade & Trade
"Level up characters and upgrade skills (manual or AI). 
Trade characters on marketplace. Earn from your creations. 
Build legendary roster."

[Visual: Character upgrade screen + marketplace grid]
```

**Animations:**
- Timeline dot: Scroll-triggered progress (GSAP ScrollTrigger)
- Step cards: Fade + slide in when 50% visible
- Visuals: Parallax effect (slight depth movement on scroll)
- Numbers: Rotate + scale in when visible

---

### 4. KEY FEATURES (ICON GRID)

**Layout:**
- 3x3 grid (desktop) / 2 columns (tablet) / 1 column (mobile)
- Icon + title + short description cards
- Hover effects: Card elevation + icon animation

**Features to Highlight:**
```
🎨 Limitless Creativity
"Design any character or skill you can imagine. No templates."

⚔️ AI-Powered Battles
"Rich text narratives bring your imagination to life."

🔗 True Ownership (NFTs)
"Characters, skills, and achievements are blockchain assets."

💰 Earn $BATTLE Token
"Play, win, and create to earn. F2P competitive."

🏆 Competitive Ranked System
"ELO-based matchmaking. Prove your strategy and creativity."

🎭 Voice Narration
"Optional AI voice reads your battles like an audiobook."

🎪 Battle Royale Tournaments
"8-64 player brackets with $BATTLE prize pools."

👥 Creator Economy
"Design characters/skills for others. Earn royalties."

🗳️ DAO Governance
"$BATTLE holders vote on game evolution."
```

**Visual Design:**
- Gradient icon backgrounds (unique color per feature)
- Dotted grid pattern overlay on section background
- Staggered fade-in animation (0.1s delay between cards)
- Hover: Icon bounces + card glows

---

### 5. TOKENOMICS SNAPSHOT

**Layout:**
- Centered content area
- Large $BATTLE token logo (animated spin on load)
- Two columns: "Earn" vs "Spend"
- Circular progress charts showing token distribution
- CTA to full tokenomics docs

**Content:**
```
SECTION TITLE: "$BATTLE Token Economy"
Subtitle: "Earn-First Model: Playing > Buying"

EARN $BATTLE:
• Win battles (5-15 per win)
• Daily quests (50-100 daily)
• Tournaments (500-5,000 prizes)
• Achievements (up to 3,000)
• Creator royalties (passive income)
• Staking (8-40% APY)

SPEND $BATTLE:
• Skill upgrades (10-50 per upgrade)
• Character/skill slots (50-1,000)
• Tournament entry (20-100)
• Voice narration (5 per battle)
• Cosmetics (future)

KEY FACTS:
Total Supply: 1 Billion
Distribution: 45% Player Rewards
Blockchain: Solana (fast & cheap)
Deflationary: 50% burns on purchases

[Button: View Full Tokenomics]
```

**Animations:**
- Token logo: Continuous slow rotation (CSS animation)
- Progress circles: Animated fill on scroll into view (1.5s)
- Numbers: Count-up animation
- Cards: Stagger slide from bottom

---

### 6. GAMEPLAY SHOWCASE (VIDEO/GIF SECTION)

**Layout:**
- Full-width background with overlay
- Centered video player or animated GIF carousel
- Floating text descriptions
- "See It in Action" focus

**Content Options:**

**Option A - Video Embed:**
```
[Embedded video player - YouTube/Vimeo]
Title: "Watch a Battle Unfold"
Description: "See how imagination becomes reality in 
AI-generated text narratives."
Duration: 60-90 seconds
```

**Option B - GIF Carousel:**
```
Slide 1: Character creation interface (animated)
Slide 2: Skill design process (typing effect)
Slide 3: Battle narrative scrolling (cinematic)
Slide 4: Victory screen with rewards
```

**Visual Effects:**
- Scanline overlay on video
- VHS glitch effect transitions (subtle)
- Glow border around video player
- Floating UI elements (play button with pulse)

---

### 7. ROADMAP TIMELINE

**Layout:**
- Horizontal scrolling timeline (desktop) / vertical (mobile)
- 4 phases with key milestones
- Progress indicators showing current phase
- Glassmorphism cards for each phase

**Content:**
```
SECTION TITLE: "The Journey Ahead"

PHASE 1: FOUNDATION (Q1 2026) [IN PROGRESS]
✓ Smart contracts deployed
✓ $BATTLE token launch
✓ Character & skill creation
✓ Basic battle system
• Beta testing (current)

PHASE 2: ENHANCEMENT (Q2 2026)
• Interactive battle mode
• Skill upgrade system
• Battle royale tournaments
• Voice narration
• Marketplace beta

PHASE 3: DECENTRALIZATION (Q3 2026)
• Full marketplace launch
• DAO governance
• Guild system
• Mobile app
• Creator tools

PHASE 4: VISUALIZATION (Q4 2026+)
• AI-generated character art
• Battle animations
• 3D models
• VR prototype
• Metaverse expansion
```

**Animations:**
- Horizontal scroll snap (smooth scrolling)
- Active phase highlighted with bright glow
- Checkmarks animate in with bounce
- Future items have pulsing "coming soon" badge

---

### 8. TEAM SECTION (Optional - if applicable)

**Layout:**
- Grid of team member cards
- Photo + name + role + social links
- Hover reveals full bio

**Visual Style:**
- Circular photos with gradient borders
- Glassmorphism card backgrounds
- Social icons (Twitter, LinkedIn, GitHub)

**Animation:**
- Cards fade + scale in on scroll
- Hover: Photo zooms slightly, bio slides up

---

### 9. PARTNERS & BACKERS (if applicable)

**Layout:**
- Logo grid/carousel
- Grayscale logos with color on hover
- Section title: "Backed By" or "Featured On"

**Content:**
```
[Solana Foundation Logo]
[Magic Eden Logo]
[Phantom Wallet Logo]
[Helius Logo]
[Placeholder for future partners]
```

**Animation:**
- Logos fade in with stagger
- Infinite horizontal scroll (marquee effect)
- Hover: Logo scales + goes full color

---

### 10. CALL-TO-ACTION SECTIONS (Multiple Throughout)

**CTA #1 - Join Waitlist (After Hero)**
```
"Be Among the First to Battle"
Large email input + button
Benefit: "Early access + exclusive airdrops"
Visual: Gradient background, particle effects
```

**CTA #2 - For Investors (After Tokenomics)**
```
"Partner With Us"
"Building the future of imagination-driven gaming."
[Button: Schedule a Call]
[Button: Download Pitch Deck]
Visual: Professional tone, less flashy
```

**CTA #3 - For Creators (After Features)**
```
"Become an Imagination Architect"
"Design characters, earn royalties, build your brand."
[Button: Apply for Creator Program]
Visual: Creative, artistic styling
```

**CTA #4 - Final Push (Before Footer)**
```
"Your Legend Awaits"
Large headline with epic feel
Multiple buttons: Join Waitlist | Join Discord | Follow Twitter
Visual: Full-width gradient background, dramatic
```

---

### 11. FAQ SECTION

**Layout:**
- Accordion-style expandable questions
- Two-column (desktop) / single (mobile)
- Search bar at top to filter questions

**Questions to Include:**
```
Q: Is IIBA free to play?
A: Yes! Create characters and battle for free. Earn $BATTLE 
through gameplay. Optional purchases for convenience.

Q: What blockchain does IIBA use?
A: Solana - fast, cheap (~$0.01 fees), and eco-friendly.

Q: Do I need crypto experience?
A: No! We support social login with custodial wallets for 
beginners. Advanced users can connect their own wallets.

Q: How are battles decided?
A: AI analyzes character attributes, skills, and tactics. 
Uses verifiable randomness for fairness. Skill-based outcomes.

Q: Can I trade my characters?
A: Yes! Characters and skills are NFTs. Trade on our 
marketplace or external platforms.

Q: When does IIBA launch?
A: Beta launches Q1 2026. Join waitlist for early access.

Q: How do I earn $BATTLE?
A: Win battles, complete quests, compete in tournaments, 
create popular content, stake tokens, and more.

Q: Is this pay-to-win?
A: No! Earning through play is more rewarding than buying. 
Purchase limits prevent whales. Skill > Money.
```

**Animation:**
- Accordion expand with smooth height transition
- Plus icon rotates to X when open
- Search bar pulses when focused

---

### 12. FOOTER

**Layout:**
- Four columns (desktop) / stacked (mobile)
- Dark background with subtle grid pattern
- Social icons with hover glow
- Newsletter signup embedded

**Content:**
```
COLUMN 1 - IIBA
Logo (glowing version)
Tagline: "Where imagination becomes reality"
Copyright © 2025 IIBA

COLUMN 2 - PRODUCT
• How It Works
• Tokenomics
• Roadmap
• Whitepaper (PDF download)
• Docs

COLUMN 3 - COMMUNITY
• Discord (icon + link)
• Twitter (icon + link)
• Telegram (icon + link)
• YouTube (icon + link)
• Medium (icon + link)

COLUMN 4 - COMPANY
• About Us
• Careers
• Contact
• Privacy Policy
• Terms of Service
• Press Kit

NEWSLETTER:
"Stay Updated"
Email input + Subscribe button
"Get battle updates, $BATTLE news, and exclusive drops."
```

**Visual Effects:**
- Social icons glow on hover
- Links underline on hover with gradient
- Newsletter button has gradient + pulse

---

## ANIMATION SPECIFICATIONS

### Page Load Sequence (First Paint)
```javascript
// Framer Motion variants
const pageLoadSequence = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// Hero elements cascade:
1. Background particles fade in (0-0.5s)
2. Headline slides up + fades (0.2-1.0s)
3. Subheadline slides up + fades (0.4-1.2s)
4. CTA buttons scale in (0.6-1.2s)
5. Stats counter animate (1.0-3.0s)
```

### Scroll Animations (GSAP ScrollTrigger)
```javascript
// All sections trigger animations at 20% viewport entry
trigger: section,
start: "top 80%",
end: "bottom 20%",
scrub: false, // Snap animations, not continuous

// Parallax effects for background elements
gsap.to(".background-element", {
  yPercent: -20,
  ease: "none",
  scrollTrigger: {
    trigger: ".section",
    scrub: true // Smooth parallax
  }
});
```

### Micro-interactions
```
- Buttons: Scale 1.05 + glow on hover (0.2s ease-out)
- Cards: Lift 8px + shadow intensify on hover (0.3s ease)
- Links: Gradient underline draw from left (0.25s ease-in-out)
- Icons: Bounce animation on hover (spring physics)
- Inputs: Border glow on focus (0.2s ease)
```

### Loading States
```
- Skeleton loaders for images (pulse animation)
- Spinner with gradient rotation for form submissions
- Progressive image loading (blur-up technique)
```

---

## GRAPHICS & ASSETS TO INCLUDE

### Illustrations Needed
1. **Character Creation Interface** (mockup)
   - Attribute sliders
   - Text input for backstory
   - Preview card of character
   - "Mint as NFT" button

2. **Skill Design Editor** (mockup)
   - Large text area with example skill
   - Parameter selectors (power, cooldown, etc.)
   - AI rarity badge
   - "Create Skill" button

3. **Battle Narrative Example** (stylized)
   - Scrolling text with cinematic formatting
   - Character names highlighted
   - Skill names in accent color
   - Victory banner at end

4. **Marketplace Grid** (mockup)
   - Character cards with stats
   - Price tags in $BATTLE
   - "Buy Now" buttons
   - Filter/search bar

5. **ELO Leaderboard** (mockup)
   - Top 10 players
   - Rank badges (Bronze to Immortal)
   - Win/loss records
   - Character avatars

### Icons Needed (Lucide React or Custom SVG)
```
- Sword (Combat)
- Brain (Imagination)
- Coins (Economy)
- Trophy (Ranking)
- Users (Community)
- Zap (Fast/Solana)
- Lock (Security)
- Palette (Creativity)
- Mic (Voice Narration)
- Crown (Tournament)
- Heart (Health/Stamina)
- Shield (Defense)
- Star (Rating)
- ChevronDown (Accordions)
- ExternalLink (Links)
- Play (Video)
- Check (Completed items)
- X (Close modals)
```

### Background Patterns
```css
/* Grid Pattern */
background-image: 
  linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
  linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px);
background-size: 50px 50px;

/* Dot Pattern */
background-image: radial-gradient(rgba(139, 92, 246, 0.2) 1px, transparent 1px);
background-size: 20px 20px;

/* Noise Texture (overlay) */
opacity: 0.03;
mix-blend-mode: overlay;
```

### Logo Usage
- **Primary Logo:** Full color version (gradient)
- **Mono Logo:** White version for dark backgrounds
- **Icon Logo:** Symbol only (for favicons, social)
- **Sizes:** SVG for scalability, PNG exports at 2x, 4x

---

## INTERACTIVE ELEMENTS

### Email Signup Forms
```javascript
// React Hook Form + Zod
const schema = z.object({
  email: z.string().email("Invalid email"),
  userType: z.enum(["player", "investor", "partner", "creator"])
});

// Success state
onSubmit: Show success message with confetti animation
Store: Add to waitlist database
Send: Confirmation email

// Error states
- Invalid email: Red border + error text below
- Already signed up: "You're already on the list!" message
- Server error: Retry button appears
```

### Video Modal
```javascript
// Framer Motion modal
- Backdrop: Dark overlay with blur (backdrop-filter)
- Modal: Scale in from center (spring animation)
- Close: X button top-right + click outside to close
- Video: Autoplay on open, pause on close
- YouTube API: iframe with controls
```

### Wallet Connection (Future)
```javascript
// Solana Wallet Adapter
- Button: "Connect Wallet" (gradient style)
- Modal: List of wallets (Phantom, Solflare, etc.)
- State: Show connected address (truncated)
- Disconnect: Option in dropdown menu
```

---

## RESPONSIVE BREAKPOINTS

```css
/* Tailwind Breakpoints */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Laptop */
xl: 1280px  /* Desktop */
2xl: 1536px /* Large desktop */

/* Mobile-first approach */
- Stack all multi-column layouts on mobile
- Reduce font sizes 20-30% on mobile
- Hide complex animations on mobile (performance)
- Touch-friendly tap targets (min 44x44px)
- Collapse navigation to hamburger menu
```

---

## SEO & METADATA

### Page Title & Description
```html
<title>Infinite Imagination Battle Arena | Create, Battle, Earn on Solana</title>
<meta name="description" content="Design unique characters and skills from imagination. Battle in AI-powered text narratives. Own NFTs on Solana. Earn $BATTLE tokens. Join the revolution." />
```

### Open Graph Tags
```html
<meta property="og:title" content="Infinite Imagination Battle Arena - Your Imagination is Your Weapon" />
<meta property="og:description" content="Create characters from pure imagination. Battle with AI narration. Own everything as NFTs. Built on Solana." />
<meta property="og:image" content="https://iiba.io/og-image.jpg" />
<meta property="og:url" content="https://iiba.io" />
<meta property="og:type" content="website" />
```

### Twitter Card
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Infinite Imagination Battle Arena" />
<meta name="twitter:description" content="Where imagination becomes reality. Create, battle, earn." />
<meta name="twitter:image" content="https://iiba.io/twitter-card.jpg" />
```

### Structured Data (JSON-LD)
```json
{
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "name": "Infinite Imagination Battle Arena",
  "genre": "RPG, Web3, Battle Arena",
  "platform": "Web, Solana Blockchain",
  "description": "AI-powered RPG where players create characters and skills from imagination"
}
```

---

## ACCESSIBILITY REQUIREMENTS

### WCAG 2.1 AA Compliance
```
✓ Color contrast: 4.5:1 minimum for text
✓ Focus indicators: Visible outline on all interactive elements
✓ Keyboard navigation: Full site navigable without mouse
✓ Alt text: All images have descriptive alt attributes
✓ ARIA labels: Proper roles and labels for components
✓ Screen reader: Semantic HTML structure
✓ Skip links: "Skip to main content" link at top
✓ Form errors: Associated with inputs via aria-describedby
✓ Motion: Respect prefers-reduced-motion media query
```

### Implementation
```css
/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## FORM SUBMISSION ENDPOINTS

### Waitlist Signup
```
POST /api/waitlist
Body: {
  email: string,
  userType: "player" | "investor" | "partner" | "creator",
  source: string (referral source)
}
Response: { success: boolean, message: string }
```

### Contact Form (Investors/Partners)
```
POST /api/contact
Body: {
  name: string,
  email: string,
  company?: string,
  message: string,
  type: "investor" | "partner"
}
Response: { success: boolean, message: string }
```

### Newsletter Subscription
```
POST /api/newsletter
Body: { email: string }
Response: { success: boolean, message: string }
```

---

## THIRD-PARTY INTEGRATIONS

### Analytics
```javascript
// Google Analytics 4
gtag('config', 'G-XXXXXXXXXX');

// Track CTA clicks
gtag('event', 'waitlist_signup', { method: 'hero_cta' });
gtag('event', 'video_play', { video_title: 'gameplay_demo' });
```

### Email Marketing
```javascript
// Mailchimp or ConvertKit integration
// Add emails to waitlist segment
// Trigger welcome email sequence
```

### Social Sharing
```javascript
// Share buttons for Twitter, Facebook, LinkedIn
// Pre-filled text: "I just joined the waitlist for @InfiniteBattleAI 
// - the future of imagination-driven gaming on Solana! 🎮⚔️"
```

---

## CONTENT TONE & VOICE

### Brand Personality
- **Bold:** Confident, revolutionary, challenging status quo
- **Creative:** Emphasizes imagination, uniqueness, artistry
- **Inclusive:** Welcoming to newcomers, not crypto-elitist
- **Exciting:** High energy, action-oriented language
- **Transparent:** Honest about game mechanics and economics

### Writing Style
```
DO:
✓ Use active voice ("Create your character" not "Characters can be created")
✓ Address user directly (second person: "you")
✓ Paint vivid pictures ("Summon void blades" not "Use dark attacks")
✓ Be specific with benefits ("Earn 5-15 $BATTLE per win" not "Earn tokens")
✓ Use power words (imagine, unleash, dominate, legendary, epic)

DON'T:
✗ Use jargon without explanation
✗ Make financial promises ("invest to get rich")
✗ Overhype with empty buzzwords
✗ Use passive, corporate language
✗ Complicate simple concepts
```

### Headline Examples
```
Great:
"Your Imagination is Your Weapon"
"Create. Battle. Own. Earn."
"Where Creativity Defeats Capital"

Avoid:
"Leveraging AI and Blockchain for Gaming"
"The Next Generation of Digital Entertainment"
"Innovative Web3 Gaming Platform"
```

---

## PERFORMANCE OPTIMIZATION

### Image Optimization
```javascript
// Next.js Image component
<Image
  src="/hero-background.jpg"
  alt="Battle arena"
  width={1920}
  height={1080}
  priority // Above fold
  quality={85}
  placeholder="blur"
  blurDataURL="data:image/..." // Low-res placeholder
/>

// Use WebP format with JPG fallback
// Lazy load below-fold images
// Serve responsive sizes (srcset)
```

### Code Splitting
```javascript
// Dynamic imports for heavy components
const BattleDemo = dynamic(() => import('@/components/BattleDemo'), {
  loading: () => <Skeleton />,
  ssr: false // Client-side only for three.js
});
```

### Font Loading
```javascript
// next/font for optimal loading
import { Inter, Space_Grotesk } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap' });
```

### Bundle Size
```
Target: <200KB initial JS bundle (gzipped)
- Remove unused dependencies
- Tree-shake Tailwind CSS
- Minimize three.js imports
- Use production builds
```

---

## DEPLOYMENT CHECKLIST

### Pre-Launch
- [ ] All CTAs functional
- [ ] Forms submit to correct endpoints
- [ ] Mobile responsive on all pages
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge)
- [ ] Lighthouse audit scores 90+
- [ ] SEO meta tags complete
- [ ] Analytics tracking configured
- [ ] Social sharing images generated
- [ ] Favicon and app icons added
- [ ] 404 page designed
- [ ] Loading states implemented
- [ ] Error boundaries in place

### Post-Launch
- [ ] Monitor form submissions
- [ ] Track CTA conversion rates
- [ ] A/B test headline variations
- [ ] Gather user feedback
- [ ] Monitor Core Web Vitals
- [ ] Check email deliverability
- [ ] Social media promotion
- [ ] Community engagement (Discord/Twitter)

---

## FILE STRUCTURE

```
/app
  /page.tsx (main landing page)
  /layout.tsx (root layout with metadata)
  /globals.css (Tailwind imports)

/components
  /sections
    /Hero.tsx
    /ProblemSolution.tsx
    /HowItWorks.tsx
    /Features.tsx
    /Tokenomics.tsx
    /GameplayShowcase.tsx
    /Roadmap.tsx
    /Team.tsx
    /Partners.tsx
    /FAQ.tsx
  /ui
    /Button.tsx
    /Card.tsx
    /Input.tsx
    /Modal.tsx
    /Accordion.tsx
    /WaitlistForm.tsx
    /ContactForm.tsx
  /animations
    /ParticleBackground.tsx (Three.js)
    /ScrollAnimations.tsx (GSAP wrapper)
    /CountUp.tsx
  /layout
    /Navbar.tsx
    /Footer.tsx

/public
  /images
    /hero-background.jpg
    /character-creation-mockup.png
    /skill-editor-mockup.png
    /battle-narrative-example.png
    /marketplace-mockup.png
    /leaderboard-mockup.png
  /icons
    /logo.svg
    /logo-mono.svg
    /favicon.ico
  /videos
    /gameplay-demo.mp4 (if applicable)

/lib
  /animations.ts (Framer Motion variants)
  /utils.ts (helper functions)
  /validations.ts (Zod schemas)

/styles
  /animations.css (custom keyframes)

/api
  /waitlist/route.ts
  /contact/route.ts
  /newsletter/route.ts
```

---

## SPECIFIC COMPONENT INSTRUCTIONS

### Hero Section Component
```tsx
// Hero.tsx
'use client';

import { motion } from 'framer-motion';
import { ParticleBackground } from '@/components/animations/ParticleBackground';
import { Button } from '@/components/ui/Button';
import { CountUp } from '@/components/animations/CountUp';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-dark">
      {/* Three.js Background */}
      <ParticleBackground />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-hero bg-clip-text text-transparent"
        >
          Your Imagination is Your Weapon
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-text-secondary mb-12 max-w-3xl mx-auto"
        >
          Create unique characters and skills from pure imagination. 
          Battle in AI-powered text narratives. Own everything as NFTs on Solana.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Button variant="primary" size="lg" onClick={scrollToWaitlist}>
            Join the Waitlist
          </Button>
          <Button variant="secondary" size="lg" onClick={openDemoVideo}>
            Watch How It Works
          </Button>
        </motion.div>
        
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          <div className="stat-card">
            <CountUp end={10000} suffix="+" duration={2} />
            <p className="text-text-muted mt-2">Beta Signups</p>
          </div>
          <div className="stat-card">
            <CountUp end={500000} suffix="" duration={2.5} />
            <p className="text-text-muted mt-2">Imagined Skills</p>
          </div>
          <div className="stat-card">
            <span className="text-3xl font-bold text-accent-gold">$BATTLE</span>
            <p className="text-text-muted mt-2">Token Coming Soon</p>
          </div>
          <div className="stat-card">
            <span className="text-3xl font-bold text-primary-purple">Solana</span>
            <p className="text-text-muted mt-2">Blockchain Powered</p>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown className="w-8 h-8 text-text-muted" />
      </motion.div>
    </section>
  );
}
```

### Particle Background Component (Three.js)
```tsx
// ParticleBackground.tsx
'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 50;
    
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    
    // Create particles
    const particleCount = 200;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    const colorPalette = [
      new THREE.Color(0x8B5CF6), // Purple
      new THREE.Color(0x3B82F6), // Blue
      new THREE.Color(0xEC4899), // Pink
    ];
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
      
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    
    const particleSystem = new THREE.Points(particles, material);
    scene.add(particleSystem);
    
    // Add geometric shapes
    const geometries = [
      new THREE.BoxGeometry(2, 2, 2),
      new THREE.TetrahedronGeometry(2),
      new THREE.OctahedronGeometry(2),
    ];
    
    const shapes: THREE.Mesh[] = [];
    for (let i = 0; i < 15; i++) {
      const geometry = geometries[Math.floor(Math.random() * geometries.length)];
      const material = new THREE.MeshPhongMaterial({
        color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
        transparent: true,
        opacity: 0.3,
        wireframe: true,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      shapes.push(mesh);
      scene.add(mesh);
    }
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    const pointLight = new THREE.PointLight(0x8B5CF6, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);
    
    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Rotate particles
      particleSystem.rotation.y += 0.001;
      particleSystem.rotation.x += 0.0005;
      
      // Rotate shapes
      shapes.forEach((shape, i) => {
        shape.rotation.x += 0.002 * (i % 2 === 0 ? 1 : -1);
        shape.rotation.y += 0.003 * (i % 3 === 0 ? 1 : -1);
      });
      
      // Mouse parallax
      camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);
      
      renderer.render(scene, camera);
    };
    
    animate();
    
    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);
  
  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 opacity-40"
      style={{ pointerEvents: 'none' }}
    />
  );
}
```

### Button Component
```tsx
// Button.tsx
import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className,
  children,
  ...props 
}: ButtonProps) {
  const baseStyles = "font-semibold rounded-lg transition-all duration-200 relative overflow-hidden group";
  
  const variants = {
    primary: `
      bg-gradient-cta text-white
      hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]
      hover:scale-105
      active:scale-100
    `,
    secondary: `
      bg-bg-card border-2 border-primary-purple text-white
      hover:bg-primary-purple/20 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]
      hover:scale-105
      active:scale-100
    `,
    outline: `
      border-2 border-text-muted text-text-primary
      hover:border-primary-purple hover:text-primary-purple
      hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]
    `,
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Glow effect on hover */}
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}
    </button>
  );
}
```

### Waitlist Form Component
```tsx
// WaitlistForm.tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import confetti from 'canvas-confetti';

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  userType: z.enum(['player', 'investor', 'partner', 'creator']),
});

type FormData = z.infer<typeof schema>;

export function WaitlistForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { userType: 'player' },
  });
  
  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
        
        // Trigger confetti
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8B5CF6', '#3B82F6', '#EC4899'],
        });
        
        // Track conversion
        if (typeof gtag !== 'undefined') {
          gtag('event', 'waitlist_signup', {
            user_type: data.userType,
          });
        }
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Failed to submit. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  if (isSubmitted) {
    return (
      <div className="text-center p-8 bg-bg-card rounded-2xl border border-primary-purple/30">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold mb-2 text-white">You're On The List!</h3>
        <p className="text-text-secondary">
          Check your email for confirmation and exclusive updates.
        </p>
      </div>
    );
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <div>
          <Input
            type="email"
            placeholder="Enter your email"
            {...register('email')}
            error={errors.email?.message}
          />
        </div>
        
        <div className="flex gap-2">
          {(['player', 'investor', 'partner', 'creator'] as const).map((type) => (
            <label key={type} className="flex-1">
              <input
                type="radio"
                value={type}
                {...register('userType')}
                className="sr-only peer"
              />
              <div className="px-3 py-2 text-center rounded-lg border-2 border-text-muted text-text-muted cursor-pointer transition-all peer-checked:border-primary-purple peer-checked:text-white peer-checked:bg-primary-purple/20 hover:border-primary-purple/50">
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </div>
            </label>
          ))}
        </div>
        
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? 'Joining...' : 'Join Waitlist'}
        </Button>
      </div>
      
      <p className="text-sm text-text-muted mt-4 text-center">
        Early access + exclusive $BATTLE airdrops 🎁
      </p>
    </form>
  );
}
```

### FAQ Accordion Component
```tsx
// Accordion.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface AccordionProps {
  question: string;
  answer: string;
}

export function Accordion({ question, answer }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-text-muted/20 last:border-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-start justify-between text-left group"
      >
        <span className="text-lg font-semibold text-white group-hover:text-primary-purple transition-colors pr-4">
          {question}
        </span>
        <span className="flex-shrink-0 text-primary-purple">
          {isOpen ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
        </span>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-text-secondary leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

---

## CURSOR AI SPECIFIC INSTRUCTIONS

### Code Generation Preferences
```
1. Use TypeScript for all components
2. Use 'use client' directive for interactive components
3. Prefer functional components with hooks
4. Use Tailwind utility classes (no custom CSS unless necessary)
5. Implement proper error boundaries
6. Add loading states for all async operations
7. Make all images responsive with Next.js Image component
8. Add proper ARIA labels for accessibility
9. Use semantic HTML (header, main, section, article, footer)
10. Implement proper SEO with metadata
```

### Testing Requirements
```
Before considering complete:
- Test on mobile (375px), tablet (768px), desktop (1920px)
- Test with keyboard navigation only
- Test with screen reader (VoiceOver or NVDA)
- Run Lighthouse audit (target 90+ on all metrics)
- Test form validation (valid and invalid inputs)
- Test all CTAs and links
- Verify animations respect prefers-reduced-motion
- Check color contrast ratios
- Test loading states and error states
```

### Code Style
```typescript
// Use clear, descriptive naming
const handleWaitlistSubmit = () => {} // Good
const onSubmit = () => {} // Okay
const f = () => {} // Bad

// Destructure props
export function Component({ title, description }: Props) // Good
export function Component(props: Props) // Okay

// Use early returns
if (!data) return <Loading />;
return <Content data={data} />; // Good

// Extract complex logic to hooks or utils
const { isValid, error } = useFormValidation(data); // Good
```

---

## FINAL DELIVERABLE CHECKLIST

### Must-Have Features
- [x] Fully responsive design (mobile-first)
- [x] Three.js animated hero background
- [x] Smooth scroll animations (GSAP + Framer Motion)
- [x] Functional waitlist form with validation
- [x] Contact form for investors/partners
- [x] FAQ accordion component
- [x] Video modal for gameplay demo
- [x] Sticky navigation with scroll indicator
- [x] Footer with newsletter signup
- [x] Loading states for all forms
- [x] Success states with celebration (confetti)
- [x] Error handling and user feedback
- [x] SEO metadata and Open Graph tags
- [x] Analytics tracking integration
- [x] Accessibility compliance (WCAG 2.1 AA)

### Nice-to-Have Features
- [ ] Dark/light mode toggle (optional, default dark)
- [ ] Language switcher (if multi-language)
- [ ] Advanced search in FAQ section
- [ ] Live visitor counter
- [ ] Social proof notifications ("John just joined!")
- [ ] Referral link generator
- [ ] Share buttons for social media
- [ ] Easter eggs (hidden interactions)

### Performance Targets
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3.5s
- Cumulative Layout Shift: <0.1
- First Input Delay: <100ms
- Lighthouse Performance: 90+
- Bundle size: <200KB (gzipped)

---

## INSPIRATION REFERENCES

### Visual Style References
- **Stripe.com** - Clean, modern animations
- **Linear.app** - Minimalist, smooth transitions
- **Vercel.com** - Dark theme, gradient accents
- **Lottiefiles.com** - Playful micro-interactions
- **Awwwards.com/inspiration** - Cutting-edge design trends

### Animation References
- **Apple.com** - Scroll-triggered animations
- **Framer.com** - Smooth page transitions
- **Stripe Sessions** - Hero background effects
- **Spline.design** - 3D interactions
- **Rive.app showcase** - Complex animations

### Gaming/Web3 References
- **Solana.com** - Blockchain branding
- **Phantom.app** - Crypto wallet UX
- **Axie Infinity** - Gaming landing page
- **Magic Eden** - NFT marketplace design
- **Fractal.is** - Gaming platform aesthetic

---

## SUPPORT & DOCUMENTATION

### For Questions During Development
```
If unclear on any requirement:
1. Default to modern, clean design
2. Prioritize user experience over flashy effects
3. Make it mobile-friendly first
4. When in doubt, use Tailwind utilities
5. Add console.log with clear labels for debugging
6. Comment complex logic
7. Use TypeScript types strictly
```

### Helpful Resources
```
Tailwind CSS: https://tailwindcss.com/docs
Framer Motion: https://www.framer.com/motion/
GSAP: https://greensock.com/docs/
Three.js: https://threejs.org/docs/
Next.js: https://nextjs.org/docs
React Hook Form: https://react-hook-form.com/
Zod: https://zod.dev/
Lucide Icons: https://lucide.dev/
```

---

## PROJECT COMPLETION CRITERIA

### Definition of Done
```
The landing page is complete when:
✓ All sections are implemented and functional
✓ Responsive on mobile, tablet, and desktop
✓ All forms submit successfully
✓ Animations work smoothly (60fps)
✓ Lighthouse scores are 90+ across the board
✓ No console errors or warnings
✓ Accessibility audit passes
✓ All CTAs are trackable in analytics
✓ SEO metadata is complete
✓ Code is commented and clean
✓ README.md with setup instructions is included
```

---

## EXAMPLE README.md TO INCLUDE

```markdown
# Infinite Imagination Battle Arena - Landing Page

A high-performance, animated landing page built with Next.js, Three.js, and Framer Motion.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- GSAP (scroll animations)
- Three.js (3D background)
- React Hook Form + Zod (forms)

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation
\`\`\`bash
npm install
\`\`\`

### Development
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000)

### Build
\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure
- `/app` - Next.js pages and layouts
- `/components` - Reusable React components
- `/lib` - Utility functions and configurations
- `/public` - Static assets

## Environment Variables
Create a `.env.local` file:
\`\`\`
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
API_ENDPOINT=https://api.iiba.io
\`\`\`

## Deployment
Optimized for Vercel:
\`\`\`bash
vercel deploy
\`\`\`

## Performance
- Lighthouse Score: 95+
- First Load JS: <150KB gzipped
- Fully responsive
- Accessibility: WCAG 2.1 AA compliant

## License
Proprietary - Infinite Imagination Battle Arena Team
\`\`\`

---

## END OF PROMPT

**Summary:** You are now equipped to build a world-class landing page for IIBA. Follow the specifications carefully, prioritize user experience, and create something that makes people want to join immediately. The page should feel alive, exciting, and premium while remaining fast and accessible.

**Good luck! Build something legendary. 🚀⚔️**