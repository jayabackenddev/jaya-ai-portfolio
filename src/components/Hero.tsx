
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Download,
  MessageCircle,
  Sparkles
} from "lucide-react";

export default function Hero({ onChat }: { onChat: () => void }) {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span /> OPEN TO OPPORTUNITIES · IMMEDIATE JOINER
        </div>

        <p className="eyebrow">HELLO, I'M JAYA</p>

        <h1>
          Building intelligent
          <br />
          <span>AI-powered systems.</span>
        </h1>

        <p className="hero-description">
          AI Software Engineer focused on Generative AI, Agentic AI, RAG systems
          and backend development. I enjoy turning complex problems into useful,
          reliable software.
        </p>

        <div className="hero-actions">
          <a className="primary-btn" href="#projects">
            Explore my work <ArrowUpRight size={18} />
          </a>

          <button className="secondary-btn" onClick={onChat}>
            <MessageCircle size={17} /> Chat with AI
          </button>

          <a
            className="secondary-btn"
            href="/Jaya_AI_Software_Developer26.pdf"
            download="Jaya_AI_Software_Engineer_CV.pdf"
          >
            <Download size={17} /> Download Resume
          </a>
        </div>

        <div className="hero-tags">
          <span>Python</span>
          <span>FastAPI</span>
          <span>LangGraph</span>
          <span>React</span>
          <span>RAG</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-a" />
        <div className="orbit orbit-b" />

        <div className="profile-frame">
          <img src="/jaya-profile.png" alt="Jaya - AI Software Engineer" />
          <div className="profile-fallback">
            <Code2 size={72} />
          </div>
        </div>

        <div className="float-card float-top">
          <BrainCircuit />
          <span>Generative AI</span>
        </div>

        <div className="float-card float-bottom">
          <Code2 />
          <span>Full Stack Development</span>
        </div>

        <div className="visual-caption">
          <Sparkles size={15} /> Curious mind. Practical engineering.
        </div>
      </div>

      <a className="scroll-hint" href="#about">
        <ArrowDown size={16} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}
