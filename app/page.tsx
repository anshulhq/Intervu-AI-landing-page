import Image from "next/image";
import {
  Mic,
  Code2,
  BarChart3,
  ArrowRight,
  Zap,
  Play,
  Terminal,
  CheckCircle2,
  Brain,
  Eye,
  MessageSquare,
  Target,
  Gauge,
  Server,
  Database,
  Bot,
  Sparkles,
  Shield,
  Volume2,
} from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030303]">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="bg-dots absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[700px] w-[900px] bg-[radial-gradient(ellipse,rgba(16,185,129,0.07)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] bg-[radial-gradient(ellipse,rgba(6,182,212,0.04)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] bg-[radial-gradient(ellipse,rgba(139,92,246,0.03)_0%,transparent_70%)]" />
      </div>

      <Navbar />
      <HeroSection />
      <SetupSection />
      <CoreFeaturesSection />
      <AIIntelligenceSection />
      <ShowcaseSection />
      <ArchitectureSection />
      <HowItWorksSection />
      <StatsSection />
      <CTASection />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
          <Mic className="w-4 h-4 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white font-display">
          Intervu AI
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm text-zinc-500">
        <a
          href="#features"
          className="hover:text-white transition-colors duration-200"
        >
          Features
        </a>
        <a
          href="#setup"
          className="hover:text-white transition-colors duration-200"
        >
          Setup
        </a>
        <a
          href="#showcase"
          className="hover:text-white transition-colors duration-200"
        >
          Showcase
        </a>
        <a
          href="#architecture"
          className="hover:text-white transition-colors duration-200"
        >
          Architecture
        </a>
      </div>
      <a
        href="https://github.com/anshulhq/Intervu-AI"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 border border-zinc-700 text-zinc-300 px-5 py-2 rounded-full text-sm font-semibold hover:border-zinc-500 hover:text-white transition-colors duration-200"
      >
        <GithubIcon className="w-4 h-4" />
        <span className="hidden sm:inline">GitHub</span>
      </a>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative z-10 pt-12 sm:pt-20 pb-16 px-6 max-w-6xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 mb-10 animate-fade-up">
        <Zap className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Built by an engineer, for engineers
        </span>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold leading-[1.05] tracking-tight text-white mb-8 animate-fade-up-d1 font-display">
        Blazing Fast
        <br />
        <span className="text-gradient">Real-Time AI Voice</span>
        <br />
        <span className="text-gradient">Mock Interviews</span>
      </h1>

      <p className="text-base sm:text-lg md:text-xl text-zinc-400 mb-14 max-w-2xl mx-auto leading-relaxed animate-fade-up-d2">
        A real-time AI interviewer that conducts live coding interviews with
        voice interaction, intelligent feedback, and performance-based
        assessment.
      </p>

      <div className="relative max-w-5xl mx-auto mb-14 animate-fade-up-d3">
        <div className="relative rounded-2xl border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-sm overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-zinc-800/60">
            <div className="w-3 h-3 rounded-full bg-zinc-700" />
            <div className="w-3 h-3 rounded-full bg-zinc-700" />
            <div className="w-3 h-3 rounded-full bg-zinc-700" />
            <span className="ml-3 text-xs text-zinc-600 font-medium">
              Intervu AI &mdash; Live Interview Session
            </span>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">
                Live
              </span>
            </div>
          </div>
          <Image
            src="/screenshots/hero.png"
            alt="Intervu AI Live Interview Session showing code editor and AI conversation"
            width={2908}
            height={1806}
            className="w-full h-auto"
            priority
          />
        </div>
        <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.08)_0%,transparent_70%)] -z-10 rounded-3xl" />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up-d4">
        <a
          href="https://github.com/user-attachments/assets/01a396c0-d9c2-4ec7-af7f-8c7209b9392c"
          target="_blank"
          rel="noopener noreferrer"
          className="group px-8 py-4 bg-emerald-500 text-black rounded-full font-bold text-base transition-all duration-200 hover:bg-emerald-400 active:scale-95 shadow-lg shadow-emerald-500/25 flex items-center gap-2"
        >
          <Play className="w-4 h-4" />
          Watch Demo Video
        </a>
        <a
          href="https://github.com/anshulhq/Intervu-AI"
          target="_blank"
          rel="noopener noreferrer"
          className="group px-8 py-4 border border-zinc-700 text-zinc-300 rounded-full font-bold text-base transition-all duration-200 hover:border-zinc-500 hover:text-white hover:bg-zinc-900/50 active:scale-95 flex items-center gap-2"
        >
          <GithubIcon className="w-4 h-4" />
          GitHub
        </a>
      </div>
    </section>
  );
}

function SetupSection() {
  return (
    <section
      id="setup"
      className="relative z-10 py-24 sm:py-32 px-6 border-t border-zinc-800/40"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4">
            Quick Start
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            Up and running in
            <br />
            <span className="text-gradient">under five minutes.</span>
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Everything you need to get Intervu AI running locally. One command
            starts all services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Prerequisites
            </h3>
            <div className="space-y-2">
              {[
                "Node.js 18+",
                "Python 3.8+",
                "MongoDB running locally or connection string",
                "API Keys: LiveKit, Groq, Deepgram",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-zinc-400 py-1.5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              1. Clone & Install
            </h3>
            <CodeBlock title="Terminal">
              {`git clone https://github.com/anshulhq/Intervu-AI.git
cd intervu-ai

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install

# Install Python agent dependencies
cd ../server/agent && pip install -r requirements.txt`}
            </CodeBlock>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold text-emerald-400">
                2
              </span>
              Configure Environment
            </h3>
            <CodeBlock title="server/.env">
              {`MONGODB_URI=mongodb://localhost:27017/intervu-ai
GROQ_API_KEY=your_groq_api_key
LIVEKIT_API_KEY=your_livekit_api_key
LIVEKIT_API_SECRET=your_livekit_api_secret
LIVEKIT_URL=wss://your-project.livekit.cloud`}
            </CodeBlock>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold text-emerald-400">
                3
              </span>
              Start Everything
            </h3>
            <CodeBlock title="Terminal">
              {`# From root directory - starts ALL services
python start.py

# Starts:
#   ✅ Backend Server (Port 4000)
#   ✅ Frontend (Port 3000)
#   ✅ Voice Agent (LiveKit)`}
            </CodeBlock>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-emerald-500/20 bg-emerald-500/5">
            <span className="text-sm text-zinc-400">
              Navigate to{" "}
              <code className="text-emerald-400 font-mono text-xs bg-emerald-500/10 px-2 py-0.5 rounded">
                http://localhost:3000
              </code>{" "}
              to start your interview
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CoreFeaturesSection() {
  return (
    <section
      id="features"
      className="relative z-10 py-24 sm:py-32 px-6 border-t border-zinc-800/40"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4">
            Core Features
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            Three pillars. Zero compromises.
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Everything you need to walk into your next technical interview with
            unshakeable confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FeatureCard
            icon={<Mic className="w-5 h-5 text-emerald-400" />}
            title="Adaptive Voice AI"
            desc="An interviewer that listens, probes deeper, and pivots — just like a real technical conversation. No scripts, no templates. Powered by WebRTC and LiveKit."
            tag="Voice"
          />
          <FeatureCard
            icon={<Code2 className="w-5 h-5 text-teal-400" />}
            title="Live Code Environment"
            desc="Write, run, and debug in a professional Monaco editor while the AI evaluates your approach in real time. Full syntax highlighting and real-time code snapshots."
            tag="Code"
          />
          <FeatureCard
            icon={<BarChart3 className="w-5 h-5 text-cyan-400" />}
            title="Precision Feedback"
            desc="Detailed forensic breakdowns with actionable insights. Know exactly what to improve and how — every single time. Includes visual score radar charts."
            tag="Analytics"
          />
        </div>
      </div>
    </section>
  );
}

function AIIntelligenceSection() {
  return (
    <section className="relative z-10 py-24 sm:py-32 px-6 border-t border-zinc-800/40">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4">
            AI-Powered Intelligence
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            Not just an interviewer.
            <br />
            <span className="text-gradient">An intelligent one.</span>
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            The V3 Zero-Error Refactor brings real-time code awareness,
            hallucination-free feedback, and Socratic guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="card-dark flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <Eye className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2 font-display">
                Real-Time Code Awareness
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Chat Context Injection means the agent &ldquo;sees&rdquo; every
                code change through explicit system updates. No hallucinations —
                it knows exactly what you&apos;ve written.
              </p>
            </div>
          </div>

          <div className="card-dark flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2 font-display">
                Dynamic Problem Agnosticism
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                The agent automatically adapts to any coding problem — or asks
                the candidate for a description if missing. No hardcoded
                question banks.
              </p>
            </div>
          </div>

          <div className="card-dark flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
              <Brain className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2 font-display">
                Selective Feedback
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Only speaks when detecting bugs, approach changes, or when the
                candidate is stuck. No noise — just targeted, timely guidance.
              </p>
            </div>
          </div>

          <div className="card-dark flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2 font-display">
                Guided Discovery
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed">
                Guides candidates through hints rather than giving answers.
                Asks probing questions that build deeper understanding.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-center text-sm font-bold uppercase tracking-widest text-zinc-600 mb-8">
            Forensic Evaluation & Reports
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <MiniFeature
              icon={<Gauge className="w-4 h-4 text-emerald-400" />}
              title="Big-O Analysis"
              desc="Strict complexity analysis of time and space"
            />
            <MiniFeature
              icon={<Code2 className="w-4 h-4 text-teal-400" />}
              title="Bug Detection"
              desc="Line-by-line identification of every bug with fixes"
            />
            <MiniFeature
              icon={<Volume2 className="w-4 h-4 text-cyan-400" />}
              title="Communication"
              desc="Evaluates clarity and professional tone from transcript"
            />
            <MiniFeature
              icon={<Shield className="w-4 h-4 text-purple-400" />}
              title="Hallucination Check"
              desc="Cross-references claims against actual code"
            />
            <MiniFeature
              icon={<Sparkles className="w-4 h-4 text-amber-400" />}
              title="Score Radar"
              desc="Visual multi-dimensional performance mapping"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section
      id="showcase"
      className="relative z-10 py-24 sm:py-32 px-6 border-t border-zinc-800/40"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-purple-400 mb-4">
            See It In Action
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            From interview to
            <br />
            <span className="text-gradient">forensic report.</span>
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Every session generates a comprehensive, multi-dimensional
            performance analysis.
          </p>
        </div>

        <div className="space-y-20">
          <ShowcaseRow
            screenshot={{
              src: "/screenshots/analyzing_performance_screen.png",
              alt: "Intervu AI analyzing performance with real-time progress indicators",
              width: 1337,
              height: 1141,
            }}
            title="Real-Time Performance Analysis"
            description="The moment you submit, Intervu AI begins a deep forensic evaluation. Code quality, communication clarity, and problem-solving approach are all analyzed simultaneously."
            features={[
              "Live progress tracking with status indicators",
              "Multi-dimensional code quality assessment",
              "Communication clarity evaluation",
              "Problem-solving approach analysis",
            ]}
            reverse={false}
          />

          <ShowcaseRow
            screenshot={{
              src: "/screenshots/final_report_top_section.png",
              alt: "Final interview report showing pass verdict, score breakdown, and radar chart",
              width: 2848,
              height: 1548,
            }}
            title="Comprehensive Score Reports"
            description="Get a clear pass/fail verdict backed by hard data. The dimensional mapping radar chart visualizes performance across six axes: Logic, Algorithm, Code, Tests, Speed, and Voice."
            features={[
              "Clear pass/fail verdict with overall score",
              "Hexagonal radar chart for dimensional mapping",
              "Logic validation badge",
              "Category-wise breakdown (Logic, Strategy, Code, Testing, Speed, Voice)",
            ]}
            reverse={true}
          />

          <ShowcaseRow
            screenshot={{
              src: "/screenshots/final_report_review_section.png",
              alt: "Detailed feedback review with strengths, improvements, and communication analysis",
              width: 2908,
              height: 1806,
            }}
            title="Actionable Feedback, Not Grades"
            description="Every report includes color-coded sections for strengths, areas for improvement, communication analysis, and a summary — so you know exactly what to work on next."
            features={[
              "Color-coded strengths and improvement areas",
              "Problem-solving approach breakdown",
              "Communication skills evaluation",
              "Specific, actionable improvement suggestions",
            ]}
            reverse={false}
          />

          <ShowcaseRow
            screenshot={{
              src: "/screenshots/final_report_transcript_section.png",
              alt: "Full interview transcript with timestamped conversation between candidate and AI",
              width: 2908,
              height: 1806,
            }}
            title="Full Conversation Transcript"
            description="Review every word spoken during the interview. The full transcript is preserved so you can revisit your reasoning, refine your explanations, and track your improvement over time."
            features={[
              "Complete timestamped conversation log",
              "Candidate and AI messages clearly separated",
              "Searchable transcript archive",
              "Track improvement across sessions",
            ]}
            reverse={true}
          />
        </div>
      </div>
    </section>
  );
}

function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="relative z-10 py-24 sm:py-32 px-6 border-t border-zinc-800/40"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal-400 mb-4">
            Under the Hood
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            Modern stack.
            <br />
            <span className="text-gradient">Blazing performance.</span>
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Built with industry-leading technologies for real-time voice, AI
            inference, and a professional frontend experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <TechCard
            icon={<Code2 className="w-5 h-5 text-white" />}
            name="Next.js 14"
            role="Frontend"
            desc="React, TailwindCSS, App Router"
            gradient="from-zinc-800 to-zinc-900"
          />
          <TechCard
            icon={<Server className="w-5 h-5 text-white" />}
            name="Express.js"
            role="Backend"
            desc="TypeScript, REST API, MongoDB"
            gradient="from-emerald-900/40 to-zinc-900"
          />
          <TechCard
            icon={<Bot className="w-5 h-5 text-white" />}
            name="LiveKit Agent"
            role="Voice Agent"
            desc="Python, WebRTC, Real-time"
            gradient="from-teal-900/40 to-zinc-900"
          />
          <TechCard
            icon={<Brain className="w-5 h-5 text-white" />}
            name="Groq LLM"
            role="Intelligence"
            desc="Llama 3.3 70B, Fast Inference"
            gradient="from-purple-900/40 to-zinc-900"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          <TechCard
            icon={<Volume2 className="w-5 h-5 text-white" />}
            name="Deepgram"
            role="STT + TTS"
            desc="Speech-to-text & aura-helios voice"
            gradient="from-cyan-900/40 to-zinc-900"
          />
          <TechCard
            icon={<Database className="w-5 h-5 text-white" />}
            name="MongoDB"
            role="Database"
            desc="Session storage & evaluation data"
            gradient="from-emerald-900/40 to-zinc-900"
          />
          <TechCard
            icon={<Mic className="w-5 h-5 text-white" />}
            name="Silero VAD"
            role="Voice Detection"
            desc="Accurate voice activity detection"
            gradient="from-amber-900/40 to-zinc-900"
          />
        </div>

        <div className="mt-16 relative max-w-3xl mx-auto">
          <div className="relative rounded-2xl border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-sm overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-zinc-800/60">
              <div className="w-3 h-3 rounded-full bg-zinc-700" />
              <div className="w-3 h-3 rounded-full bg-zinc-700" />
              <div className="w-3 h-3 rounded-full bg-zinc-700" />
              <span className="ml-3 text-xs text-zinc-600 font-medium">
                System Architecture
              </span>
            </div>
            <Image
              src="/screenshots/system_architecture.png"
              alt="Intervu AI System Architecture Diagram"
              width={1317}
              height={1194}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="relative z-10 py-24 sm:py-32 px-6 border-t border-zinc-800/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            From zero to offer-ready.
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg">
            Three steps. Five minutes. Unlimited improvement.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          <Step
            number="01"
            title="Start Interview"
            desc="Click start and get matched with an AI interviewer. Choose your problem and language. The voice agent connects instantly via WebRTC."
          />
          <Step
            number="02"
            title="Code & Converse"
            desc="Speak naturally and code in real time. The AI watches your code changes, asks probing questions, and gives targeted hints when you're stuck."
          />
          <Step
            number="03"
            title="Get Forensic Report"
            desc="Submit and receive a comprehensive evaluation — scores across 6 dimensions, detailed feedback, strengths, and areas for improvement."
          />
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="relative z-10 py-20 px-6 border-y border-zinc-800/40">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <Stat value="6" label="Dimensions of analysis" />
          <Stat value="Real-time" label="Voice conversation" />
          <Stat value="Forensic" label="Detailed reports" />
          <Stat value="<5m" label="To start practicing" />
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative z-10 py-28 sm:py-36 px-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none" />
      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 font-display">
          Stop Preparing.
          <br />
          Start Practicing.
        </h2>
        <p className="text-zinc-500 text-base sm:text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          Your next offer is one conversation away. Make it count with Intervu
          AI.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#"
            className="group inline-flex items-center gap-2 px-10 py-5 bg-emerald-500 text-black rounded-full font-bold text-lg transition-all duration-200 hover:bg-emerald-400 active:scale-95 shadow-lg shadow-emerald-500/20"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="https://github.com/anshulhq/Intervu-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-8 py-5 border border-zinc-700 text-zinc-300 rounded-full font-semibold text-base transition-all duration-200 hover:border-zinc-500 hover:text-white"
          >
            <GithubIcon className="w-5 h-5" />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-zinc-800/40 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <Mic className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm font-bold text-zinc-500 font-display">
            Intervu AI
          </span>
        </div>
        <div className="flex items-center gap-6 text-xs text-zinc-600">
          <a
            href="#features"
            className="hover:text-zinc-400 transition-colors duration-200"
          >
            Features
          </a>
          <a
            href="#setup"
            className="hover:text-zinc-400 transition-colors duration-200"
          >
            Setup
          </a>
          <a
            href="#architecture"
            className="hover:text-zinc-400 transition-colors duration-200"
          >
            Architecture
          </a>
          <a
            href="https://github.com/anshulhq/Intervu-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-400 transition-colors duration-200"
          >
            GitHub
          </a>
        </div>
        <p className="text-xs text-zinc-700">
          &copy; 2026 Intervu AI. Built for engineers who refuse to wing it.
        </p>
      </div>
    </footer>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  tag,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tag: string;
}) {
  return (
    <div className="card-dark group">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center">
          {icon}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 bg-zinc-800/60 px-2.5 py-1 rounded-full border border-zinc-700/40">
          {tag}
        </span>
      </div>
      <h3 className="text-lg font-bold text-white mb-2.5 font-display">
        {title}
      </h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function MiniFeature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="card-dark !p-5 text-center">
      <div className="w-9 h-9 rounded-lg bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center mx-auto mb-3">
        {icon}
      </div>
      <h4 className="text-sm font-bold text-white mb-1 font-display">
        {title}
      </h4>
      <p className="text-xs text-zinc-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function ShowcaseRow({
  screenshot,
  title,
  description,
  features,
  reverse,
}: {
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  title: string;
  description: string;
  features: string[];
  reverse: boolean;
}) {
  return (
    <div
      className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 lg:gap-16 items-center`}
    >
      <div className="w-full lg:w-3/5">
        <div className="relative rounded-2xl border border-zinc-800/80 bg-zinc-950/70 backdrop-blur-sm overflow-hidden shadow-2xl">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-zinc-800/60">
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="w-full lg:w-2/5">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-display">
          {title}
        </h3>
        <p className="text-zinc-500 text-sm sm:text-base leading-relaxed mb-6">
          {description}
        </p>
        <div className="space-y-3">
          {features.map((feature) => (
            <div key={feature} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              </div>
              <span className="text-sm text-zinc-400">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TechCard({
  icon,
  name,
  role,
  desc,
  gradient,
}: {
  icon: React.ReactNode;
  name: string;
  role: string;
  desc: string;
  gradient: string;
}) {
  return (
    <div className="card-dark !p-5">
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} border border-zinc-700/50 flex items-center justify-center mb-4`}
      >
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">
        {role}
      </span>
      <h4 className="text-base font-bold text-white mt-1 mb-1 font-display">
        {name}
      </h4>
      <p className="text-xs text-zinc-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function Step({
  number,
  title,
  desc,
}: {
  number: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="relative">
      <span className="text-5xl sm:text-6xl font-extrabold text-zinc-800/60 font-display leading-none select-none">
        {number}
      </span>
      <h3 className="text-lg font-bold text-white mt-4 mb-2.5 font-display">
        {title}
      </h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-3xl sm:text-4xl font-extrabold text-gradient font-display mb-1.5">
        {value}
      </div>
      <div className="text-xs text-zinc-600 leading-snug">{label}</div>
    </div>
  );
}

function CodeBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0d1117] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-800/60">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <span className="ml-2 text-xs text-zinc-500 font-medium">{title}</span>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-[13px] sm:text-sm font-mono text-zinc-300 leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
  );
}
