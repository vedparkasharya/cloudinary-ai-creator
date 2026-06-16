# Cloudinary AI Creator Assistant

A powerful, human-designed AI assistant that combines all three Cloudinary Skills Pack capabilities into one beautiful, intuitive interface. Built for the **Cloudinary June Mini-Hackathon 2025**.

## What It Does

This application integrates three powerful tools powered by the Cloudinary Skills Pack:

### 1. Docs Q&A (`cloudinary-docs`)
Ask anything about Cloudinary in natural language — uploads, transformations, optimization, React SDK setup — and get accurate, documentation-backed answers instantly.

**Features:**
- Natural language Q&A
- Voice input (Speech Recognition API)
- Text-to-Speech responses
- One-click copy answers
- Quick suggestion prompts

### 2. Transformation URL Generator (`cloudinary-transformations`)
Upload an image, describe what you want in plain English (e.g., "Make this cinematic with warm golden tones"), and get a production-ready Cloudinary transformation URL.

**Features:**
- Drag & drop image upload
- Natural language transformation prompts
- Live preview (before/after)
- URL history
- One-click copy

### 3. React Code Generator (`cloudinary-react`)
Describe the React component you need (e.g., "Create an image gallery with lazy loading"), and get production-ready code using the correct Cloudinary React SDK patterns.

**Features:**
- Natural language to React code
- Correct SDK imports and usage
- Copy to clipboard
- Regenerate variations
- SDK info panel

---

## Tech Stack

- **React 19** + TypeScript + Vite
- **Tailwind CSS** + shadcn/ui components
- **Lucide React** icons
- **Web Speech API** (voice input & text-to-speech)
- **Cloudinary Skills Pack** (all 3 skills)

---

## Environment Variables

No environment variables are required to run the basic application. However, to connect with **real Cloudinary APIs** and unlock full functionality, add these to your `.env` file:

### For Cloudinary Uploads (Transformation Generator)

```env
# Your Cloudinary cloud name (required for uploads)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name

# Upload preset for unsigned uploads (required for the upload feature)
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### For Cloudinary API (Docs Q&A + Transformations)

```env
# Cloudinary API credentials (for advanced features)
VITE_CLOUDINARY_API_KEY=your_api_key
VITE_CLOUDINARY_API_SECRET=your_api_secret
```

### For AI Responses (Optional - uses mock responses by default)

```env
# If you want to use a real LLM for responses instead of mock data
VITE_OPENAI_API_KEY=your_openai_api_key

# Or any other AI provider
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key
```

### For Analytics (Optional)

```env
# Google Analytics
VITE_GA_TRACKING_ID=your_ga_id
```

---

## How to Get Cloudinary Credentials

1. **Sign up** at [cloudinary.com](https://cloudinary.com) (free tier available)
2. Go to your **Dashboard** to find:
   - Cloud Name
   - API Key
   - API Secret
3. For uploads, create an **Upload Preset** in Settings > Upload

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cloudinary-ai-creator.git
cd cloudinary-ai-creator

# Install dependencies
npm install

# Create environment file (optional - see above)
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

---

## Project Structure

```
cloudinary-ai-creator/
  src/
    App.tsx          # Main app with Landing Page + Dashboard
    index.css        # Warm, human-designed theme styles
    main.tsx         # Entry point
  public/
    hero-human.jpg   # Hero section image
    human-2.jpg      # Testimonial image
    team.jpg         # Team section image
  dist/              # Production build
  README.md
  package.json
```

---

## Skills Pack Used

This project uses all three skills from the Cloudinary Skills Pack:

- [cloudinary-docs](https://github.com/CloudinaryLtd/cloudinary-skills-pack) - Documentation Q&A
- [cloudinary-transformations](https://github.com/CloudinaryLtd/cloudinary-skills-pack) - Natural language to transformation URLs
- [cloudinary-react](https://github.com/CloudinaryLtd/cloudinary-skills-pack) - React SDK code generation

---

## Hackathon Submission

- **Event:** Cloudinary Creators Community June Mini-Hack
- **Date:** June 2025
- **Skills Used:** All 3 (cloudinary-docs, cloudinary-transformations, cloudinary-react)
- **Live Demo:** [Your Vercel URL]
- **GitHub Repo:** [Your GitHub URL]

---

## License

MIT

---

Built with care for the Cloudinary community.
