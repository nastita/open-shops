# Open Shops

An open-source e-commerce platform built with Next.js, Tailwind CSS, DaisyUI, and Supabase. Deploy your own fully-featured online store in minutes.

## Features

- **Complete Storefront** - Beautiful, responsive product catalog with cart and checkout
- **Admin Dashboard** - Manage products, orders, and store settings
- **Real-time Stock Management** - Automatic inventory tracking
- **Dynamic Theming** - 32+ DaisyUI themes with instant switching
- **Self-hosted** - Each merchant owns their data
- **No Multi-tenancy Complexity** - Simple single-tenant architecture
- **Image Upload** - Supabase Storage integration for product images
- **Order Management** - Track orders from pending to completed

## Quick Start

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works great!)
- A [Vercel](https://vercel.com) account (optional, for deployment)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd open-shops
npm install
```

### 2. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key from Project Settings > API

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set Up the Database

1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
4. Run the query
5. (Optional) Run `supabase/migrations/002_storage_setup.sql` for image upload support

### 5. Enable Storage (Optional)

For product image uploads:
1. Go to Storage in your Supabase dashboard
2. Create a new bucket called `products`
3. Make it public
4. Run the storage setup SQL migration

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for your storefront and [http://localhost:3000/admin](http://localhost:3000/admin) for the admin dashboard.

## Project Structure

```
open-shops/
├── src/
│   ├── app/
│   │   ├── (store)/          # Customer-facing storefront
│   │   │   ├── page.tsx      # Homepage
│   │   │   ├── products/     # Product listing and details
│   │   │   ├── cart/         # Shopping cart
│   │   │   ├── checkout/     # Checkout flow
│   │   │   └── order/        # Order confirmation
│   │   └── admin/            # Admin dashboard
│   │       ├── page.tsx      # Dashboard overview
│   │       ├── products/     # Product management
│   │       ├── orders/       # Order management
│   │       └── settings/     # Store settings
│   ├── components/
│   │   ├── admin/            # Admin components
│   │   ├── store/            # Storefront components
│   │   └── ThemeProvider.tsx # Dynamic theming
│   ├── lib/
│   │   └── supabase/         # Supabase client setup
│   ├── store/
│   │   └── cart.ts           # Zustand cart state
│   └── types/
│       └── database.ts       # TypeScript types
└── supabase/
    └── migrations/           # SQL migrations
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository to Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Admin Dashboard

Access your admin panel at `/admin` to:

- **View Dashboard Stats** - See total products, orders, revenue
- **Manage Products** - Add, edit, delete products with images
- **Track Orders** - Update order status (pending, processing, shipped, completed)
- **Configure Store** - Set store name, contact info, theme, shipping rates

## Customization

### Themes

Open Shops uses DaisyUI themes. Change your store's theme in Admin > Settings. Available themes include:
- Light, Dark, Cupcake, Bumblebee, Emerald
- Corporate, Synthwave, Retro, Cyberpunk
- Valentine, Garden, Forest, and more!

### Adding Payment Methods

The current version supports Cash on Delivery. To add payment gateways:

1. Create a Supabase Edge Function
2. Integrate with your payment provider (Stripe, Mercado Pago, etc.)
3. Update the checkout flow

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4 + DaisyUI 5
- **Database**: Supabase (PostgreSQL)
- **State Management**: Zustand
- **Storage**: Supabase Storage
- **TypeScript**: Full type safety
- **Deployment**: Vercel (recommended)

## Database Schema

### Products
- `id` - UUID
- `title` - Product name
- `description` - Product description
- `price` - Price in cents
- `stock` - Available quantity
- `image_url` - Product image URL
- `created_at` - Timestamp

### Orders
- `id` - UUID
- `status` - Order status (pending, processing, shipped, completed, cancelled)
- `email` - Customer email
- `customer_name` - Customer name
- `shipping_address` - Shipping address
- `total` - Total in cents
- `created_at` - Timestamp

### Order Items
- `id` - UUID
- `order_id` - Reference to order
- `product_id` - Reference to product
- `quantity` - Quantity ordered
- `price` - Price at time of purchase

### Store Settings
- Store name, description, logo
- Contact information
- Theme selection
- Shipping flat rate
- Currency

## Security

- Row Level Security (RLS) enabled on all tables
- Prices stored in cents to avoid floating-point issues
- Input validation on forms
- Prepared statements via Supabase client

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for your own e-commerce projects!

## Roadmap

- [ ] Multiple payment gateway integrations (Mercado Pago, Stripe)
- [ ] Email notifications (order confirmation, shipping updates)
- [ ] SEO optimization tools
- [ ] Product categories and filters
- [ ] Inventory alerts
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Product variants (size, color)
- [ ] Discount codes and promotions
- [ ] Customer accounts

---

Built with Next.js, Supabase, and DaisyUI.
