# MyPerplexity CLI — Web Search AI Agent

An interactive, single-agent research assistant built with Google Genkit, Gemini 2.5 Flash-Lite, and Tavily. It combines LLM-driven tool calling, live web retrieval, and multi-turn conversations to generate answers informed by external sources.

Developed as part of [BIG School's Master's in AI Development](https://thebigschool.com/master-desarrollo-con-ia/).

## Features

- **Agentic tool calling:** Gemini can invoke a custom Genkit web search tool when external information is needed.
- **Web retrieval:** Tavily retrieves web content using advanced search depth.
- **Source-grounded generation:** Retrieved titles, URLs, and content are passed back to the model as context. The system prompt requests numbered citations, source URLs, and acknowledgment of insufficient evidence.
- **Conversational context:** Genkit chat maintains conversation history within the active session.
- **Observability:** Genkit Developer UI supports inspection of model interactions, tool calls, and execution traces.
- **Interactive CLI:** Asynchronous input handling, progress indicators, API key validation, and error reporting.

## Screenshots

![CLI Screenshot](./docs/shots/01-ask-a-question.png)

#### Answer received in the CLI with references

![Genkit UI Screenshot](./docs/shots/02-answers.png)

#### Sources to back-up the answer

![Genkit UI Screenshot](./docs/shots/03-sources.png)


## Agent Architecture

```mermaid
flowchart TD
    U[User] --> CLI["CLI · index.js"]
    CLI --> A["Genkit chat agent · agent.js"]
    A --> L["Gemini 2.5 Flash-Lite"]
    L --> D{Web search needed?}
    D -->|Yes| T["searchWeb tool · Zod schema"]
    T --> S["Tavily API wrapper · search.js"]
    S --> W[Tavily Search API]
    W --> S
    S --> T
    T -->|Formatted sources| L
    D -->|No| R[Generated response]
    R --> CLI
    A <--> H[Session chat history]
```

The model determines when to call the search tool. Genkit handles the tool-call execution and returns the formatted retrieval results to the model for response synthesis.

The tool accepts a schema-defined `query` string and returns a formatted string containing numbered search results.

## Quickstart

### Prerequisites

- Node.js LTS and npm.
- [Google AI Studio API key](https://aistudio.google.com/app/apikey)
- [Tavily API key](https://tavily.com/)

### Installation

1. **Clone the repository and enter the project directory**

   ```bash
   git clone https://github.com/candytale55/09-master-ia-cli-genkit.git
   cd 09-master-ia-cli-genkit
   ```

2. **Install the project dependencies**

   ```bash
   npm install
   ```

3. **Create the environment file**

   macOS, Linux, or Git Bash:

   ```bash
   cp .env.example .env
   ```

   Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

4. **Add your API keys to `.env`**

   ```
   TAVILY_API_KEY=your_tavily_key_here
   GOOGLE_API_KEY=your_google_api_key_here
   ```

   Never commit `.env`; it is already excluded by `.gitignore`.

## Usage

### Run the CLI

```bash
npm start
```

This starts the interactive CLI. Ask questions at the prompt:

```
💬 Ask a question (or type "exit" to quit): What is the capital of France?

🧁 Thinking...
✅ Answer Received!

Answer:
The capital of France is Paris. Paris is the largest city in France and serves as the 
political, cultural, and economic center of the country...

Sources:
[1] https://example.com/france-capital
[2] https://example.com/paris-info
```

### Development Mode (Genkit UI)

The development command uses the Genkit CLI. Install it globally once:

```bash
npm install --global genkit-cli@1.44.0
```

Then start the application and Genkit Developer UI:

```bash
npm run dev
```

This runs the interactive CLI and starts the Genkit Developer UI, usually at
`http://localhost:4000`.

The Genkit UI allows you to:
- Test flows and prompts interactively
- View execution traces and AI model interactions
- Debug tool calls and API responses
- Monitor performance metrics

Example prompts to try in the same session:

- What are the latest developments in AI agent frameworks?
- Which of those frameworks supports tool calling?
- Can you compare their main features and cite your sources?

Type `exit` or `quit`, or press `Ctrl+C` to end the session.

## Tech Stack

| Technology | Role |
| --- | --- |
| JavaScript (ES modules), Node.js | Application runtime and CLI |
| Genkit 1.44.0 (`genkit/beta`) | Agent orchestration and chat sessions |
| Gemini 2.5 Flash-Lite | LLM and tool calling |
| `@genkit-ai/google-genai` 1.44.0 | Google AI integration |
| `@tavily/core` 0.7.1 | Live web retrieval |
| Zod (Genkit export) | Tool input and output schemas |
| dotenv, Chalk, Ora, readline | Configuration and terminal interaction |

Package versions reflect the supplied dependency lockfile.

## Project Structure

```text
.
├── index.js           # CLI entry point and client initialization
├── src/
│   ├── agent.js       # Agent, system prompt, and tool definition
│   └── search.js      # Tavily search wrapper
├── .env.example       # Environment variable template
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Current Scope

This is a local, single-agent prototype using web retrieval rather than a persistent vector database. Conversation history is session-scoped. Citations are generated by the model and are not independently validated. Automated tests and formal evaluation metrics are not yet implemented.

## References

- [Genkit documentation](https://genkit.dev/docs/get-started/)
- [Genkit tool calling](https://genkit.dev/docs/tool-calling/)
- [Genkit chat](https://genkit.dev/docs/chat/)
- [Google Gemini API](https://ai.google.dev/)
- [Tavily JavaScript SDK](https://www.npmjs.com/package/@tavily/core)
