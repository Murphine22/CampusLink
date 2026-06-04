# CampusLink - Campus Community Platform

**CampusLink** is a modern web application designed to connect Nigerian students on campus. It serves as a centralized platform for students to discover features, join the community, and access study resources.

## 🎯 Overview

CampusLink aims to foster collaboration and community among Nigerian campus students by providing:
- A unified platform for student engagement
- Easy access to campus resources and forums
- Study group connections
- Community-driven features and support

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Available Scripts](#available-scripts)
- [Component Overview](#component-overview)
- [Styling](#styling)
- [Contributing](#contributing)
- [License](#license)

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 16.2.0 with React 19
- **Language**: TypeScript
- **Styling**: 
  - [Tailwind CSS](https://tailwindcss.com/) 4.2.0
  - [PostCSS](https://postcss.org/) for CSS processing
  - Custom global styles
- **UI Components**:
  - [Radix UI](https://www.radix-ui.com/) - Accessible components
  - [Lucide React](https://lucide.dev/) - Icon library
  - [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
  - Custom UI component library (`components/ui`)
- **Forms & Validation**:
  - [React Hook Form](https://react-hook-form.com/)
  - [Zod](https://zod.dev/) for schema validation
  - [@hookform/resolvers](https://github.com/react-hook-form/resolvers)
- **Rich Components**:
  - [Recharts](https://recharts.org/) - Data visualization
  - [Embla Carousel](https://www.embla-carousel.com/) - Carousel functionality
  - [React Day Picker](https://react-day-picker.js.org/) - Calendar picker
  - [Resizable Panels](https://github.com/bvaughn/react-resizable-panels)
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

## 📁 Project Structure

```
campus-link-website/
├── app/                           # Next.js app directory
│   ├── page.tsx                   # Home page
│   ├── layout.tsx                 # Root layout
│   ├── globals.css                # Global styles
│   ├── login/
│   │   └── page.tsx              # Login page
│   └── signup/
│       └── page.tsx              # Sign-up page
├── components/                    # Reusable React components
│   ├── header.tsx                # Navigation header
│   ├── hero.tsx                  # Hero section
│   ├── features.tsx              # Features showcase
│   ├── stats.tsx                 # Statistics section
│   ├── personas.tsx              # User personas section
│   ├── cta-section.tsx           # Call-to-action section
│   ├── footer.tsx                # Footer with social links
│   ├── signup-form.tsx           # Sign-up form component
│   ├── theme-provider.tsx        # Theme context provider
│   └── ui/                       # UI component library
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── form.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── accordion.tsx
│       ├── alert.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── breadcrumb.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── command.tsx
│       ├── context-menu.tsx
│       ├── carousel.tsx
│       ├── chart.tsx
│       ├── dropdown-menu.tsx
│       ├── hover-card.tsx
│       ├── input-group.tsx
│       ├── input-otp.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── progress.tsx
│       ├── radio-group.tsx
│       ├── scroll-area.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── spinner.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── toast.tsx
│       ├── toaster.tsx
│       ├── toggle.tsx
│       ├── toggle-group.tsx
│       ├── tooltip.tsx
│       ├── use-mobile.tsx
│       ├── use-toast.ts
│       └── keyboard.tsx
├── hooks/                         # Custom React hooks
│   ├── use-mobile.ts             # Mobile detection hook
│   └── use-toast.ts              # Toast notification hook
├── lib/                          # Utility functions and helpers
│   └── utils.ts                  # Shared utility functions
├── public/                       # Static assets
│   ├── apple-icon.png
│   ├── icon-dark-32x32.png
│   ├── icon-light-32x32.png
│   ├── icon.svg
│   ├── placeholder-logo.png
│   ├── placeholder-logo.svg
│   ├── placeholder-user.jpg
│   ├── placeholder.jpg
│   └── placeholder.svg
├── styles/                       # Global and component styles
│   └── globals.css
├── components.json               # Component configuration
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── postcss.config.mjs            # PostCSS configuration
├── package.json                  # Project dependencies
├── package-lock.json             # Locked dependency versions
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9.x or later (or yarn, pnpm)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/JOHNNY-OBA/CAMPUSLINK-FRONTEND.git
   cd CAMPUSLINK-FRONTEND
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Application

**Development Mode**
```bash
npm run dev
```
The application will be available at `http://localhost:3000`

**Production Build**
```bash
npm run build
npm start
```

## 📝 Available Scripts

- **`npm run dev`** - Start the development server with hot reload
- **`npm run build`** - Build the application for production
- **`npm start`** - Start the production server
- **`npm run lint`** - Run ESLint to check code quality

## 🧩 Component Overview

### Page Components

- **Header** (`components/header.tsx`) - Main navigation and branding
- **Hero** (`components/hero.tsx`) - Landing page hero section with CTA
- **Features** (`components/features.tsx`) - Showcase of platform features
- **Stats** (`components/stats.tsx`) - Key statistics and metrics
- **Personas** (`components/personas.tsx`) - User personas and use cases
- **CTA Section** (`components/cta-section.tsx`) - Final call-to-action
- **Footer** (`components/footer.tsx`) - Footer with navigation links and social media icons

### Feature Components

- **SignupForm** (`components/signup-form.tsx`) - User registration form with validation
- **ThemeProvider** (`components/theme-provider.tsx`) - Theme context setup

### UI Library

The project includes a comprehensive UI component library in `components/ui/` built on Radix UI for accessible, customizable components.

## 🎨 Styling

- **Tailwind CSS** is used for utility-first CSS styling
- **Global styles** are defined in `app/globals.css` and `styles/globals.css`
- **Dark theme** with green accent color (#22c55e) for primary interactions
- **Responsive design** with mobile-first approach
- **Smooth transitions** and hover effects for better UX

## 🔗 Social Media Integration

The footer includes social media links with icons:
- Twitter
- LinkedIn
- Instagram

Currently, these are placeholder links and should be updated with actual social media URLs.

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile (default)
- Tablet (md: 768px)
- Desktop (lg: 1024px)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private. All rights reserved.

## 👥 Team

Built for Nigerian students by the CampusLink team.

---

**Last Updated**: 2026-04-04
**Version**: 0.1.0
