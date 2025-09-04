# Anvil Vue UI

A modern web application built with Vue 3, Nuxt 3, and Pinia for state management.

## 🚀 Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **Nuxt 3** - The Intuitive Vue Framework
- **Pinia** - State management for Vue
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework

## 📁 Project Structure

```
Anvil_Vue_UI/
├── assets/                   # Build-processed assets
│   ├── css/                 # Stylesheets
│   ├── images/              # Images
│   ├── icons/               # Icons
│   └── fonts/               # Fonts
├── components/               # Vue components
│   ├── ui/                  # Reusable UI components
│   ├── layout/              # Layout components
│   └── forms/               # Form components
├── composables/              # Composable functions
├── layouts/                  # Layout templates
├── middleware/              # Route middleware
├── pages/                   # File-based routing pages
├── plugins/                 # Nuxt plugins
├── public/                  # Static assets (served as-is)
├── server/                  # Server-side code
│   └── api/                # API routes
├── stores/                  # Pinia stores
├── types/                   # TypeScript definitions
├── utils/                   # Utility functions
└── tests/                   # Test files
    ├── unit/               # Unit tests
    └── e2e/                # End-to-end tests
```

## 🛠️ Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Anvil_Vue_UI
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:3000`

## 📝 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Generate static site
npm run generate

# Preview production build
npm run preview

# Prepare Nuxt (auto-run after install)
npm run postinstall
```

## 🏗️ Key Features

### State Management
- **Pinia stores** located in `/stores` directory
- Example stores: `auth.ts`, `counter.ts`
- Composition API based stores

### Styling
- **Tailwind CSS** for utility-first styling
- Custom CSS in `/assets/css/main.css`
- Configured component classes in Tailwind config

### Composables
- Reusable composition functions in `/composables`
- Example: `useApi.ts` for API calls

### Type Safety
- Full TypeScript support
- Type definitions in `/types` directory
- Strongly typed stores and components

### File-based Routing
- Pages automatically generate routes
- Layouts for consistent page structure
- Middleware for route protection

## 🧪 Testing

```bash
# Run unit tests (setup required)
npm run test:unit

# Run e2e tests (setup required)
npm run test:e2e
```

## 🚀 Production Deployment

### Static Site Generation (SSG)
```bash
npm run generate
```

### Server-Side Rendering (SSR)
```bash
npm run build
npm run preview
```

## 📚 Documentation

- [Nuxt 3 Documentation](https://nuxt.com/docs)
- [Vue 3 Documentation](https://vuejs.org/guide/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.