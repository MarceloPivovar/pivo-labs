# Pivo.Labs

Personal AI/Automation Playground for experimenting with Claude, agents, and new ideas.

## Stack

- **Language:** TypeScript
- **Framework:** Next.js 15+ (App Router)
- **API:** Anthropic SDK
- **Styling:** Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- `ANTHROPIC_API_KEY` environment variable

### Setup

```bash
# Install dependencies
npm install

# Create .env.local with your API key
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start experimenting.

## Project Structure

```
app/          → Next.js App Router pages & API routes
lib/          → Claude SDK utilities & helpers
components/   → React components
.claude/      → Claude Code configuration
```

## License

Personal project.
