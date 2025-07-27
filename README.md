# 🌟 Rudhviyom Portfolio

A modern, responsive Angular portfolio application showcasing personal projects, skills, and experience. Built with Angular 20, featuring a clean design and smooth user experience.

## 🚀 Live Demo

- **Vercel**: [https://rudhviyom-oyu3vin9q-mahesh-kumar-prajapats-projects.vercel.app](https://rudhviyom-oyu3vin9q-mahesh-kumar-prajapats-projects.vercel.app)
- **GitHub Pages**: [https://prajapatmk01.github.io/rudhviyom-portfolio/](https://prajapatmk01.github.io/rudhviyom-portfolio/)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Components Overview](#components-overview)
- [Installation](#installation)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)

## ✨ Features

- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI/UX** - Clean and professional interface
- ⚡ **Fast Performance** - Optimized Angular build
- 🌐 **SPA Navigation** - Smooth single-page application
- 🔍 **SEO Friendly** - Meta tags and structured data
- 🎯 **TypeScript** - Type-safe development
- 🚀 **PWA Ready** - Progressive Web App capabilities

## 🛠️ Tech Stack

- **Frontend**: Angular 20.1.0
- **Styling**: SCSS, Angular Material
- **Language**: TypeScript
- **Build Tool**: Angular CLI
- **Deployment**: Vercel, GitHub Pages
- **Version Control**: Git

## 📁 Project Structure

```
src/
├── app/
│   ├── components/           # Feature components
│   │   ├── home-new/        # Landing page component
│   │   ├── about-new/       # About section component
│   │   ├── skills-new/      # Skills showcase component
│   │   ├── projects/        # Projects portfolio component
│   │   ├── contact-new/     # Contact information component
│   │   └── shared/          # Shared components
│   ├── services/            # Application services
│   ├── shared/              # Shared utilities
│   ├── environments/        # Environment configurations
│   ├── app.routes.ts        # Application routing
│   ├── app.config.ts        # App configuration
│   └── app.ts              # Root app component
├── assets/                  # Static assets
└── styles.scss             # Global styles
```

## 🧩 Components Overview

### 🏠 HomeNewComponent (`home-new/`)
**Purpose**: Landing page with hero section and introduction
- **Template**: `home-new.html`
- **Styles**: `home-new.scss`
- **Features**: 
  - Hero section with gradient background
  - Call-to-action buttons
  - Responsive design

### 👤 AboutNewComponent (`about-new/`)
**Purpose**: Personal information and background
- **Template**: `about-new.html`
- **Styles**: `about-new.scss`
- **Features**:
  - Personal introduction
  - Timeline component integration
  - Professional experience

### 💼 SkillsNewComponent (`skills-new/`)
**Purpose**: Technical skills and expertise showcase
- **Template**: `skills-new.html`
- **Styles**: `skills-new.scss`
- **Features**:
  - Skill categories
  - Proficiency levels
  - Technology icons

### 🚀 ProjectsComponent (`projects/`)
**Purpose**: Portfolio projects showcase
- **Template**: Inline template
- **Features**:
  - Project filtering system
  - Technology chips
  - Project cards with descriptions
  - External links to live demos and repositories

### 📞 ContactNewComponent (`contact-new/`)
**Purpose**: Contact information and form
- **Template**: `contact-new.html`
- **Styles**: `contact-new.scss`
- **Features**:
  - Contact form
  - Social media links
  - Professional contact details

### 🔄 Shared Components

#### HeaderComponent (`shared/header/`)
- Navigation menu
- Responsive mobile menu
- Logo and branding

#### FooterComponent (`shared/footer/`)
- Footer information
- Social links
- Copyright notice

#### ProjectCardComponent (`shared/project-card/`)
- Reusable project card
- Consistent styling
- Interactive elements

## 🔧 Services

### 📧 EmailService (`services/email.service.ts`)
- Contact form handling
- Email integration
- Form validation

### 🔍 SEOService (`services/seo.service.ts`)
- Meta tag management
- SEO optimization
- Social media tags

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Clone and Setup
```bash
# Clone the repository
git clone https://github.com/prajapatmk01/rudhviyom-portfolio.git

# Navigate to project directory
cd rudhviyom-portfolio

# Install dependencies
npm install

# Start development server
ng serve
```

## 💻 Development

### Development Server
```bash
ng serve
```
Navigate to `http://localhost:4200/`. The app will automatically reload when you change source files.

### Code Scaffolding
```bash
# Generate a new component
ng generate component component-name

# Generate a service
ng generate service service-name

# Generate a module
ng generate module module-name
```

### Building
```bash
# Development build
ng build

# Production build
ng build --configuration production
```

### Testing
```bash
# Run unit tests
ng test

# Run e2e tests
ng e2e
```

### Linting
```bash
# Run linter
ng lint
```

## 🌐 Deployment

### Vercel Deployment
1. Install Vercel CLI: `npm install -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel --prod`

### GitHub Pages Deployment
```bash
# Install GitHub Pages deployer
npm install --save-dev angular-cli-ghpages

# Build and deploy
ng build --base-href "https://prajapatmk01.github.io/rudhviyom-portfolio/"
npx angular-cli-ghpages --dir=dist/portfolio-app/browser
```

### Manual Deployment
1. Build the project: `ng build --configuration production`
2. Upload `dist/portfolio-app/browser/` contents to your hosting provider

## 📝 Configuration Files

### `vercel.json`
```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist/portfolio-app/browser",
  "framework": "angular",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### `angular.json`
- Build configurations
- Asset management
- Style preprocessing
- Output settings

## 🔄 Git Workflow

### Making Changes
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to GitHub
git push origin feature/new-feature

# Create pull request on GitHub
```

### Updating Deployment
```bash
# Commit changes
git add .
git commit -m "Update portfolio content"
git push

# Redeploy to Vercel (automatic)
# Or manual deploy: vercel --prod
```

## 🎨 Customization

### Adding New Sections
1. Generate component: `ng generate component components/new-section`
2. Add route in `app.routes.ts`
3. Update navigation in header component
4. Style with SCSS

### Updating Content
- **Projects**: Edit `projects.component.ts`
- **Skills**: Modify `skills-new.html`
- **About**: Update `about-new.html`
- **Contact**: Edit `contact-new.html`

### Styling
- Global styles: `src/styles.scss`
- Component styles: Individual `.scss` files
- Angular Material theme: Configured in `app.config.ts`

## 🐛 Troubleshooting

### Common Issues

#### Zone.js Error
```bash
# Ensure Zone.js is imported in main.ts
import 'zone.js';
```

#### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Deployment Issues
- Check `vercel.json` output directory
- Verify build succeeds locally
- Check deployment logs on Vercel dashboard

## 📊 Performance

### Bundle Analysis
```bash
# Analyze bundle size
ng build --configuration production --stats-json
npx webpack-bundle-analyzer dist/portfolio-app/browser/stats.json
```

### Optimization Tips
- Lazy load components
- Optimize images
- Use Angular's built-in performance features
- Minimize third-party dependencies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Commit with descriptive messages
6. Push to your fork
7. Create a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Mahesh Kumar Prajapat**
- GitHub: [@prajapatmk01](https://github.com/prajapatmk01)
- Email: prajapatmk1506@gmail.com

## 🙏 Acknowledgments

- Angular Team for the excellent framework
- Angular Material for UI components
- Vercel for hosting platform
- GitHub for version control and Pages hosting

---

⭐ **Star this repository if you find it helpful!**

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
