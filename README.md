# Handmade Gifts E-Commerce Website

A beautiful, bilingual (English & Arabic) e-commerce website for showcasing and selling handmade gifts. Built with React, Express, PostgreSQL, and Tailwind CSS.

## Features

- **Bilingual Support**: Full English & Arabic language support with RTL layout for Arabic
- **Product Showcase**: Browse handmade products across 4 categories:
  - Resin Art (ريزين)
  - Crochet (كروشيه)
  - Amigurumi Toys (ألعاب أميجرومي)
  - Customized Gifts (خصيصًا لك)
- **Image Gallery**: High-quality product images with zoom functionality
- **About Us Section**: Share your business story and background
- **Events Gallery**: Showcase upcoming and past bazaar/market events
- **Modern Design**: Clean, elegant, minimal aesthetic with purple accent colors
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Express.js, Node.js, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with custom color palette
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: Wouter (lightweight routing)
- **State Management**: TanStack React Query (data fetching)

## Project Structure

```
├── client/                      # Frontend React application
│   ├── src/
│   │   ├── pages/              # Page components (Home, Shop, ProductDetail)
│   │   ├── components/         # Reusable components (ProductCard, Navbar, Footer)
│   │   ├── hooks/              # Custom hooks (useLanguage, useProducts, useBazars)
│   │   ├── lib/                # Utilities and configurations
│   │   ├── App.tsx             # Main app component
│   │   └── index.css           # Global styles
│   └── index.html              # HTML entry point
├── server/                      # Backend Express application
│   ├── index.ts                # Server entry point
│   ├── routes.ts               # API routes
│   ├── storage.ts              # Database storage layer
│   └── db.ts                   # Database connection
├── shared/                      # Shared types and schemas
│   ├── schema.ts               # Drizzle ORM tables & Zod schemas
│   └── routes.ts               # API contract definitions
├── package.json                # Dependencies and scripts
├── vite.config.ts              # Vite configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── drizzle.config.ts           # Drizzle ORM configuration
```

## Getting Started

### Prerequisites

- Node.js 20+ 
- PostgreSQL database (provided on Replit)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Database**
   ```bash
   npm run db:push
   ```
   This creates all necessary tables and seeds initial product data.

3. **Environment Variables**
   The `DATABASE_URL` is automatically set by Replit. No additional setup needed.

### Running the Project

**Development Mode**
```bash
npm run dev
```
- Frontend: http://localhost:5000
- Backend API: http://localhost:5000/api
- Hot reloading enabled for both frontend and backend

**Production Build**
```bash
npm run build
```

**Production Mode**
```bash
npm start
```

## Available Scripts

- `npm run dev` - Start development server with hot reloading
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Sync database schema

## API Endpoints

### Products
- `GET /api/products` - Get all products (optional query: `?category=resin|crochet|amigurumi|custom`)
- `GET /api/products/:id` - Get product details

### Bazars/Events
- `GET /api/bazars` - Get all upcoming and past bazars

### Orders
- `POST /api/orders` - Create an order

## Customization

### Colors & Branding

Edit `client/src/index.css` to customize the color palette:
- **Primary**: Purple (currently `270 30% 45%`)
- **Secondary**: Warm Off-white (currently `35 30% 96%`)
- **Background**: White (currently `0 0% 100%`)

### Adding Products

Products are seeded automatically on first run. To add more, use the database directly or create an admin interface.

### Language Support

All text is bilingual via the `useLanguage` hook. Add translations in `client/src/hooks/use-language.tsx`.

## Features Roadmap

- [ ] Admin dashboard for product management
- [ ] User authentication & accounts
- [ ] Shopping cart and checkout
- [ ] Payment integration
- [ ] Product reviews
- [ ] Newsletter signup
- [ ] Social media integration
- [ ] SEO optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contact & Support

For questions or support, please reach out through the website's contact section.

---

**Built with ❤️ for handmade artisans**
