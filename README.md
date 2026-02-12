# Myntmore Campaign Strategizer

Strategic LinkedIn Lead Messaging Engine powered by Gemini 1.5 Flash.

This tool helps you generate high-impact LinkedIn messaging sequences tailored to your client details, ICP (Ideal Customer Profile), and specific campaign goals.

## Features

- **Strategic Campaign Generation**: Uses Gemini to craft personalized connection notes and follow-up sequences.
- **Tone Customization**: Multiple tone options (Strategic, Soft Conversational, Insight-led, etc.).
- **Smart Constraints**: Automatically filters out banned words (like "help") and ensures substantive message length.
- **Team Refinements**: Easily iterate on generated content with targeted team notes.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [NPM](https://www.npmjs.com/) (or Yarn/PNPM)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd myntmore-campaign-strategizer
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env.local` file in the root directory (based on `.env.local` template) and add your Gemini API key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run Locally**:
    ```bash
    npm run dev
    ```

## Deployment

### Deploy to Netlify / Vercel

1.  Push your code to a Git repository (GitHub/GitLab/Bitbucket).
2.  Connect your repository to your hosting provider.
3.  Set the `GEMINI_API_KEY` environment variable in the provider's dashboard.
4.  Build Command: `npm run build`
5.  Publish Directory: `dist`

## License

MIT
