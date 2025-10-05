# Breezing Site Boilerplate

This project provides a boilerplate template for developing websites on the Breezing platform.

Purpose:
- Enable developers to quickly understand the project structure and start building templates.
- Ensure consistency in architecture, code quality, and final deliverables.

## Table of Contents

- [Key Concepts](#key-concepts)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Coding Guidelines](#coding-guidelines)
  - [1. Naming Conventions](#1-naming-conventions)
  - [2. Widget Architecture](#2-widget-architecture)
  - [3. Styling System](#3-styling-system)
    - [3.1 Site Styles (`assets/style.css`)](#31-site-styles-assetsstylecss)
    - [3.2 Widget Scoped CSS](#32-widget-scoped-css)
    - [3.3 Responsive Breakpoints](#33-responsive-breakpoints)
    - [3.4 Helper Classes](#34-helper-classes)
  - [4. Components](#4-components)
    - [4.1 SVG Components](#41-svg-components)
    - [4.2 Form Components](#42-form-components)
  - [5. Development Workflow](#5-development-workflow)
    - [5.1 Widget Creation](#51-widget-creation)
    - [5.2 Best Practices](#52-best-practices)
- [License](#license)

## Key Concepts

Breezing Platform is designed around a modular and scalable architecture, with the following core concepts

- **Widget-based System**  
  Each website in Breezing is organized into pages, and each page is composed of multiple widgets. We develop each widget as an independent, self-contained component. This modular approach ensures that widgets are highly reusable across different pages and projects.

- **Leverage Vue & Nuxt**  
  The architecture takes full advantage of Vue 3 and Nuxt, providing developers with a native-like development experience when building widgets.

- **Styling System**  
  Built on Bootstrap 5 foundation with a custom theme variable system, built-in helper classes, and widget-level SCSS customization. This layered approach ensures design consistency while maintaining flexibility for component-specific styling.

## Project Structure 

```
breezing-site-boilerplate/
├── assets/                 
│   ├── style.css          # Global website CSS
│   └── svg/               # SVG component directory (Vue)
├── config/
│   ├── site-config.yml    # Main website configuration
│   └── site-data.yml      # Website data (optional)
├── public/                # Static files
│   ├── fonts/             # Local font directory
│   └── uploads/           # Image upload directory
└── widgets/               # Widget library
    ├── pages/             # Page-specific widgets
    │   ├── about/         # About page widgets
    │   └── home/          # Home page widgets
    └── shared/            # Shared widgets
```

## Quick Start

### Prerequisites

- Node.js (>= 20.x)
- npm 

### Installation

1. **Clone or copy project**
   ```bash
   # Copy entire project
   cp -r breezing-site-boilerplate/ your-new-project/
   cd your-new-project/
   ```

2. **Copy environment file**
   ```bash
   cp .env.example .env
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   ```
   http://localhost:3005
   ```


## Coding Guidelines

### 1. Naming Conventions

Each website template has a unique identifier key on the platform (e.g., "boilerplate", "site-1", "site-2"). 

All template elements must be prefixed with this key to ensure uniqueness and avoid naming conflicts across different templates.

**Example: Template with key "boilerplate"**

| Element | Convention | Example |
|---------|------------|---------|
| **Widget key** | PascalCase | `BoilerplateHeader`, `BoilerplateFooter` |
| **File name** | PascalCase | `BoilerplateHeader.ts`, `BoilerplateHeader.vue` |
| **Props** | camelCase | `buttonText` |
| **CSS classes** | kebab-case | `my-widget-class` |
| **Global classes** | `.s-` prefix | `.s-product-card`, `.s-section`, `.s-section__title` |
| **Widget classes** | `.w` prefix | `.w`, `.w__header`, `.w-card`, `.w-card__title` |

### 2. Widget Architecture

Each widget must include **2 required files**:

**File `.ts` - Widget Definition & Props Design**

The `.ts` file defines **widget metadata**, **props**, and **default values**.  
The platform uses this file to render the widget panel and allow user input.

```typescript
// BoilerplateWidget.ts

const translations = { 
  en: {
    __widgetName: "Boilerplate Widget",
    __widgetDesc: "...",
  },
  vi: {
    __widgetName: "Widget Mẫu",
    __widgetDesc: "...",
  }
}

export const BoilerplateWidget: WidgetType = {
  key: "BoilerplateWidget",            // Unique identifier, should start with site identifier
  name: "__widgetName",                // Key defined in translations
  category: WidgetCategory.Hero,       // Widget category
  
  // Props design (use camelCase, clear naming)
  props: [
    {
      key: "title",                    
      name: "__widgetTitle",           // Translation key
      desc: "__widgetDesc",            // Translation key
      inputType: WidgetPropInput.Text,
      category: WidgetPropCategory.Content,
      required: true                   // Mark as required if needed
    }
    ...
  ],
  
  // Default values (must follow props design)
  defaultProps: JSON.stringify({
    title: "Welcome to Our Site",
    ...
  }),
  
  translations 
};
```

**File `.vue` - Widget Component**

The .vue file is a native Vue component.
Props must be defined according to the props design in the .ts file.

```vue
<script setup lang="ts">
interface Props {
  title?: string;
  subtitle?: string;
  ...
}
const props = defineProps<Props>()
</script>

<template>
  <!-- Widget section -->
  <section class="w s-section">
    <div class="container">
      <h1 class="s-section__title">{{ props.title }}</h1>
    </div>
    ...
    <div class="s-section__content">
      <div class="w-card" v-for="item in items">
        ...
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
// Widget class structure follows BEM with `.w` prefix
.w {
  // Widget root
  
  &__header {
    // Widget header section
  }
  
  &__content {
    // Widget content section
  }
}

// Sub-block of the widget (should be split into smaller components if needed)
.w-card {
  // Reusable card component
  
  &__title {
    // Card element
  }
  
  &.is-feature {
    // Card modifier
  }
}
</style>
```

See more example widgets in the [widgets/](./widgets) directory for reference.

### 3. Styling System

The styling in Breezing follows a **layered architecture** to balance consistency, reusability, and flexibility.  
By default, every site inherits **Bootstrap 5** and the **Breezing platform CSS**.  
On top of that, each project can define its own overrides and customizations.

#### Styling Layers

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Base Layer** | Bootstrap 5 | Provides the foundational grid, utilities, and responsive system |
| **Platform Layer** | Breezing CSS | Common helpers, shared utilities, and platform-wide conventions |
| **Site Layer** | `assets/style.css` | Project-specific configuration file where you can:<br/>• Import fonts<br/>• Override theme variables<br/>• Override Bootstrap styles<br/>• Define cross-site components starting with `.s-` |
| **Widget Layer** | Scoped SCSS in each `.vue` file | Widget-specific styling where you can:<br/>• Use Bootstrap utilities and site-level helpers<br/>• Include widget-specific SCSS (scoped)<br/>• Consume global theme variables for consistency |  

#### 3.1 Site Styles (`assets/style.css`)

Each site has its own `assets/style.css` file.  
Typical structure:

```css
/* 1. Fonts */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700');

/* 2. Theme Variables */
:root {
  --bs-primary: #0066B3;
  --text-color-title: #27272A;
  --text-color-desc: #71717A;
  ...
}

/* 3. Bootstrap Overrides */
.btn-primary {
  ...
}

.form-control {
  ...
}

/* 4. Shared Components (cross-site) */
.s-section { 
  ... 
}
```

#### 3.2 Widget Scoped CSS

Inside a widget .vue file you can define scoped styles:
  - Use Bootstrap utilities directly (d-flex, text-center, etc.)
  - Reuse helpers from platform, style.css (.s-section, .text-500, etc.)
  - Write widget-specific SCSS with variables (--bs-primary, --bs-border-color, --text-color-title, --text-color-desc, etc.)

```scss
// Section component - use in all widgets
.w {
  &__header {
    color: var(--text-color-title);
  }
  
  &__content {
    background: var(--bs-secondary);
  }
}
```

#### 3.3 Responsive Breakpoints

```scss
// Mobile-first approach
.w {
  padding: 16px;
  
  @media (min-width: 768px) {  // Tablet
    padding: 24px;
  }
  
  @media (min-width: 992px) {  // Desktop
    padding: 32px;
  }
}
```

#### 3.4 Helper Classes

The Breezing platform provides a comprehensive set of utility classes, which are available for use during development.

**Additional Text Utilities:**
```css
/* Font Weight */
.text-400 { font-weight: 400; }
.text-500 { font-weight: 500; }
.text-600 { font-weight: 600; }
.text-700 { font-weight: 700; }
...

/* Text Colors */
.text-color-title { color: var(--text-color-title); }
.text-color-desc { color: var(--text-color-desc); }
...
```

**Additional Icon Utilities:**
```css
/* Icon Sizes */
.icon16 { width: 16px; height: 16px; }
.icon20 { width: 20px; height: 20px; }
.icon24 { width: 24px; height: 24px; }
.icon32 { width: 32px; height: 32px; }
...

/* Icon Styles */
.icon-stroke { stroke: currentColor; fill: none; }
.icon-fill { fill: currentColor; stroke: none; }
...
```

**Available Platform Classes:**
The platform includes all standard Bootstrap 5 utility classes:
- **Spacing**: `.m-*`, `.p-*`, `.mx-*`, `.my-*`, etc.
- **Display**: `.d-*`, `.d-flex`, `.d-block`, etc.
- **Flexbox**: `.flex-*`, `.justify-*`, `.align-*`, etc.
- **Background**: `.bg-*`, `.bg-primary`, `.bg-secondary`, etc.
- **Borders**: `.border-*`, `.rounded-*`, etc.
- **Text**: `.text-*`, `.text-center`, `.text-start`, etc.

> **Note:** Use Bootstrap 5 documentation for complete utility class reference. The additional classes above are custom extensions for common BZ-Main patterns.

### 4. Components

#### 4.1 SVG Components

SVG icons should be extracted into separate Vue components and placed in the `assets/svg/` directory. Each icon is an independent, reusable component.

**Directory structure:**
```
assets/
└── svg/
    ├── IconMail.vue
    └── ...
```

**Creating SVG component:**
```vue
<!-- assets/svg/IconMail.vue -->
<template>
  <svg>
      ...
  </svg>
</template>
```

**Usage:**
```vue
<!-- Import & Usage -->
<script setup lang="ts">
import IconMail from '../../../assets/svg/IconMail.vue'
</script>

<template>
  <IconMail class="icon20 icon-stroke" />
</template>
```

#### 4.2 Form Components

The Breezing platform provides built-in form components such as `form-input`, `form-textarea`, etc. These components can be customized by overriding Bootstrap CSS.

**Available form components:**
- `form-input` - Input field component
- `form-textarea` - Textarea component  
- `form-select` - Select dropdown component
- `form-checkbox` - Checkbox component
- `form-radio` - Radio button component
...

See example widget code for more details

### 5. Development Workflow

#### 5.1 Widget Creation

1. **Create widget files**
   ```bash
   # Create .ts file
   touch widgets/pages/home/MyNewWidget.ts
   
   # Create .vue file  
   touch widgets/pages/home/MyNewWidget.vue
   ```

2. **Define widget type** (MyNewWidget.ts)
   ```typescript
   export const MyNewWidget: WidgetType = {
     key: "MyNewWidget",
     name: "__myNewWidget",
     category: WidgetCategory.General,
     // ... rest of configuration
   };
   ```

3. **Create component** (MyNewWidget.vue)
   ```vue
   <script setup lang="ts">
   // Component logic
   </script>
   
   <template>
     <div class="w">
       <!-- Widget content -->
     </div>
   </template>
   ```

4. **Add to site config**
   ```yaml
   # site-config.yml
   widgets:
     - {scopedID: w-my-widget, type: MyNewWidget}
   
   pages:
     - scopedID: 'p-home'
       widgets:
         - {scopedID: w-my-widget, type: MyNewWidget}
   ```

#### 5.2 Best Practices

- Follow naming conventions consistently
- Always provide default props with reasonable values
- Use responsive design (mobile-first approach)
- Implement proper TypeScript interfaces
- Include meaningful translations for both VI and EN
- Test widgets across different screen sizes
- Use semantic HTML elements for accessibility
- Keep widget-specific styles scoped
- Leverage shared components (s- prefix) when possible
- Comment complex logic and styling decisions

## License

Copyright (c) 2025 Khoa Nguyen 
