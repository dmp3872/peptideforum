# PeptideForum 🧬

A comprehensive social media platform dedicated to peptide research, protocols, and community knowledge sharing. Built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## Features

### 🌟 Core Social Features
- **User Authentication** - Secure registration and login with NextAuth.js
- **Posts & Feed** - Create, share, and discover peptide-related content
- **Protocols** - Share and browse detailed peptide protocols and regimens
- **Comments & Likes** - Engage with the community through interactions
- **Follow System** - Connect with other peptide enthusiasts
- **User Profiles** - Customizable profiles with bio and activity tracking

### 🧪 Peptide-Specific Features
- **Peptide Database** - Comprehensive information on popular peptides
  - Benefits and side effects
  - Dosage ranges and units
  - Half-life information
  - Research links and references
- **Dosage Calculator** - Calculate precise peptide dosages
  - Reconstitution calculations
  - Unit conversions for insulin syringes
  - Safety information and storage tips
- **Protocol Management** - Create and share complete peptide protocols
  - Multiple peptide combinations
  - Dosing schedules and timing
  - Duration and difficulty levels

### 🔍 Discovery Features
- **Advanced Search** - Search across posts, protocols, peptides, and users
- **Tagging System** - Tag posts with relevant peptides
- **Saved Content** - Bookmark posts and protocols for later

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL with Prisma ORM
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or hosted)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd peptideforum
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env` and update with your values:
   ```bash
   cp .env.example .env
   ```

   Update the following variables in `.env`:
   ```env
   # Database - Update with your PostgreSQL connection string
   DATABASE_URL="postgresql://user:password@localhost:5432/peptideforum?schema=public"

   # NextAuth - Update in production
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-generate-a-secure-one"
   ```

   To generate a secure `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

4. **Set up the database**

   Generate Prisma Client:
   ```bash
   npm run db:generate
   ```

   Push the schema to your database:
   ```bash
   npm run db:push
   ```

   Seed the database with initial peptide data:
   ```bash
   npm run db:seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Scripts

- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Seed database with peptide data
- `npm run db:studio` - Open Prisma Studio (database GUI)

## Project Structure

```
peptideforum/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── auth/            # NextAuth endpoints
│   │   ├── posts/           # Post CRUD operations
│   │   ├── protocols/       # Protocol management
│   │   ├── peptides/        # Peptide database
│   │   ├── search/          # Search functionality
│   │   └── users/           # User operations
│   ├── calculator/          # Dosage calculator page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── peptides/           # Peptide database page
│   ├── protocols/          # Protocols page
│   ├── posts/              # Post pages
│   ├── search/             # Search results page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page (feed)
├── components/             # React components
│   ├── layout/            # Layout components (Navbar)
│   ├── posts/             # Post components
│   ├── protocols/         # Protocol components
│   ├── peptides/          # Peptide components
│   └── providers/         # Context providers
├── lib/                   # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   └── prisma.ts         # Prisma client
├── prisma/               # Database
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
└── types/                # TypeScript type definitions
```

## Database Schema

### Core Models
- **User** - User accounts and profiles
- **Post** - Community posts and discussions
- **Protocol** - Peptide protocols and regimens
- **Peptide** - Peptide information database
- **Comment** - Post comments
- **Like** - Post likes
- **Follow** - User follow relationships
- **SavedPost** - Bookmarked posts
- **SavedProtocol** - Bookmarked protocols

### Junction Tables
- **PeptideOnPost** - Links peptides to posts
- **PeptideOnProtocol** - Links peptides to protocols with dosing info

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Posts
- `GET /api/posts` - Get all posts (feed)
- `POST /api/posts` - Create new post
- `GET /api/posts/[postId]` - Get single post
- `PATCH /api/posts/[postId]` - Update post
- `DELETE /api/posts/[postId]` - Delete post
- `POST /api/posts/[postId]/like` - Toggle like
- `POST /api/posts/[postId]/comments` - Add comment

### Protocols
- `GET /api/protocols` - Get all protocols
- `POST /api/protocols` - Create new protocol

### Peptides
- `GET /api/peptides` - Get all peptides
- `POST /api/peptides` - Create new peptide

### Users
- `GET /api/users/[userId]` - Get user profile
- `POST /api/users/[userId]/follow` - Toggle follow

### Search
- `GET /api/search?q=query` - Search all content

## Seeded Peptides

The database comes pre-seeded with information on popular peptides:
- BPC-157
- TB-500
- Ipamorelin
- CJC-1295
- Melanotan II
- Sermorelin
- PT-141 (Bremelanotide)
- GHK-Cu

Each includes:
- Detailed description
- Benefits and side effects
- Dosage ranges
- Half-life information
- Research references

## Features Roadmap

### Current Features ✅
- User authentication and profiles
- Post creation and feed
- Protocol management
- Peptide database
- Search functionality
- Social features (likes, comments, follows)
- Dosage calculator

### Future Enhancements 🚀
- Image upload functionality
- Direct messaging
- Notifications system
- Advanced filtering and sorting
- Reputation/karma system
- Protocol templates
- Mobile app
- Admin dashboard
- Peptide comparison tool
- Progress tracking
- Community guidelines and moderation

## Development

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Server Components where possible
- Client Components for interactivity

### Best Practices
- All API routes include proper error handling
- Database operations use Prisma transactions where needed
- Authentication required for protected routes
- Input validation on all forms
- Responsive design for all screen sizes

## Deployment

### Environment Variables for Production
Ensure these are set in your production environment:
- `DATABASE_URL` - Production PostgreSQL connection string
- `NEXTAUTH_URL` - Your production domain
- `NEXTAUTH_SECRET` - Secure random string (regenerate for production)

### Build Commands
```bash
npm run build
npm start
```

### Recommended Platforms
- **Vercel** - Optimized for Next.js (recommended)
- **Railway** - Easy PostgreSQL setup
- **Render** - Great for full-stack apps
- **Heroku** - Established platform

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Disclaimer

This platform is for educational and informational purposes only. Always consult with qualified healthcare professionals before using any peptides or following any protocols. The information provided should not be considered medical advice.

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Built with ❤️ for the peptide research community
