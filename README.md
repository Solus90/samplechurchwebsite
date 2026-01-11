# Church Website

A modern church website built with Next.js, Tailwind CSS, Sanity.io CMS, and Neon database, deployed on Vercel.

## Features

- ✨ Modern, responsive design with Tailwind CSS
- 🎨 Beautiful UI with dark mode support
- 📱 Fully responsive layout
- 🗄️ Neon PostgreSQL database integration with Drizzle ORM
- 📝 Sanity.io CMS for content management
- 🎛️ Sanity Studio embedded at `/studio`
- 🚀 Optimized for Vercel deployment
- ⚡ Fast page loads with Next.js 16

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **CMS:** Sanity.io
- **Database:** Neon PostgreSQL
- **ORM:** Drizzle ORM
- **Deployment:** Vercel
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Sanity.io account (sign up at [sanity.io](https://sanity.io))
- A Neon database account (sign up at [neon.tech](https://neon.tech))
- A Vercel account (for deployment)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd church-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up Sanity.io:
   - Sign up at [sanity.io](https://sanity.io) and create a new project
   - Get your Project ID from the project dashboard
   - (Optional) Create an API token at Settings > API > Tokens

4. Set up environment variables:
Create a `.env` file in the root directory:
```env
# Neon Database
DATABASE_URL=postgresql://username:password@host/database?sslmode=require

# Next.js
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your-api-token  # Optional
```

Get your `DATABASE_URL` from your Neon project dashboard and your Sanity Project ID from [sanity.io/manage](https://sanity.io/manage).

5. Initialize Sanity schemas (if needed):
```bash
# This is already set up, but you can customize schemas in sanity/schemas/
# The current schemas include: events and announcements
```

6. Set up the database:
```bash
# Generate migrations
npm run db:generate

# Apply migrations (if using drizzle migrations)
# npm run db:migrate
```

7. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

Access the Sanity Studio at [http://localhost:3000/studio](http://localhost:3000/studio) to manage content.

## Sanity CMS Setup

### Accessing Sanity Studio
The Sanity Studio is embedded in your Next.js app at `/studio`. You can:
- Add and edit events
- Create announcements
- Upload images
- Manage all your content

### Creating Content Types
Edit the schema files in `sanity/schemas/` to customize your content types. The current schemas include:
- **Events**: Title, description, date/time, location, image
- **Announcements**: Title, content (rich text), image, publication date

### Sanity Scripts
- `npm run sanity:dev` - Start Sanity Studio locally (if using standalone)
- `npm run sanity:deploy` - Deploy Sanity Studio to a separate URL
- `npm run sanity:graphql` - Deploy GraphQL API

## Database Management

### Generate Migrations
```bash
npm run db:generate
```

### Open Drizzle Studio
```bash
npm run db:studio
```

This will open a GUI at `http://localhost:4983` where you can view and edit your database.

## Deployment on Vercel

1. Push your code to GitHub

2. Import your project on [Vercel](https://vercel.com)

3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL`: Your Neon database connection string
   - `NEXT_PUBLIC_SITE_URL`: Your production URL (optional)
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`: Your Sanity project ID
   - `NEXT_PUBLIC_SANITY_DATASET`: Your Sanity dataset (usually "production")
   - `SANITY_API_TOKEN`: Your Sanity API token (optional, for authenticated requests)

4. Deploy! Vercel will automatically build and deploy your Next.js application.

### Connecting Neon Database to Vercel

1. Go to your Neon project dashboard
2. Navigate to Settings > Connection Details
3. Copy your connection string
4. Add it as `DATABASE_URL` in Vercel's environment variables
5. Ensure you use the connection pooler URL if you expect high traffic

## Project Structure

```
church-website/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── about/        # About page
│   │   ├── events/       # Events page
│   │   ├── contact/      # Contact page
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   │   ├── Header.tsx    # Site header/navigation
│   │   └── Footer.tsx    # Site footer
│   ├── components/       # React components
│   │   ├── Header.tsx    # Site header/navigation
│   │   └── Footer.tsx    # Site footer
│   └── lib/              # Utility functions
│       ├── db/           # Database configuration
│       │   ├── schema.ts # Drizzle schema definitions
│       │   └── db.ts     # Database connection
│       └── sanity/       # Sanity CMS configuration
│           ├── client.ts # Sanity client setup
│           └── queries.ts # GROQ queries
├── sanity/               # Sanity configuration
│   └── schemas/          # Sanity content schemas
│       ├── event.ts      # Event schema
│       ├── announcement.ts # Announcement schema
│       └── index.ts      # Schema exports
├── drizzle.config.ts     # Drizzle configuration
├── sanity.config.ts      # Sanity configuration
├── next.config.ts        # Next.js configuration
└── package.json          # Dependencies
```

## Customization

### Update Church Information
- Edit the content in `src/app/page.tsx` for the homepage
- Update contact information in `src/app/contact/page.tsx`
- Modify navigation links in `src/components/Header.tsx`

### Database Schema
Edit `src/lib/db/schema.ts` to add or modify database tables according to your needs.

### Sanity Content Types
Edit schemas in `sanity/schemas/` to customize your content types. Use the Sanity Studio at `/studio` to manage content.

### Styling
The project uses Tailwind CSS. Customize colors and styles in `src/app/globals.css` or by modifying Tailwind classes in components.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:studio` - Open Drizzle Studio
- `npm run sanity:dev` - Start Sanity Studio (standalone)
- `npm run sanity:deploy` - Deploy Sanity Studio
- `npm run sanity:graphql` - Deploy GraphQL API

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
