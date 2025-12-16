# claude-evals

Bare-bones LLM evals for Claude. No framework, just TypeScript.

## Setup

```bash
pnpm install
cp .env.example .env  # add your ANTHROPIC_API_KEY
```

## Run

```bash
pnpm eval:<name>
```

Available evals: `factual`, `reasoning`, `quality`, `safety`
