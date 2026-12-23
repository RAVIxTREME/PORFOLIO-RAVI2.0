 <p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.4.3" />
  <img src="https://img.shields.io/badge/React-19.2.8-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19.2.8" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-All%20Rights%20Reserved-red?style=for-the-badge" alt="All Rights Reserved" /></a>
</p>

<h1 align="center">🌐 Ravi Bhosale — Developer Portfolio</h1>

<p align="center">
  <strong>Think. Design. Build. Ship.</strong>
  <br /><br />
  A creative digital space where engineering meets design.
  <br />
  An interactive portfolio showcasing my projects, technical interests, skills, and journey in technology.
</p>

<p align="center">
  <a href="https://ravi-portfolio-two-sigma.vercel.app/"><strong>🌍 Live Portfolio</strong></a> •
  <a href="https://github.com/RAVIxTREME">GitHub</a> •
  <a href="https://www.linkedin.com/in/ravi-bhosale-a6291a393">LinkedIn</a> •
  <a href="https://leetcode.com/u/YpcNNHCeup/">LeetCode</a>
</p>

---

## 📑 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Résumé Generation](#résumé-generation)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [About Me](#about-me)
- [Connect With Me](#connect-with-me)
- [License](#license)

---

## ✨ About the Project

**Ravi Bhosale — Developer Portfolio** is my personal developer portfolio, built to showcase my work, technical skills, projects, education, and continuous learning journey.

Developed using **Next.js, React, and TypeScript**, the website combines an interactive user experience with custom animations, responsive layouts, and dynamic content.

One of its defining features is an animated **day-to-night hero experience**, where the visual environment transforms as visitors explore the page.

The portfolio also brings together interactive project presentations, GitHub activity, a custom navigation experience, a technology showcase, and a dynamically generated résumé.

The goal is to create more than a traditional portfolio: a digital space that reflects how I learn, experiment, design, and build.

<p align="center">
  <a href="https://ravi-portfolio-two-sigma.vercel.app/">
    <img src="https://img.shields.io/badge/Explore%20the%20Portfolio-Visit%20Website-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Explore Portfolio" />
  </a>
</p>

---

## 🚀 Features

### 🎨 Experience & Interface

- **Animated Sky Hero:** A day-to-night visual transition featuring the sun, moon, stars, clouds, and mountains.
- **Responsive Design:** Layouts designed for desktop, tablet, and mobile devices.
- **Dark & Light Themes:** Switch between themes using the theme toggle.
- **Interactive Animations:** Smooth transitions, scroll-based reveals, and animated visual elements.
- **Command Palette:** Quickly navigate the portfolio using `Ctrl + K` or `⌘ + K`.
- **Custom Visual Elements:** Interactive illustrations and carefully designed interface components.

### 💻 Projects & Technical Showcase

- **Interactive Project Gallery:** Draggable project poster cards with flip interactions and project details.
- **Technology Stack:** An interactive presentation of development tools and technologies.
- **Experience Timeline:** A dedicated timeline showcasing professional development and experience.
- **Certificates Gallery:** A visual collection of completed courses and certifications.
- **Case Study Components:** Components for presenting project information and implementation details.

### 📊 GitHub Integration

- **GitHub Contribution Graph:** A visual overview of GitHub contribution activity.
- **Live Repository Information:** Recently updated repositories retrieved through the GitHub REST API.
- **Dynamic GitHub Data:** Repository information is fetched on the server and cached to reduce unnecessary API requests.

### 📄 Résumé & Contact

- **Dedicated Résumé Page:** A separate résumé interface with a downloadable PDF.
- **Automated PDF Parsing:** Extracts résumé information using PDF.js and generates structured JSON.
- **Responsive Résumé Layout:** Components designed to render résumé content within the website.
- **Contact Integration:** Direct access to email, GitHub, LinkedIn, and LeetCode.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16.4.3 |
| Frontend | React 19.2.8 |
| Languages | TypeScript 5, JavaScript |
| Styling | CSS3 |
| Icons | Simple Icons |
| API Integration | GitHub REST API |
| PDF Processing | PDF.js (`pdfjs-dist`) |
| Analytics | Vercel Analytics |
| Code Quality | ESLint 9 |
| Package Manager | npm |
| Deployment | Vercel |
| Version Control | Git & GitHub |

---

## 📂 Project Structure

```text
PORTFOLIO-RAVI/
│
├── .github/
│   └── FUNDING.yml
│
├── app/
│   ├── resume/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── icon.png
│   └── apple-icon.png
│
├── components/
│   ├── Avatar.tsx
│   ├── CaseStudy.tsx
│   ├── CertificateGallery.tsx
│   ├── Certificates.tsx
│   ├── CommandPalette.tsx
│   ├── Connect.tsx
│   ├── ContactReveal.tsx
│   ├── DragChip.tsx
│   ├── Eyes.tsx
│   ├── GithubGraph.tsx
│   ├── Globe.tsx
│   ├── IdCard.tsx
│   ├── LiveClock.tsx
│   ├── Nav.tsx
│   ├── PosterCard.tsx
│   ├── ResumeDoc.tsx
│   ├── ResumeFit.tsx
│   ├── Reveals.tsx
│   ├── RightNow.tsx
│   ├── Robot.tsx
│   ├── Services.tsx
│   ├── SkyAmbient.tsx
│   ├── SkyHero.tsx
│   ├── StackBento.tsx
│   ├── ThemeToggle.tsx
│   ├── Timeline.tsx
│   ├── TimelineProgress.tsx
│   └── icons.tsx
│
├── docs/
│
├── lib/
│   ├── content.ts
│   ├── github.ts
│   ├── resume.ts
│   └── resume.generated.json
│
├── public/
│   └── [Static assets and résumé PDF]
│
├── scripts/
│   └── parse-resume.mjs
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

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) — use a version supported by Next.js 16.
- npm — included with Node.js.
- [Git](https://git-scm.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/RAVIxTREME/PORTFOLIO-RAVI.git
```

### 2. Open the Project Directory

```bash
cd PORTFOLIO-RAVI
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the following address in your browser:

```text
http://localhost:3000
```

The development server automatically refreshes the page when you make changes to the source files.

---

## 🔑 Environment Variables

The portfolio retrieves public GitHub information through the GitHub REST API.

Authentication is optional. The application can retrieve public repository information without a token, but a token can provide higher API rate limits.

To configure one, create a `.env.local` file in the project root:

```env
GITHUB_TOKEN=your_github_personal_access_token
```

**Security recommendations:**

- Never commit your actual GitHub token.
- Keep `.env.local` private.
- Use a token with only the permissions required for the application.
- Do not expose secrets in client-side code.

---

## 📄 Résumé Generation

The project includes a custom résumé processing workflow powered by **PDF.js**.

It extracts information from a résumé PDF stored in the `public/` directory and generates structured JSON data used by the portfolio's résumé components.

### How It Works

```text
Résumé PDF
    │
    ▼
PDF.js
    │
    ▼
Text Extraction
    │
    ▼
Structured Résumé Data
    │
    ▼
lib/resume.generated.json
    │
    ▼
Résumé Components
```

### Update the Résumé

1. Place the updated résumé PDF inside the `public/` directory.
2. Run the résumé generation command:

```bash
npm run resume
```

3. The parser selects the newest PDF in `public/` and generates:

```text
lib/resume.generated.json
```

Keep the résumé PDF and generated JSON synchronized with your latest résumé information.

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run resume` | Generate résumé JSON from the PDF |

---

## 🌍 Deployment

This portfolio is deployed using **Vercel**.

### Deploy Your Own Version

1. Fork the repository if you have permission to reuse its source.
2. Import the repository into [Vercel](https://vercel.com/).
3. Configure any required environment variables, such as `GITHUB_TOKEN`.
4. Deploy the application.

Vercel automatically detects Next.js projects and configures the deployment environment.

For additional information, refer to the [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying).

**Live Website:** [ravi-portfolio-two-sigma.vercel.app](https://ravi-portfolio-two-sigma.vercel.app/)

---

## 👨‍💻 About Me

Hi! I'm **Ravi Bhosale**, an aspiring AI Engineer and software developer from Maharashtra, India.

I'm currently pursuing a **Diploma in Artificial Intelligence & Machine Learning** and continuously developing my skills in software development and emerging technologies.

### Areas of Interest

- Python Programming
- Artificial Intelligence & Machine Learning
- Full-Stack Development
- React and Next.js
- Django and MySQL
- Software Engineering
- Programming Language Development

I'm also developing **Ravix**, my own statically typed, interpreted programming language using Python.

My goal is to combine software engineering, problem-solving, and artificial intelligence to build useful and meaningful technology.

---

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

---

## 📜 License

This repository is protected under an **All Rights Reserved** license.

Copyright © 2026 Ravi Bhosale.

The source code and repository contents may not be copied, modified, distributed, or used without prior written permission from the copyright owner.

For full terms and permission inquiries, see the [LICENSE](LICENSE) file.

---

<p align="center">
  <strong>If you find this project interesting, consider giving it a ⭐ on GitHub!</strong>
  <br />
  Your support and feedback are always appreciated.
</p>

<p align="center">
  <strong>Think. Design. Build. Ship.</strong>
  <br /><br />
  Crafted with ❤️ by <strong>Ravi Bhosale</strong>
  <br />
  <sub>Building today. Engineering tomorrow.</sub>
</p>
