# 🧩 Components Documentation

This document provides detailed information about all components in the Rudhviyom Portfolio application.

## 📁 Component Structure

```
src/app/components/
├── home-new/           # Landing page component
├── about-new/          # About section component  
├── skills-new/         # Skills showcase component
├── projects/           # Projects portfolio component
├── contact-new/        # Contact information component
└── shared/             # Shared/reusable components
    ├── header/         # Navigation header
    ├── footer/         # Page footer
    └── project-card/   # Project display card
```

## 🏠 HomeNewComponent

### Overview
The main landing page component that welcomes visitors to the portfolio.

### Files
- **Component**: `home-new.ts`
- **Template**: `home-new.html`
- **Styles**: `home-new.scss`

### Features
- Hero section with gradient background
- Introduction text
- Call-to-action buttons
- Responsive design for all screen sizes

### Key Methods
```typescript
ngOnInit(): void {
  // Component initialization
}
```

### Usage
```typescript
import { HomeNewComponent } from './components/home-new/home-new';
```

---

## 👤 AboutNewComponent

### Overview
Displays personal information, background, and professional experience.

### Files
- **Component**: `about-new.ts`
- **Template**: `about-new.html`
- **Styles**: `about-new.scss`

### Features
- Personal introduction
- Professional timeline
- Education background
- Experience highlights

### Data Structure
```typescript
interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
}
```

### Usage
```typescript
import { AboutNewComponent } from './components/about-new/about-new';
```

---

## 💼 SkillsNewComponent

### Overview
Showcases technical skills, technologies, and proficiency levels.

### Files
- **Component**: `skills-new.ts`
- **Template**: `skills-new.html`
- **Styles**: `skills-new.scss`

### Features
- Skill categories (Frontend, Backend, Tools)
- Proficiency indicators
- Technology icons
- Interactive hover effects

### Data Structure
```typescript
interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
  icon?: string;
}
```

### Usage
```typescript
import { SkillsNewComponent } from './components/skills-new/skills-new';
```

---

## 🚀 ProjectsComponent

### Overview
Displays portfolio projects with filtering and detailed information.

### Files
- **Component**: `projects.component.ts` (inline template)

### Features
- Project grid display
- Technology filtering
- Project cards with images
- Links to live demos and repositories
- Responsive grid layout

### Data Structure
```typescript
interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}
```

### Key Methods
```typescript
filterProjects(technology: string): void {
  // Filter projects by technology
}

getUniqueTechnologies(): string[] {
  // Get all unique technologies for filter buttons
}
```

### Usage
```typescript
import { ProjectsComponent } from './components/projects/projects.component';
```

---

## 📞 ContactNewComponent

### Overview
Contact form and professional contact information display.

### Files
- **Component**: `contact-new.ts`
- **Template**: `contact-new.html`
- **Styles**: `contact-new.scss`

### Features
- Contact form with validation
- Social media links
- Professional contact details
- Form submission handling

### Form Structure
```typescript
interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
```

### Key Methods
```typescript
onSubmit(): void {
  // Handle form submission
}

validateForm(): boolean {
  // Form validation logic
}
```

### Usage
```typescript
import { ContactNewComponent } from './components/contact-new/contact-new';
```

---

## 🔄 Shared Components

### HeaderComponent (`shared/header/`)

#### Overview
Navigation header with responsive menu and routing.

#### Features
- Logo and branding
- Navigation menu
- Mobile hamburger menu
- Active route highlighting

#### Key Methods
```typescript
toggleMobileMenu(): void {
  // Toggle mobile menu visibility
}

navigateToSection(section: string): void {
  // Navigate to specific section
}
```

### FooterComponent (`shared/footer/`)

#### Overview
Page footer with social links and copyright information.

#### Features
- Social media links
- Copyright notice
- Quick navigation links

### ProjectCardComponent (`shared/project-card/`)

#### Overview
Reusable card component for displaying project information.

#### Inputs
```typescript
@Input() project: Project;
@Input() showTags: boolean = true;
```

#### Features
- Project image display
- Technology tags
- Action buttons
- Hover animations

---

## 🎨 Styling Guidelines

### SCSS Structure
```scss
.component-name {
  // Component-specific styles
  
  &__element {
    // BEM methodology for element styles
  }
  
  &--modifier {
    // BEM methodology for modifier styles
  }
}
```

### Responsive Breakpoints
```scss
// Mobile
@media (max-width: 767px) { }

// Tablet
@media (min-width: 768px) and (max-width: 1023px) { }

// Desktop
@media (min-width: 1024px) { }
```

---

## 🔧 Component Best Practices

### 1. Component Structure
- Keep components focused and single-purpose
- Use external templates for better maintainability
- Implement OnInit lifecycle hook for initialization

### 2. Data Binding
- Use property binding for dynamic values
- Implement event binding for user interactions
- Use two-way binding sparingly

### 3. Performance
- Use OnPush change detection where appropriate
- Implement trackBy functions for *ngFor loops
- Lazy load components when possible

### 4. Accessibility
- Use semantic HTML elements
- Add ARIA labels where needed
- Ensure keyboard navigation support

---

## 🧪 Testing Components

### Unit Testing Example
```typescript
describe('HomeNewComponent', () => {
  let component: HomeNewComponent;
  let fixture: ComponentFixture<HomeNewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomeNewComponent]
    });
    fixture = TestBed.createComponent(HomeNewComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

---

## 📚 Additional Resources

- [Angular Component Guide](https://angular.io/guide/component-overview)
- [Angular Best Practices](https://angular.io/guide/styleguide)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [SCSS Documentation](https://sass-lang.com/documentation)
