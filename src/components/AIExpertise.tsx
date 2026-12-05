
import {
  BrainCircuit,
  Network,
  MessageSquareText,
  ScanText,
  Binary,
  AudioLines
} from "lucide-react";

const expertise = [
  {
    icon: BrainCircuit,
    title: "Machine Learning",
    description: "Core ML concepts, model training workflows and intelligent prediction systems.",
    topics: ["Supervised Learning", "Unsupervised Learning", "Classification", "Regression", "Clustering", "Model Evaluation"]
  },
  {
    icon: MessageSquareText,
    title: "Natural Language Processing",
    description: "Techniques for processing, understanding and extracting meaning from text.",
    topics: ["Text Preprocessing", "Tokenization", "Stemming & Lemmatization", "TF-IDF", "Word Embeddings", "Sentiment Analysis"]
  },
  {
    icon: Network,
    title: "Deep Learning & Neural Networks",
    description: "Neural network foundations and modern language-model concepts.",
    topics: ["Neural Networks", "Backpropagation", "Activation Functions", "Transformers", "Attention Mechanism"]
  },
  {
    icon: ScanText,
    title: "Information Retrieval",
    description: "Finding relevant information from large document collections.",
    topics: ["Semantic Search", "Vector Search", "Embeddings", "FAISS", "BM25", "Reranking"]
  },
  {
    icon: Binary,
    title: "LLM Engineering",
    description: "Building applications around large language models.",
    topics: ["Prompt Engineering", "RAG", "Structured Outputs", "Function Calling", "Guardrails", "Evaluation"]
  },
  {
    icon: AudioLines,
    title: "Speech & Language AI",
    description: "Voice-enabled AI experiences and speech processing concepts.",
    topics: ["Speech-to-Text", "Text-to-Speech", "Whisper", "Voice AI", "Text Classification"]
  }
];

export default function AIExpertise() {
  return (
    <section className="section expertise-section" id="ai-expertise">
      <div className="section-heading">
        <span className="eyebrow">AI KNOWLEDGE / CONCEPTS</span>
        <h2>
          Beyond code.<br />
          <em>Understanding intelligence.</em>
        </h2>
        <p>
          Machine learning, NLP, deep learning and modern AI application concepts.
        </p>
      </div>

      <div className="skill-grid">
        {expertise.map((item) => {
          const Icon = item.icon;

          return (
            <article className="skill-card" key={item.title}>
              <div className="skill-icon">
                <Icon size={23} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="skill-tags">
                {item.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
