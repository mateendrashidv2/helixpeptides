# Helix - AI-Powered Peptide Guide

A comprehensive single-page application for peptide therapy education, featuring an AI chat assistant, peptide dictionary, stack analyzer, and cost estimator.

## Features

- 🤖 **AI Chat Interface** - Ask questions about peptides, dosing, safety, and protocols using GPT-4
- 📚 **Peptide Dictionary** - Browse and search comprehensive peptide information
- 🔬 **Stack Analyzer** - Analyze peptide combinations for safety and synergies
- 💰 **Cost Estimator** - Compare prices across multiple vendors
- 📱 **Mobile Responsive** - Fully optimized for all device sizes
- 🎨 **Modern UI** - Dark theme with animated particle background

## Tech Stack

- **Frontend**: HTML5, Tailwind CSS (CDN), Vanilla JavaScript
- **Backend**: Netlify Serverless Functions
- **AI**: OpenAI GPT-4 API
- **Deployment**: Netlify

## Prerequisites

- Node.js 18+ (for local development)
- Netlify account (free tier works)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Local Development Setup

### 1. Clone or Download the Repository

```bash
git clone <your-repo-url>
cd helix
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:

```
OPENAI_API_KEY=your_actual_api_key_here
```

**⚠️ Important**: Never commit your `.env` file to version control. It's already in `.gitignore`.

### 4. Run Local Development Server

```bash
npm run dev
```

This will start Netlify Dev, which:
- Serves your static files
- Runs serverless functions locally
- Loads environment variables from `.env`

The app will be available at `http://localhost:8888`

### 5. Test the Application

- Open `http://localhost:8888` in your browser
- Try the chat interface to verify OpenAI integration
- Test all features: Dictionary, Stack Analyzer, Cost Estimator

## Deploying to Netlify

### Option 1: Deploy via Netlify CLI

1. **Install Netlify CLI** (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Initialize your site** (if first time):
   ```bash
   netlify init
   ```
   - Choose "Create & configure a new site"
   - Follow the prompts

4. **Set Environment Variables**:
   ```bash
   netlify env:set OPENAI_API_KEY your_actual_api_key_here
   ```

5. **Deploy**:
   ```bash
   npm run deploy
   ```
   Or manually:
   ```bash
   netlify deploy --prod
   ```

### Option 2: Deploy via Netlify Dashboard

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Connect to Netlify**:
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your repository

3. **Configure Build Settings**:
   - Build command: (leave empty - no build step needed)
   - Publish directory: `.` (root directory)

4. **Set Environment Variables**:
   - Go to Site settings → Environment variables
   - Add `OPENAI_API_KEY` with your actual API key value
   - Click "Save"

5. **Deploy**:
   - Netlify will automatically deploy on every push to your main branch
   - Or click "Deploy site" to deploy immediately

## Environment Variables

### Required

- `OPENAI_API_KEY` - Your OpenAI API key for GPT-4 access

### Optional

- `OPENAI_MODEL` - Override default model (default: `gpt-4`)

## Project Structure

```
helix/
├── index.html                 # Main application file
├── package.json               # Node.js dependencies
├── netlify.toml              # Netlify configuration
├── .env.example              # Environment variable template
├── .gitignore                # Git ignore rules
├── README.md                 # This file
└── netlify/
    └── functions/
        └── chat.js           # Serverless function for OpenAI API
```

## Security Best Practices

✅ **DO:**
- Keep your OpenAI API key in environment variables only
- Use Netlify's environment variable system for production
- Never commit `.env` files to version control
- Use the serverless function to proxy API calls (never expose keys in client code)

❌ **DON'T:**
- Hardcode API keys in JavaScript files
- Commit `.env` files to Git
- Expose API keys in client-side code
- Share your API keys publicly

## Troubleshooting

### AI Chat Not Working

1. **Check Environment Variables**:
   - Local: Ensure `.env` file exists with `OPENAI_API_KEY`
   - Production: Verify in Netlify dashboard → Site settings → Environment variables

2. **Check Function Logs**:
   - Local: Check terminal output when running `netlify dev`
   - Production: Go to Netlify dashboard → Functions → View logs

3. **Verify API Key**:
   - Test your API key at [OpenAI Platform](https://platform.openai.com)
   - Ensure you have credits/billing set up

### Functions Not Loading Locally

- Ensure you're running `netlify dev` (not just opening the HTML file)
- Check that Node.js 18+ is installed: `node --version`
- Verify `netlify-cli` is installed: `npm list -g netlify-cli`

### CORS Errors

- The function includes CORS headers for development
- If issues persist, check Netlify function logs

## API Usage

The chat function accepts POST requests to `/.netlify/functions/chat` with:

```json
{
  "messages": [
    { "role": "system", "content": "..." },
    { "role": "user", "content": "..." }
  ],
  "model": "gpt-4",
  "temperature": 0.7,
  "max_tokens": 500
}
```

## Cost Considerations

- OpenAI GPT-4 API usage is billed per token
- Monitor usage in [OpenAI Dashboard](https://platform.openai.com/usage)
- Consider setting usage limits in OpenAI dashboard
- The app uses `max_tokens: 500` by default to control costs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally with `npm run dev`
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues or questions:
- Check the [troubleshooting](#troubleshooting) section
- Review Netlify function logs
- Check OpenAI API status

## Author

Mateen Rashid

---

**⚠️ Disclaimer**: This application provides educational information only. Always consult with healthcare professionals before starting any peptide therapy protocol.



