# TripWiseAI

An AI-powered trip planner built with Next.js, Google Gemini, and OpenStreetMap.

## Features

- 🤖 AI-powered trip itinerary generation using Google Gemini 2.0
- 🗺️ Interactive map with Leaflet and OpenStreetMap
- 🔍 Destination search with Nominatim autocomplete
- 📱 Responsive design with Tailwind CSS
- ⚡ Built with Next.js 16 and React 19

## Getting Started

### Prerequisites

- Node.js 20+ installed
- A Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file in the root directory:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
   ```
   
   **⚠️ Important:** Never commit your `.env.local` file to GitHub. It's already included in `.gitignore`.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **AI:** Google Gemini 2.0 Flash via Vercel AI SDK
- **Maps:** Leaflet + OpenStreetMap (free, no API key required)
- **Geocoding:** Nominatim (free, no API key required)
- **Styling:** Tailwind CSS v4
- **UI Components:** Radix UI, Lucide Icons, Framer Motion

## Environment Variables

This project uses the following environment variables:

- `GOOGLE_GENERATIVE_AI_API_KEY` - Your Google Gemini API key (required)

**Security Note:** The `.env.local` file is automatically ignored by Git. Never hardcode API keys in your source code.

## Deployment on Vercel

1. Push your code to GitHub (without `.env.local`)
2. Import your repository in Vercel
3. Add `GOOGLE_GENERATIVE_AI_API_KEY` to your Vercel project's environment variables
4. Deploy!

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
