# 🎨 VRAIS - AI UI Generation Prompts

Gunakan prompt ini di tools seperti **v0.dev**, **Bolt.new**, atau **Claude 3.5 Sonnet** untuk generate UI awal yang akurat sesuai branding VRAIS.

---

## 🚀 Master Context Prompt
*(Copy-paste ini di awal chat untuk set context project)*

```text
You are an expert UI/UX Designer and Frontend Developer specializing in "Futuristic Glassmorphism" aesthetics. You are building the UI for **VRAIS (Humanity Guardian)**, a SaaS platform that verifies human-made digital art using file forensics and C2PA standards.

**Tech Stack:**
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS
- Animation: Framer Motion
- UI Library: Lucide React (icons), potential use of Aceternity UI or Shadcn/UI primitives.
- Fonts: **"Space Grotesk"** (Headlines/Display), **"Inter"** (Body/UI). Matches the current codebase configuration.

**Visual Identity (Iridescent Pastel):**
- **Vibe:** "High-End Gallery meets Silicon Valley". Pristine, transparent, ethereal but precise.
- **Core Aesthetic:** Glassmorphism (backdrop-blur-md/lg), thin 0.5px borders, subtle holographic mesh gradients.
- **Primary Color:** Vivid Lilac (#D8B4FE) - Used for primary actions/highlights.
- **Secondary Color:** Electric Mint (#9AF6E4) - Used for "Verified/Security" status.
- **Accent Color:** Sky Glaze (#BAE6FD) - Used for airy backgrounds/gradients.
- **Background:** Deep rich dark mode or extremely clean light mode (user preference: usually dark mode for crypto/art tools). Let's aim for a **"Deep Space" Dark Mode** with pastel glowing accents.
```

---

## 🏠 Prompt 1: Landing Page (Hero & Value Prop)

```text
Create a stunning, high-conversion **Landing Page** for VRAIS.

**Key Sections:**
1.  **Hero Section:**
    *   Headline: "Certified Soul. No Prompt Required." (Font: Space Grotesk, large, perhaps with a text-gradient effect using Lilac to Mint).
    *   Subheadline: "The new standard for digital authenticity. We verify the *process*, not just the pixels."
    *   Primary CTA: "Verify Artwork" (Button: Glass effect, 1px gradient border, glowing hover).
    *   Visual: An abstract 3D prism or floating glass layers representing the "Trinity of Verification" (WIP, Layers, Metadata).
2.  **The Problem:**
    *   Three visually distinct cards showing the threat of AI Art: "Identity Theft", "Devalued Skill", "Trust Crisis". Use dark glass cards with red/orange subtle warning glows.
3.  **The Solution (The Trinity):**
    *   Showcase the 3 methods using an interactive grid or bento-hox layout:
        *   **Method A: WIP Hashing** (Icon: Time/History)
        *   **Method B: Layer Forensics** (Icon: Layers/Stack)
        *   **Method C: C2PA Credentials** (Icon: Fingerprint/Shield)
4.  **Footer:** Clean, minimalist.

**Style Restrictions:**
- Use heavy `backdrop-filter: blur()`.
- Borders should be extremely subtle (`border-white/10`).
- Use glowing orb effects in the background for depth.
```

---

## 📊 Prompt 2: Artist Dashboard (Main App)

```text
Design the **Dashboard Layout** for a logged-in Artist.

**Layout Structure:**
- **Sidebar (Left):** Glassmorphic vertical navigation. Links: Overview, Verify New, My Certificates, Settings, API Keys.
- **Top Bar:** Breadcrumbs, User Profile dropdown (avatar + name), Notification bell.
- **Main Content Area:**

**Dashboard Widgets:**
1.  **"Authenticity Score" Card:** A large circular progress ring showing the average score (e.g., "98% Human"). Color: Electric Mint (#9AF6E4).
2.  **"Usage Stats":** Bar chart showing specific verifications this month vs limit.
3.  **"Recent Certificates" Table:**
    *   Columns: Thumbnails, Title, Method Used (Badge icon), Date, Status (Verified/Pending).
    *   Rows should have a hover effect (slight lift + glow).
    *   Status badges should be pill-shaped with glowing dots (Green for Verified, Amber for Processing).

**Interaction:**
- When hovering over the Sidebar, it should expand slightly or glow.
- Charts should animate on load (Framer Motion).
```

---

## 📤 Prompt 3: Verification Flow (The Core Feature)

```text
Create the **"New Verification"** page interface. This is the most complex part.

**Step 1: Upload Area**
- A large, cinematic Drag & Drop zone.
- Text: "Drop your .PSD, .CLIP, or Source Files here".
- Visual: When dragging a file, the border should pulse with the Primary Color (#D8B4FE).

**Step 2: Method Selector (The Trinity)**
- A 3-column selection card component.
- **Card 1: Basic (Layer Parsing)** - "Check internal file structure".
- **Card 2: Standard (WIP Hashing)** - "Upload sketch + lineart + final". (Needs secondary upload zones if selected).
- **Card 3: Premium (C2PA)** - "Verify crypto-signature".
- *Behavior:* Users can select multiple. Selected cards get a "Mint/Green" border and glow.

**Step 3: Identity & details**
- Inputs: Title, Description, Tags.
- "Analyze" Button: Large, full-width, pulsing animation waiting for click.
```

---

## 📜 Prompt 4: Public Certificate (The Final Output)

```text
Design the **Public Certificate Page** that artists share (e.g., `vrais.app/verify/123xyz`).

**Vibe:** Needs to look like a digital currency bill or a high-security document.

**Elements:**
1.  **The Badge:** A central, rotating 3D-like badge (Gold/Silver/Diamond) indicating the tier.
2.  **Artwork Preview:** High-quality zoomable image of the verified art.
3.  **Verification Timeline:** A vertical stepper showing:
    *   "File Hash Created: [Timestamp]"
    *   "Layer Structure Analyzed: [15 Layers Found]"
    *   "Identity Confirmed: [Artist Name]"
4.  **Meta Details:** File Size, Software Used, Creation Date.
5.  **"Verified Human" Seal:** A prominent stamp/seal in Electric Mint color.
6.  **QR Code:** For verifying on mobile.

**Constraint:**
- This page must look good heavily compressed (for social media previews/OpenGraph).
```

---

## 🔐 Prompt 5: Login & Auth Pages

```text
Design the **Login and Registration Pages** (`/login`, `/register`).

**Layout:**
- **Split Screen:**
    - **Left Side (Visual):** A deep, immersive abstract 3D visual (similar to the Hero section's "Trinity Prism" or floating glass layers). Text overlay: "Protecting the Future of Creativity."
    - **Right Side (Form):** Clean, minimal glassmorphic form for input.

**Form Elements:**
1.  **Header:** "Welcome Back" (Space Grotesk).
2.  **Inputs:** Email & Password fields with floating labels or subtle placeholders.
    - *State:* Default border is white/10. Focus border is Lilac (#D8B4FE).
3.  **Primary Button:** "Sign In" - Full width, gradient background (Lilac to Mint).
4.  **Social Auth:** "Continue with Google" / "Continue with Apple" buttons (outlined, white/20).
5.  **Toggle:** "Don't have an account? [Sign Up]" (Link color: Mint).

**Micro-interactions:**
- Input fields should glow slightly when focused.
- Button should have a subtle "shine" animation on hover.
- Error messages should appear with a soft shake animation and red glow.
```
