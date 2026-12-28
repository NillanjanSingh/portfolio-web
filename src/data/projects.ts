export interface Project {
  id: string
  title: string
  kind: string
  text: string
  tech: string[]
  credit?: string
  source: string
  live?: string
}

const gh = 'https://github.com/NillanjanSingh'

/** Every id has matching artwork in components/Art.tsx. */
export const featured: Project[] = [
  {
    id: 'vecs',
    title: 'vecs',
    kind: 'Vector store in C++, built from scratch',
    text: 'Semantic search over files larger than memory. Text is embedded with llama.cpp, indexed in a hand-written HNSW graph with a lock per node, and paged in through mmap.',
    tech: ['C++23', 'llama.cpp', 'HNSW', 'mmap'],
    source: `${gh}/vecs`,
  },
  {
    id: 'dealer',
    title: 'Quant Dealer Bot',
    kind: 'Market making for Inter IIT Tech Meet 15.0',
    text: "Our team's solution to the IMC Trading problem. It quotes prices to customers against rival bots and hedges what it wins, over nine rounds that grew from 2 products to 300.",
    tech: ['Python', 'Market making', 'Optimisation'],
    credit: 'Team project',
    source: `${gh}/quant-dealer-bot`,
  },
  {
    id: 'verse',
    title: 'VERSE',
    kind: 'RISC-V processor simulator in Rust',
    text: 'A cycle-accurate RV32IM machine with a five-stage pipeline, its own macro-assembler, two levels of cache and virtual memory. It assembles to real machine code and runs that.',
    tech: ['Rust', 'RISC-V', 'Nix'],
    credit: 'With Piyush Katkar',
    source: `${gh}/verse`,
  },
  {
    id: 'leads',
    title: 'Lead Triage',
    kind: 'Messy messages in, sorted leads out',
    text: 'An LLM extracts the details, live DNS and HTTP checks verify the company, and plain code makes the routing decision. Anything doubtful goes to a human. 324 backend tests.',
    tech: ['FastAPI', 'PostgreSQL', 'React', 'Gemini'],
    source: `${gh}/lead-intake-triage-pipeline`,
    live: 'https://lead-intake-triage-pipeline.netlify.app/',
  },
  {
    id: 'overnight',
    title: 'Overnight Returns',
    kind: 'Forecasts close-to-open moves for 208 NSE stocks',
    text: 'Uses only what was known by 15:30 each day. 107% net return out of sample after 15 bps per round trip, May 2025 to June 2026. This is a backtest, not live performance.',
    tech: ['Python', 'Pandas', 'SciPy', 'Scikit-learn'],
    source: `${gh}/overnight-return-predictor`,
  },
  {
    id: 'iv',
    title: 'Implied Volatility',
    kind: 'A neural network for Nifty 50 options',
    text: "Learns the shape of the volatility smile relative to each day's median, so calm and turbulent markets share one model.",
    tech: ['Python', 'PyTorch', 'NumPy'],
    source: `${gh}/implied-volatility-predictor`,
  },
]

export const others: Project[] = [
  {
    id: 'city',
    title: "Mayor's Terminal",
    kind: 'A physical board game run by a microcontroller',
    text: 'An ESP32 reads the spinner and RFID cards and keeps score for four rival cities. A Flutter app on each phone follows along live over WebSockets.',
    tech: ['Flutter', 'ESP32', 'WebSockets'],
    credit: 'Team project, I worked on the app',
    source: `${gh}/ecology-project`,
  },
  {
    id: 'legalease',
    title: 'LegalEase',
    kind: 'Constitutional law in plain language',
    text: 'Ask a question about your rights and get an answer grounded in the legal text, with a fallback when an LLM provider is down.',
    tech: ['Flutter', 'Firebase', 'RAG'],
    credit: 'Team project',
    source: 'https://github.com/SoftwareEnggProjectsIITT/AppDevProject',
  },
  {
    id: 'unisphere',
    title: 'Unisphere',
    kind: 'Real-time platform for campus communities',
    text: 'Servers, channels, file sharing, and voice and video calls.',
    tech: ['Next.js', 'Socket.io', 'LiveKit', 'Prisma'],
    credit: 'Team project',
    source: 'https://github.com/SoftwareEnggProjectsIITT/unisphere',
  },
  {
    id: 'attorneys',
    title: 'AttorneysInRAGs',
    kind: 'Checks terms of service against Indian law',
    text: 'Scores documents against 111 rules using keyword filters, embedding search and a local Mistral model.',
    tech: ['Python', 'ChromaDB', 'Ollama', 'TypeScript'],
    credit: 'Team project, I added the browser extension',
    source: 'https://github.com/Quantum-Codes/AttorneysInRAGs',
  },
  {
    id: 'adaptive',
    title: 'Adaptive Software Framework',
    kind: 'Helps apps switch off what nobody uses',
    text: 'A 23-document guide, written for coding agents, for adding lightweight feature flags to an existing app.',
    tech: ['JavaScript', 'Express', 'Agents'],
    credit: 'Team project, I added the existing-codebase demo',
    source: 'https://github.com/Quantum-Codes/adaptive-software-framework',
  },
]
