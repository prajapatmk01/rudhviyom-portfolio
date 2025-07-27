# 🛠️ Development Setup Guide

This guide will help you set up the development environment for the Rudhviyom Portfolio application.

## 📋 Prerequisites

### Required Software
- **Node.js**: v18.0.0 or higher
- **npm**: v8.0.0 or higher (comes with Node.js)
- **Git**: Latest version
- **VS Code**: Recommended IDE

### Optional Tools
- **Angular CLI**: `npm install -g @angular/cli`
- **TypeScript**: `npm install -g typescript`
- **Angular DevTools**: Browser extension

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/prajapatmk01/rudhviyom-portfolio.git
cd rudhviyom-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
ng serve
# or
npm start
```

### 4. Open in Browser
Navigate to `http://localhost:4200/`

## 🔧 Development Environment Setup

### VS Code Extensions (Recommended)
```json
{
  "recommendations": [
    "angular.ng-template",
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

### VS Code Settings
Create `.vscode/settings.json`:
```json
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.organizeImports": true
  },
  "emmet.includeLanguages": {
    "typescript": "html"
  },
  "files.associations": {
    "*.html": "html"
  }
}
```

## 📁 Project Structure

```
rudhviyom-portfolio/
├── .angular/                 # Angular cache
├── .vscode/                  # VS Code configuration
├── dist/                     # Build output
├── node_modules/             # Dependencies
├── public/                   # Static assets
├── src/                      # Source code
│   ├── app/                  # Application code
│   │   ├── components/       # Feature components
│   │   ├── services/         # Application services
│   │   ├── shared/           # Shared utilities
│   │   ├── app.routes.ts     # Routing configuration
│   │   ├── app.config.ts     # App configuration
│   │   └── app.ts           # Root component
│   ├── environments/         # Environment files
│   ├── index.html           # Main HTML file
│   ├── main.ts              # Application entry point
│   └── styles.scss          # Global styles
├── angular.json             # Angular CLI configuration
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── README.md               # Project documentation
```

## 🔨 Available Scripts

### Development
```bash
# Start development server
npm start
ng serve

# Start with specific port
ng serve --port 4201

# Start with open browser
ng serve --open

# Start with host binding
ng serve --host 0.0.0.0
```

### Building
```bash
# Development build
npm run build
ng build

# Production build
ng build --configuration production

# Build with watch mode
ng build --watch
```

### Testing
```bash
# Run unit tests
npm test
ng test

# Run unit tests with coverage
ng test --code-coverage

# Run e2e tests
ng e2e
```

### Code Quality
```bash
# Run linter
ng lint

# Fix linting issues
ng lint --fix

# Format code with Prettier
npx prettier --write .
```

## 🎨 Styling Setup

### SCSS Configuration
The project uses SCSS for styling. Global styles are in `src/styles.scss`:

```scss
// Global variables
$primary-color: #2196F3;
$secondary-color: #FF9800;
$text-color: #333;

// Mixins
@mixin button-style {
  padding: 12px 24px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
}

// Global styles
body {
  margin: 0;
  font-family: 'Roboto', sans-serif;
  color: $text-color;
}
```

### Angular Material
Angular Material is configured in `app.config.ts`:

```typescript
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig = {
  providers: [
    provideAnimations(),
    // other providers...
  ]
};
```

## 🧩 Component Development

### Generate New Component
```bash
# Generate component with external template and styles
ng generate component components/new-component

# Generate component with inline template
ng generate component components/new-component --inline-template

# Generate component in specific folder
ng generate component components/shared/new-shared-component
```

### Component Template
```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-new-component',
  templateUrl: './new-component.html',
  styleUrls: ['./new-component.scss']
})
export class NewComponent {
  constructor() { }

  ngOnInit(): void {
    // Initialization logic
  }
}
```

## 🔧 Service Development

### Generate Service
```bash
ng generate service services/new-service
```

### Service Template
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewService {
  private apiUrl = 'https://api.example.com';

  constructor(private http: HttpClient) { }

  getData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/data`);
  }
}
```

## 🌐 Environment Configuration

### Development Environment
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  enableLogging: true
};
```

### Production Environment
```typescript
// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.yourportfolio.com',
  enableLogging: false
};
```

## 🔄 Git Workflow

### Initial Setup
```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### Feature Development
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature
```

### Code Review Process
1. Create pull request on GitHub
2. Request review from team members
3. Address review comments
4. Merge after approval

## 🧪 Testing Setup

### Unit Testing with Jasmine/Karma
```typescript
describe('ComponentName', () => {
  let component: ComponentName;
  let fixture: ComponentFixture<ComponentName>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComponentName]
    });
    fixture = TestBed.createComponent(ComponentName);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### E2E Testing with Protractor/Cypress
```typescript
describe('App E2E', () => {
  it('should display welcome message', () => {
    cy.visit('/');
    cy.contains('Welcome');
  });
});
```

## 🔍 Debugging

### Browser DevTools
- **Console**: Check for JavaScript errors
- **Network**: Monitor API calls
- **Sources**: Set breakpoints in TypeScript
- **Angular DevTools**: Inspect component tree

### VS Code Debugging
Launch configuration in `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:4200",
      "webRoot": "${workspaceFolder}"
    }
  ]
}
```

## 📊 Performance Optimization

### Bundle Analysis
```bash
ng build --configuration production --stats-json
npx webpack-bundle-analyzer dist/portfolio-app/browser/stats.json
```

### Lighthouse Audit
```bash
npm install -g lighthouse
lighthouse http://localhost:4200 --view
```

### Performance Best Practices
- Use OnPush change detection
- Implement lazy loading
- Optimize images
- Minimize bundle size
- Use trackBy functions

## 🔧 Common Issues & Solutions

### Issue: Port Already in Use
```bash
# Kill process on port 4200
npx kill-port 4200

# Or use different port
ng serve --port 4201
```

### Issue: Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript Errors
```bash
# Check TypeScript version
ng version

# Update Angular CLI
npm update @angular/cli
```

## 📚 Learning Resources

### Angular Documentation
- [Angular Official Docs](https://angular.io/docs)
- [Angular CLI Reference](https://angular.io/cli)
- [RxJS Documentation](https://rxjs.dev/)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

### Best Practices
- [Angular Style Guide](https://angular.io/guide/styleguide)
- [Angular Best Practices](https://angular.io/guide/best-practices)

## 🤝 Contributing Guidelines

### Code Style
- Use meaningful variable names
- Follow Angular naming conventions
- Write unit tests for new features
- Update documentation for changes

### Commit Messages
```
feat: add new portfolio section
fix: resolve routing issue
docs: update component documentation
style: improve responsive design
test: add unit tests for service
```

### Pull Request Process
1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Update documentation
5. Submit pull request
6. Address review feedback

---

Ready to start developing? Run `npm start` and happy coding! 🚀
