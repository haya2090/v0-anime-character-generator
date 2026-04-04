# Anime Character Generator

An AI-powered web application for creating, customizing, and managing anime characters with beautiful AI-generated artwork.

## Features

- **Character Customization**: Create unique anime characters with customizable appearance (hair color/style, eye color, clothing) and personality traits
- **AI Image Generation**: Generate stunning anime character artwork powered by Replicate AI using Stable Diffusion
- **Character Gallery**: Browse, manage, and organize your created characters
- **Batch Generation**: Create multiple random characters in one go
- **Character Sheet Export**: Export character data as JSON or formatted text documents
- **User Accounts**: Secure authentication with Supabase
- **Data Persistence**: All characters and images saved to PostgreSQL database with Row Level Security

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **UI Components**: shadcn/ui with Tailwind CSS v4
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Authentication**: Supabase Auth
- **AI Image Generation**: Replicate API (Stable Diffusion)
- **Styling**: Tailwind CSS with custom design tokens

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Supabase account (for database and auth)
- Replicate API token (for AI image generation)

### Installation

1. Clone the repository and install dependencies:
```bash
pnpm install
```

2. Set up environment variables in your Vercel project settings:

**Required Variables:**
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (for server-side operations)
- `REPLICATE_API_TOKEN` - Your Replicate API token for image generation

### Running Locally

```bash
pnpm dev
```

Visit `http://localhost:3000` to view the application.

## Project Structure

```
app/
├── page.tsx                 # Landing page
├── auth/
│   ├── login/page.tsx      # Login page
│   └── sign-up/page.tsx    # Sign up page
├── dashboard/
│   ├── page.tsx            # Main dashboard
│   └── profile/page.tsx    # User profile settings
├── api/
│   ├── generate-image/     # AI image generation endpoint
│   ├── batch-generate/     # Batch character generation
│   ├── export/             # Character data export
│   ├── characters/         # Character management
│   ├── user/               # User profile management
│   └── auth/sign-up/       # Sign up API
components/
├── CharacterCreator.tsx    # Character creation form
├── CharacterGallery.tsx    # Character gallery display
├── CharacterDetails.tsx    # Character detail modal
├── CharacterSheetExport.tsx # Export functionality
└── BatchGenerator.tsx      # Batch generation interface
lib/
├── supabase/
│   ├── client.ts          # Client-side Supabase setup
│   ├── server.ts          # Server-side Supabase setup
│   └── proxy.ts           # Session proxy handling
├── db.ts                   # Database utilities
└── utils.ts                # Shared utilities
scripts/
└── 001_init_schema.sql    # Database schema migration
```

## Database Schema

### Tables

- **profiles**: User profile information (linked to auth.users)
- **characters**: Saved anime character definitions with customization details
- **generated_images**: AI-generated images linked to characters

All tables have Row Level Security (RLS) enabled to ensure users can only access their own data.

## API Endpoints

### Character Management
- `GET /api/characters` - Fetch user's characters
- `DELETE /api/characters?id={id}` - Delete a character

### Image Generation
- `POST /api/generate-image` - Generate a character image from customization data
- `POST /api/batch-generate` - Batch generate random characters

### User Management
- `GET /api/user` - Get current user profile
- `PUT /api/user` - Update user profile

### Export
- `POST /api/export` - Export characters as JSON or text

## Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
REPLICATE_API_TOKEN=your-replicate-token
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard
```

### Database Setup

The database schema is defined in `scripts/001_init_schema.sql`. To initialize:

1. Connect to your Supabase project
2. Run the SQL migration script in the SQL editor

The migration creates:
- User profiles table with auto-trigger for new users
- Characters table with customization fields
- Generated images table
- Row Level Security policies

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel project settings
4. Deploy!

```bash
vercel
```

## Features in Detail

### Character Customization

Users can customize:
- Character name
- Hair color (10 options)
- Hair style (8 options)
- Eye color (8 options)
- Clothing style (8 options)
- Personality traits (multiple select)
- Background story (free text)

### AI Generation

Uses Replicate's Stable Diffusion model to generate anime-style character artwork based on customization parameters. The prompt is automatically constructed from user inputs.

### Gallery Management

- View all created characters
- See character details including appearance and personality
- Delete unwanted characters
- Export character information

### Batch Generation

Generate up to 10 random anime characters at once. Each character has random combinations of appearance and personality traits.

## Error Handling

The application includes comprehensive error handling:
- Missing API keys prompt users to add them
- Failed image generation shows user-friendly error messages
- Database errors are caught and logged
- Authentication errors redirect to login

## Future Enhancements

- [ ] Share character designs with other users
- [ ] Community gallery of popular characters
- [ ] Advanced image generation options
- [ ] Character relationship mapping
- [ ] Mobile app
- [ ] Social features (likes, comments)
- [ ] Custom theme customization

## Support

For issues or questions, please check:
- The application at https://anime-generator.vercel.app
- Supabase documentation at https://supabase.com/docs
- Replicate documentation at https://replicate.com/docs

## License

MIT
