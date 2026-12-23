<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.4" />
  <img src="https://img.shields.io/badge/React-19.2-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19.2" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-All%20Rights%20Reserved-red?style=for-the-badge" alt="All Rights Reserved" /></a>
</p>
 
<h1 align="center">🌐 Ravi Bhosale — Developer Portfolio</h1>
 
<p align="center">
  <strong>A creative digital space where engineering meets design.</strong>
  <br />
  An interactive developer portfolio showcasing my projects, technical interests, education, and journey in technology.
</p>
 
<p align="center">
  <a href="https://ravi-portfolio-two-sigma.vercel.app/">🌍 Live Portfolio</a> •
  <a href="https://github.com/RAVIxTREME">GitHub</a> •
  <a href="https://www.linkedin.com/in/ravi-bhosale-a6291a393">LinkedIn</a> •
  <a href="https://leetcode.com/u/YpcNNHCeup/">LeetCode</a>
</p>
 
---
 
## 📑 Table of Contents
 
- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#%EF%B8%8F-getting-started)
- [Environment Variables](#-environment-variables)
- [Résumé Generation](#-résumé-generation)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [About Me](#-about-me)
- [Connect With Me](#-connect-with-me)
- [License](#-license)
 
---
 
## ✨ About the Project
 
**Ravi Bhosale — Developer Portfolio** is my personal website, built to present my work, technical skills, projects, education, and continuous learning journey.
 
It's built with **Next.js, React, and TypeScript**, and combines a modern visual experience with interactive components, custom animations, dynamic content, and responsive layouts. Its defining element is an animated **day-to-night hero** that transforms as visitors scroll.
 
The portfolio also integrates GitHub activity, interactive project presentations, a custom terminal interface, and a dynamically generated résumé.
 
<!-- Add a screenshot or GIF here once available, e.g. ![Hero section](public/screenshots/hero.png) -->
 
## 🚀 Features
 
**Experience & Design**
- **Animated Sky Hero:** Day-to-night transition featuring the sun, moon, stars, clouds, and mountains.
- **Responsive Design:** Layouts optimized for desktop, tablet, and mobile.
- **Dark & Light Themes:** Switch between visual themes with the theme toggle.
- **Smooth Animations:** Scroll-based transitions and interactive visual elements.
- **Command Palette:** Navigate the site quickly with `Ctrl + K` or `⌘ + K`.
- **Interactive Terminal:** Explore portfolio information through terminal-style commands.
 
**Content & Projects**
- **Technology Stack:** Interactive grid of development tools and technologies.
- **Project Showcase:** Draggable poster cards with flip interactions and project details.
- **Experience Timeline:** Dedicated section for experience and professional development.
- **Certificates:** Gallery of completed courses and certifications.
 
**Live Data**
- **GitHub Contribution Graph:** Visual representation of recent GitHub activity.
- **Live GitHub Activity:** Recently updated repositories, pulled from the GitHub REST API.
 
**Résumé & Contact**
- **Dynamic Résumé Page:** Dedicated résumé interface with a downloadable PDF.
- **Automated Résumé Parsing:** Extracts information from the résumé PDF and generates structured JSON.
- **Contact Integration:** Quick access to email, GitHub, LinkedIn, and LeetCode.
 
## 🛠️ Tech Stack
 
| Category | Technologies |
|---|---|
| Framework | Next.js 16.4 |
| Frontend | React 19.2 |
| Languages | TypeScript 5, JavaScript |
| Styling | CSS3 |
| Icons | Simple Icons |
| Data Integration | GitHub REST API |
| PDF Processing | PDF.js (`pdfjs-dist`) |
| Analytics | Vercel Analytics |
| Code Quality | ESLint 9 |
| Deployment | Vercel |
| Version Control | Git & GitHub |
 
## 📂 Project Structure
 
```text
PORTFOLIO-RAVI/
│
├── .github/                   # GitHub configuration (FUNDING.yml)
├── app/
│   ├── resume/                # Résumé route
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout, theme setup, and Analytics
│   ├── page.tsx               # Home page
│   ├── icon.png               # Site favicon
│   └── apple-icon.png         # Apple touch icon
│
├── components/
│   ├── Avatar.tsx             # Profile avatar
│   ├── CaseStudy.tsx          # Project case study view
│   ├── Certificates.tsx       # Certificates section
│   ├── CertificateGallery.tsx # Certificate gallery
│   ├── CommandPalette.tsx     # Ctrl/⌘ + K navigation
│   ├── Connect.tsx            # Contact links
│   ├── ContactReveal.tsx      # Contact details reveal
│   ├── DragChip.tsx           # Draggable chip element
│   ├── Eyes.tsx               # Animated eyes element
│   ├── GithubGraph.tsx        # GitHub contribution graph
│   ├── Globe.tsx              # Globe visual
│   ├── IdCard.tsx             # ID card element
│   ├── LiveClock.tsx          # Live clock
│   ├── Nav.tsx                # Site navigation
│   ├── PosterCard.tsx         # Draggable project posters
│   ├── Reveals.tsx            # Scroll reveal animations
│   ├── RightNow.tsx           # "Right now" status card
│   ├── Robot.tsx              # Robot illustration
│   ├── ResumeDoc.tsx          # Résumé renderer
│   ├── ResumeFit.tsx          # Résumé layout fitting
│   ├── Services.tsx           # Services section
│   ├── SkyAmbient.tsx         # Ambient sky effects
│   ├── SkyHero.tsx            # Day-to-night hero
│   ├── StackBento.tsx         # Technology stack grid
│   ├── ThemeToggle.tsx        # Dark/light toggle
│   ├── Timeline.tsx           # Experience timeline
│   ├── TimelineProgress.tsx   # Timeline progress indicator
│   └── icons.tsx              # Shared icon components
│
├── docs/                      # Project documentation
│
├── lib/
│   ├── content.ts             # Portfolio text and content
│   ├── github.ts              # GitHub API helpers
│   ├── resume.ts              # Résumé data helpers
│   └── resume.generated.json  # Generated from the résumé PDF
│
├── public/                    # Static assets (logos, résumé PDF)
│
├── scripts/
│   └── parse-resume.mjs       # Parses the résumé PDF into JSON
│
├── .gitignore
├── LICENSE
├── README.md
├── SECURITY.md
├── eslint.config.mjs
├── make_thumbs.py
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```
 
## ⚙️ Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) (a current LTS version that supports Next.js 16)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
 
### 1. Clone the Repository
 
```bash
git clone https://github.com/RAVIxTREME/PORTFOLIO-RAVI.git
```
 
### 2. Navigate to the Project
 
```bash
cd PORTFOLIO-RAVI
```
 
### 3. Install Dependencies
 
```bash
npm install
```
 
### 4. Run the Development Server
 
```bash
npm run dev
```
 
Open [http://localhost:3000](http://localhost:3000) in your browser. Changes reload automatically.
 
## 🔑 Environment Variables
 
The portfolio retrieves public GitHub information without an authentication token.
 
For higher GitHub API rate limits, you can optionally configure a personal access token. Create a `.env.local` file in the project root:
 
```env
GITHUB_TOKEN=your_github_personal_access_token
```
 
**Security notes:**
- Never commit your actual token. `.env.local` should stay listed in `.gitignore`.
- Keep environment variables private.
- Use a token with only the permissions it needs.
 
## 📄 Résumé Generation
 
The project includes a custom résumé processing workflow. It uses **PDF.js** to extract information from a résumé PDF and generate structured JSON data for the portfolio.
 
```text
Résumé PDF → PDF.js → Text Extraction → Structured Data → resume.generated.json → Résumé Components
```
 
To update the résumé:
 
1. Replace the résumé PDF in the `public/` directory.
2. Regenerate the data:
 
   ```bash
   npm run resume
   ```
 
3. The generated data is saved to `lib/resume.generated.json`.
 
Keep both the résumé PDF and the generated JSON in the repository so the résumé page stays in sync.
 
## 📦 Available Scripts
 
| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run resume` | Generate résumé JSON from the PDF |
 
## 🌍 Deployment
 
The portfolio is deployed on **Vercel**.
 
To deploy your own version:
 
1. Fork this repository.
2. Import it into [Vercel](https://vercel.com/). Vercel detects Next.js automatically.
3. Add any required environment variables, such as `GITHUB_TOKEN`.
4. Deploy the project.
 
For more details, see the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).
 
## 👨‍💻 About Me
 
Hi! I'm **Ravi Bhosale**, an aspiring AI Engineer and software developer from Maharashtra, India.
 
I'm currently pursuing a **Diploma in Artificial Intelligence & Machine Learning**, with a strong interest in:
 
- Python Programming
- Artificial Intelligence & Machine Learning
- Full-Stack Development
- React and Next.js
- Django and MySQL
- Software Engineering
- Programming Language Development
 
One of my ongoing projects is **Ravix**, a statically typed, interpreted programming language developed in Python.
 
My goal is to combine software engineering, problem-solving, and artificial intelligence to build useful and meaningful technology.
 
## 🔗 Connect With Me
 
<p align="center">
  <a href="https://ravi-portfolio-two-sigma.vercel.app/">
    <img src="https://img.shields.io/badge/Portfolio-Visit%20Website-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" />
  </a>
  <a href="https://github.com/RAVIxTREME">
    <img src="https://img.shields.io/badge/GitHub-RAVIxTREME-181717?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/ravi-bhosale-a6291a393">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn" />
  </a>
  <a href="https://leetcode.com/u/YpcNNHCeup/">
    <img src="https://img.shields.io/badge/LeetCode-Profile-FFA116?style=for-the-badge&logo=leetcode&logoColor=black" alt="LeetCode" />
  </a>
</p>
 
<p align="center">
  📧 <a href="mailto:ravixtreme.dev@proton.me">ravixtreme.dev@proton.me</a>
</p>
 
## 📜 License
 
This project is licensed under an **All Rights Reserved** license. Copyright © 2026 Ravi Bhosale. See the [LICENSE](LICENSE) file for details.
 
If you find this project interesting, consider giving it a ⭐ on GitHub. Your support and feedback are always appreciated!
 
---
 
<p align="center">
  <strong>Think. Design. Build. Ship.</strong>
  <br /><br />
  Crafted with ❤️ by <strong>Ravi Bhosale</strong>
  <br />
  <sub>Building today. Engineering tomorrow.</sub>
</p>
 
