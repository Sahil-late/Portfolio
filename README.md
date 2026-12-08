# Sahil Late — Portfolio

A responsive personal portfolio for a full-stack developer, built to showcase selected projects, professional links, and ways to get in touch.

## Features

- Responsive desktop and mobile navigation
- Active section highlighting while scrolling
- Developer introduction and availability status
- About section
- Project showcase with status, descriptions, and technologies
- External project links
- GitHub, LinkedIn, Gmail, and WhatsApp contact actions
- Deployment configuration for Vercel

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Motion
- Lucide React
- React Toastify

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

For Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Configure the values in `.env`:

```env
NEXT_PUBLIC_NAME="NAME SURNAME"
NEXT_PUBLIC_ROLE="Full-Stack Developer"
NEXT_PUBLIC_TAGLINE="Building digital experiences with code and creativity."
NEXT_PUBLIC_GITHUB_URL="https://github.com/USERNAME"
NEXT_PUBLIC_LINKEDIN_URL="https://linkedin.com/in/USERNAME"
NEXT_PUBLIC_EMAIL="EMAIL@gmail.com"
NEXT_PUBLIC_WHATSAPP_URL="https://wa.me/MOBILE_NUMBER"
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```text
app/
├── components/layout/   # Navbar and footer
├── data/                # Project data
├── features/            # Hero, project grid, and contact sections
├── lib/                 # Shared site configuration
├── globals.css          # Global styles
├── layout.tsx           # Root layout and metadata
└── page.tsx             # Portfolio homepage
public/
└── navbar/              # Navigation assets
vercel.json              # Vercel deployment configuration
```

## Projects

Project cards are configured in `app/data/projects.ts`. Each project includes:

- Name and category
- Description
- Technologies
- Development status
- Optional external deployment link

Projects without a deployment link display a notification that they are not deployed yet.

## Deployment

The project is configured for Vercel through `vercel.json`.

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Add the environment variables listed above.
4. Deploy the project.

Alternatively, deploy with the Vercel CLI:

```bash
npx vercel
```
