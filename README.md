# 🚀 Hitesh Suthar — Portfolio

A premium, animated developer portfolio built with **Next.js 14**, **Three.js (React Three Fiber)**, **Framer Motion**, and **PostgreSQL (Neon DB)** via Prisma ORM.

---

## ✨ Features

- **3D Hero Background** — Floating geometries, animated star field via React Three Fiber
- **Smooth Scroll** — Lenis-powered buttery smooth scrolling
- **Framer Motion** — Section reveal, stagger animations, hover effects, parallax
- **Custom Cursor** — Magnetic trailing cursor ring
- **Dark Theme** — Premium dark UI with cyan/blue accent glow system
- **Admin Panel** — Full CMS at `/admin` (JWT-protected, not linked in UI)
- **Fully Responsive** — Mobile-first, tested on all breakpoints
- **SEO Optimized** — Metadata, OpenGraph, Twitter Card
- **Skeleton Loaders** — Shimmer placeholders while data loads

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Animations | Framer Motion, Lenis (smooth scroll) |
| 3D Graphics | Three.js, React Three Fiber, Drei |
| Backend | Next.js API Routes |
| Database | PostgreSQL via Neon DB |
| ORM | Prisma |
| Auth | JWT (jose) + bcryptjs, HttpOnly cookies |
| Fonts | Syne (display) + DM Sans (body) + JetBrains Mono |

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
Create a local `.env` file with your own Neon DB URL:
```
DATABASE_URL=<your_database_connection_url>
JWT_SECRET=<generate_a_unique_random_secret>
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

### 3. Push database schema + seed data
```bash
# Push schema to Neon DB
npm run db:push

# Seed with your resume data (admin credentials + projects + experience + skills)
npm run db:seed
```

### 4. Start development server
```bash
npm run dev
```

Portfolio live at: **http://localhost:3000**  
Admin panel at: **http://localhost:3000/login**

---

## 🔐 Admin Panel

| Field | Value |
|---|---|
| URL | `/login` (not linked in navbar) |
| Username | `hitesh` |
| Password | Set a unique local password |

After login → redirected to `/admin/dashboard`

### Admin Features:
- **Dashboard** — Stats overview & quick actions
- **Projects** — Add/edit/delete with image upload, tech stack, GitHub/Live URLs
- **Experience** — Add/edit/delete timeline entries
- **About** — Update bio, photo, contact, social links

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── page.tsx              # Main portfolio (SSR, fetches all data)
│   ├── layout.tsx            # Root layout + metadata
│   ├── globals.css           # Global styles, CSS variables
│   ├── login/page.tsx        # Admin login (hidden from navbar)
│   ├── admin/
│   │   ├── layout.tsx        # Admin layout with sidebar
│   │   ├── dashboard/        # Stats & quick links
│   │   ├── projects/         # Project CRUD
│   │   ├── experience/       # Experience CRUD
│   │   └── about/            # About editor
│   └── api/
│       ├── auth/login/       # POST login
│       ├── auth/logout/      # POST logout
│       ├── about/            # GET/PUT about
│       ├── projects/         # GET/POST projects
│       ├── projects/[id]/    # PUT/DELETE project
│       ├── experiences/      # GET/POST experiences
│       ├── experiences/[id]/ # PUT/DELETE experience
│       ├── skills/           # GET/POST skills
│       └── upload/           # POST image upload
├── components/
│   ├── three/ThreeScene.tsx  # React Three Fiber scene
│   ├── ui/SectionHeader.tsx  # Reusable section header
│   ├── admin/AdminSidebar.tsx
│   ├── Navbar.tsx
│   ├── HeroSection.tsx       # 3D hero + typewriter
│   ├── AboutSection.tsx
│   ├── ExperienceSection.tsx # Animated timeline
│   ├── ProjectsSection.tsx   # Cards + live preview modal
│   ├── SkillsSection.tsx     # Animated skill bars
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   ├── CustomCursor.tsx      # Magnetic cursor
│   └── SmoothScroll.tsx      # Lenis wrapper
├── lib/
│   ├── prisma.ts             # Prisma client singleton
│   └── auth.ts               # JWT helpers
├── hooks/
│   └── useInView.ts          # Intersection observer hook
├── prisma/
│   ├── schema.prisma         # DB schema
│   └── seed.ts               # Seed script
├── middleware.ts             # Route protection for /admin
├── .env                      # Environment variables
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# DATABASE_URL, JWT_SECRET, NEXT_PUBLIC_BASE_URL
```

### Build locally
```bash
npm run build
npm start
```

---

## 🎨 Customization

### Colors (tailwind.config.js + globals.css)
```css
--accent-cyan: #00e5ff;   /* Primary accent */
--accent-blue: #2979ff;   /* Secondary accent */
--accent-purple: #7c3aed; /* Tertiary accent */
```

### Fonts
- Display: **Syne** (headings)
- Body: **DM Sans** (paragraphs)
- Code: **JetBrains Mono** (labels, tech tags)

---

## 📧 Contact Form

The contact form is wired up with a simulated submit. To connect a real email service, update `handleSubmit` in `components/ContactSection.tsx`:

```ts
// Option 1: Resend
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);
await resend.emails.send({ from: '...', to: '...', subject: '...', html: '...' });

// Option 2: Nodemailer
// Option 3: EmailJS (client-side, no backend needed)
```

---

## 🛢 Database Schema

| Model | Fields |
|---|---|
| Admin | id, username, password |
| About | name, title, bio, email, phone, location, avatarUrl, github, linkedin |
| Project | title, description, imageUrl, techStack[], githubUrl, liveUrl, featured |
| Experience | company, role, startDate, endDate, current, location, description[] |
| Skill | name, category, level, order |

---

Built with ❤️ by Hitesh Suthar


### Security note

Use unique local development credentials. Do not commit actual `.env` files, database URLs, passwords or signing keys. Rotate any credentials previously committed or shared; deleting them from this README does not remove them from Git history.
