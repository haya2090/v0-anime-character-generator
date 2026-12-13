
# 🎨 Anime Character Generator

An AI-powered web application that allows users to create, customize, generate, and manage unique anime characters with AI-generated artwork.

Built with Next.js, TypeScript, Supabase, and Replicate AI, the platform combines interactive character customization with AI image generation and persistent character management.

## ✨ Features

### Character Customization
- Create personalized anime characters.
- Customize hair color, hairstyle, eye color, and clothing.
- Define personality traits and background stories.
- Configure character names and appearance details.

### AI-Powered Image Generation
- Generate anime-style artwork using Replicate AI.
- Powered by Stable Diffusion.
- Automatically construct image prompts from character details.
- Save generated artwork with character information.

### Character Gallery
- Browse previously created characters.
- View character details and generated artwork.
- Manage and delete saved characters.
- Keep character collections organized.

### Batch Generation
- Generate up to 10 random anime characters in one operation.
- Automatically combine different appearance and personality attributes.

### Character Sheet Export
- Export character information as JSON.
- Generate formatted text character sheets.
- Preserve character customization details.

### Authentication & Data Management
- Secure user authentication with Supabase Auth.
- PostgreSQL database for persistent storage.
- Row Level Security (RLS) policies.
- User-specific character and image management.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js 16, React 19 |
| Language | TypeScript |
| UI | shadcn/ui |
| Styling | Tailwind CSS v4 |
| Database | Supabase, PostgreSQL |
| Authentication | Supabase Auth |
| AI Image Generation | Replicate API, Stable Diffusion |
| Deployment | Vercel |

## 🏗️ Project Architecture

```text
User
  |
  v
Next.js Application
  |
  +---- Authentication
  |       |
  |       v
  |    Supabase Auth
  |
  +---- Character Customization
  |       |
  |       v
  |    Character Data
  |
  +---- Image Generation API
  |       |
  |       v
  |    Replicate AI
  |       |
  |       v
  |    Generated Artwork
  |
  +---- Database Operations
          |
          v
       Supabase PostgreSQL
          |
          v
       Character Gallery
```

## 📁 Project Structure

```text
app/
├── page.tsx
├── auth/
│   ├── login/
│   └── sign-up/
├── dashboard/
│   ├── page.tsx
│   └── profile/
├── api/
│   ├── generate-image/
│   ├── batch-generate/
│   ├── export/
│   ├── characters/
│   ├── user/
│   └── auth/sign-up/

components/
├── CharacterCreator.tsx
├── CharacterGallery.tsx
├── CharacterDetails.tsx
├── CharacterSheetExport.tsx
└── BatchGenerator.tsx

lib/
├── supabase/
│   ├── client.ts
│   ├── server.ts
│   └── proxy.ts
├── db.ts
└── utils.ts

scripts/
└── 001_init_schema.sql
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- pnpm
- Git
- Supabase account
- Replicate API account and API token

### 1. Clone the Repository

```bash
git clone https://github.com/haya2090/anime-generator.git
cd anime-generator
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
REPLICATE_API_TOKEN=your-replicate-token
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/dashboard
```

Use the environment variable names expected by your actual application code.

**Security:** Never expose `SUPABASE_SERVICE_ROLE_KEY` or `REPLICATE_API_TOKEN` in client-side code or commit them to GitHub.

### 4. Set Up Supabase

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute `scripts/001_init_schema.sql`.
4. Configure authentication and redirect URLs.
5. Verify that Row Level Security is enabled on the relevant tables.

The database includes:

| Table | Purpose |
|---|---|
| profiles | User profile information |
| characters | Character customization and saved character data |
| generated_images | Generated artwork linked to characters |

### 5. Run the Application

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/characters` | Fetch user characters |
| DELETE | `/api/characters?id={id}` | Delete a character |
| POST | `/api/generate-image` | Generate character artwork |
| POST | `/api/batch-generate` | Generate multiple characters |
| GET | `/api/user` | Retrieve user profile |
| PUT | `/api/user` | Update user profile |
| POST | `/api/export` | Export character information |

## 🎭 Character Customization Options

| Attribute | Available Options |
|---|---|
| Hair Color | 10 options |
| Hair Style | 8 options |
| Eye Color | 8 options |
| Clothing Style | 8 options |
| Personality | Multiple selectable traits |
| Background Story | Custom text |

## 🔐 Security & Data Privacy

- Supabase Auth handles user authentication.
- PostgreSQL stores character and image metadata.
- Row Level Security restricts access to authorized user data.
- Sensitive API keys are intended for server-side use.
- Server-side API routes handle protected operations.

## 🌱 Future Enhancements

- Community character gallery.
- Character sharing between users.
- Likes and comments.
- Advanced image generation controls.
- Character relationship mapping.
- Custom themes and personalization.
- Mobile application support.

## ⚠️ Notes

AI-generated artwork depends on the selected Replicate model, prompt quality, and API availability. Generated images may vary between requests.

## 🌐 Live Demo

[Anime Character Generator](https://anime-generator.vercel.app)

## 📄 License

Refer to the repository's LICENSE file for licensing information.

---

**Developed by Shainaz Khan**

[GitHub](https://github.com/haya2090) · [LinkedIn](https://www.linkedin.com/in/shainaz-khan-29a820323/)
