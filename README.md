<div align="center">

# Adith Singh | Developer Portfolio

**Building intelligent systems and scalable full-stack applications.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen.svg?style=for-the-badge)](https://adith-portfolio-three.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## About

This repository contains the source code for my professional developer portfolio. It is designed to be a clean, highly optimized showcase of my skills, projects, and professional experience as a Software Engineer, Full Stack Developer, and AI/ML enthusiast. 

Built with React and Vite, the user interface utilizes Tailwind CSS for styling and Framer Motion for animations, resulting in a modern, responsive, and production-ready user experience.

## Highlights

- AI & Machine Learning Portfolio
- Full Stack Projects
- Computer Vision Applications
- Modern React Architecture
- Dark & Light Theme
- Fully Responsive
- Accessibility Focused
- Performance Optimized
- Recruiter Friendly
- Clean Code Architecture

## Why This Portfolio?

**Purpose:** This portfolio serves as a central hub for my professional identity, demonstrating my technical capabilities and project experience to prospective employers and collaborators.

**What to Expect:** Visitors will find detailed breakdowns of my technical projects, complete with architecture descriptions, technologies used, and live demonstrations. 

**Technical Approach:** The architecture prioritizes performance and maintainability. By leveraging React's component model and lazy loading, alongside strict semantic HTML and ARIA standards, the application delivers a seamless experience across all devices.

---

## Features

- **Dark & Light Theme** - Seamless theme switching with system preference detection and persistence.
- **Responsive Design** - Optimized layouts across mobile, tablet, and desktop viewports.
- **Modern UI** - Clean design language utilizing appropriate spacing and typography.
- **Animations** - Scroll-triggered entrance animations powered by Framer Motion.
- **Project Showcase** - Detailed project cards highlighting tech stacks, architectures, and live demos.
- **Certifications** - Dedicated section for professional licenses and training certificates.
- **Resume Integration** - Direct integration for viewing and downloading the latest CV.
- **Contact Form** - Fully functional email integration via EmailJS with state feedback.
- **SEO Ready** - Structured data, semantic HTML, and Open Graph tags implemented.
- **Accessibility** - ARIA labeling, keyboard navigation support, and high-contrast focus rings.
- **Optimized Delivery** - React.lazy code splitting and extracted animation variants.

---

## Tech Stack

### Core
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

### Styling & UI
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)
![Lucide React](https://img.shields.io/badge/Lucide_React-FF4154?style=for-the-badge&logo=lucide&logoColor=white)

### Tools & Integration
![EmailJS](https://img.shields.io/badge/EmailJS-FCA121?style=for-the-badge&logo=emailjs&logoColor=white)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=for-the-badge&logo=github&logoColor=white)

---

## Folder Structure

```text
├── public/                # Static assets (images, icons, resume, SEO files)
│   ├── certificates/      # PDF certificates
│   ├── robots.txt         
│   └── sitemap.xml        
├── src/
│   ├── assets/            # Project thumbnails and local images
│   ├── components/
│   │   ├── layout/        # Header, Footer, Navigation
│   │   ├── sections/      # Main page sections (Hero, About, Projects, etc.)
│   │   └── ui/            # Reusable components (Button, Card)
│   ├── data/              # Static data arrays (projects, certificates)
│   ├── hooks/             # Custom React hooks (useTheme)
│   ├── pages/             # Route pages (NotFound)
│   ├── App.jsx            # Main application routing and lazy loading
│   ├── index.css          # Global Tailwind configurations and custom CSS variables
│   └── main.jsx           # Application entry point
├── index.html             # HTML template with SEO meta tags
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration
```

---

## Installation & Setup

Follow these steps to run the portfolio locally.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/Adithsingh08533/Adith-portfolio.git
cd Adith-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add your EmailJS credentials:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Running Locally
Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 5. Production Build
To create a production-ready build:
```bash
npm run build
```

---

## Deployment

This project is optimized for deployment on Vercel.

1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Ensure the Framework Preset is set to **Vite**.
5. Add your `.env` variables in the Environment Variables section.
6. Click **Deploy**.

---

## Lighthouse & Optimization

This portfolio adheres to modern web development standards. It has been built and tested to follow best practices in the following areas:
- **Performance:** Implements `React.lazy` component chunking and lazy-loading for off-screen images.
- **Accessibility:** Enforces strict ARIA labeling, semantic HTML (`main`, `nav`, `footer`), and high-contrast focus states for keyboard navigation.
- **SEO:** Utilizes dynamic meta tags, Open Graph tags, a `sitemap.xml`, and JSON-LD structured data for accurate search engine indexing.

---

## Screenshots

*(Place your screenshot images in the `public/assets/screenshots/` or `src/assets/screenshots/` folder and update the paths below once added.)*

| Light Mode | Dark Mode |
| :---: | :---: |
| <img src="assets/screenshots/home-light.png" alt="Light Mode Home" width="400"/> | <img src="assets/screenshots/home-dark.png" alt="Dark Mode Home" width="400"/> |

| Projects Section | Contact Section |
| :---: | :---: |
| <img src="assets/screenshots/projects.png" alt="Projects View" width="400"/> | <img src="assets/screenshots/contact.png" alt="Contact Form View" width="400"/> |

---

## Customization Guide

To personalize this portfolio, modify the following files:

- **Projects:** Edit the data array in `src/components/sections/Projects.jsx`.
- **Certificates:** Update the data in `src/data/certificates.js` and add corresponding PDFs to `public/certificates/`.
- **Skills:** Modify categories and specific skills in `src/components/sections/Skills.jsx`.
- **Experience:** Update roles, companies, and durations in `src/components/sections/Experience.jsx`.
- **Contact Details:** Update the static email and phone information in `src/components/sections/Contact.jsx`.
- **Resume:** Replace `public/resume.pdf` with your updated curriculum vitae.
- **Theme:** Adjust the HSL color variables in `src/index.css` to modify the global color palette.

---

## Credits

Open-source libraries utilized in this project:
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- [EmailJS](https://www.emailjs.com/)

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Contact

- **Portfolio Website:** [adith-portfolio-three.vercel.app](https://adith-portfolio-three.vercel.app)
- **Email:** adithsingh08533@gmail.com
- **LinkedIn:** [adithsingh08533](https://www.linkedin.com/in/adithsingh08533)
- **GitHub:** [Adithsingh08533](https://github.com/Adithsingh08533)

<br/>

<div align="center">
  <p><strong>Designed & Developed by Adith Singh</strong></p>
</div>
