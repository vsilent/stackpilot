import Copy from "./copy";
import Logo from "./logo";

const REPO = "https://github.com/vsilent/stackpilot";
const QUICK =
  "https://try.direct/quick-deploy?source=github&repo=trydirect/awesome-selfhosted-stacker&path=stacker-projects/stackpilot&ref=e7f73ce";

const install = "stacker install stackpilot\nstacker deploy --target cloud --key htz-0";
const embed = '<script src="https://your-server/api/widget/widget.js"></script>';

const steps = [
  ["Ask", "A visitor types a question into the widget on your site."],
  ["Embed", "The question is embedded with nomic-embed-text via Ollama."],
  ["Retrieve", "pgvector finds the closest chunks of your knowledge base."],
  ["Answer", "llama3.1 writes a reply grounded in those chunks."],
  ["Escalate", "Low-confidence answers go to a human through an n8n webhook."],
];

const features = [
  ["One script tag", "Drop the widget into any website — no framework, no build step."],
  ["Learns your content", "The crawler ingests your pages, split into 500-token chunks with overlap."],
  ["No API keys", "Inference and embeddings run in Ollama on your own server."],
  ["Gets better over time", "Conversations and feedback are stored for review and analytics."],
  ["Hands off to people", "n8n workflows notify your team when the bot is unsure."],
  ["Admin dashboard", "Manage documents, crawl sites, read conversations and pull models."],
];

const stack = [
  ["App", "FastAPI", "API, RAG pipeline, dashboard, widget", "8080"],
  ["Database", "PostgreSQL 16 + pgvector", "Vectors and conversation history", "internal"],
  ["Cache", "Redis 7", "Caching, rate limits, sessions", "internal"],
  ["LLM", "Ollama", "Inference and embeddings", "11434"],
  ["Automation", "n8n", "Escalation and notifications", "5678"],
  ["Proxy", "Nginx Proxy Manager", "Reverse proxy with automatic SSL", "80 · 443"],
];

const chat = [
  ["me", "Do you ship to Canada?"],
  ["bot", "Yes — orders to Canada ship in 3–5 business days, and duties are included at checkout."],
];

export default function Home() {
  return (
    <>
      <header className="nav band">
        <a href="#" className="brand">
          <Logo /> StackPilot
        </a>
        <nav className="scroll">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#stack">Stack</a>
          <a href="#deploy">Deploy</a>
          <a href={REPO}>GitHub</a>
        </nav>
      </header>

      <main>
        <section className="hero band">
          <div className="copy-col">
            <h1>An AI support assistant that lives on your server</h1>
            <p className="lead">
              StackPilot answers visitor questions from your own website and documents. Retrieval runs in
              pgvector, the model runs in Ollama, and nothing leaves your infrastructure.
            </p>
            <div className="ctas">
              <a className="btn primary" href={QUICK}>Deploy to TryDirect</a>
              <a className="btn" href={REPO}>View on GitHub</a>
            </div>
            <div className="code">
              <Copy text={install} />
              <pre><code>{install}</code></pre>
            </div>
          </div>

          <figure className="scene" aria-label="A website with the StackPilot chat widget open">
            <div className="browser">
              <div className="bar"><i /><i /><i /><span>your-website.com</span></div>
              <div className="site">
                <div className="sk w60" /><div className="sk w90" /><div className="sk w80" />
                <div className="tiles"><div /><div /><div /></div>
                <div className="sk w70" /><div className="sk w50" />
              </div>
              <div className="widget">
                <div className="whead"><Logo size={22} /> Support</div>
                <div className="msgs">
                  {chat.map(([who, t], i) => (
                    <p key={i} className={who}>{t}</p>
                  ))}
                  <div className="src">Source · shipping-policy.html</div>
                </div>
                <div className="input">Ask a question…</div>
              </div>
            </div>
            <figcaption>Example conversation</figcaption>
          </figure>
        </section>

        <section id="how" className="band alt">
          <div className="wrap">
            <h2>From question to grounded answer</h2>
            <ol className="steps">
              {steps.map(([t, d]) => (
                <li key={t}><strong>{t}</strong><span>{d}</span></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="band">
          <div className="wrap">
            <h2>Everything a support bot needs, nothing it doesn’t</h2>
            <div className="grid">
              {features.map(([t, d]) => (
                <div key={t}><h3>{t}</h3><p>{d}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="band alt">
          <div className="wrap">
            <h2>Six containers, all open source</h2>
            <div className="scroll">
              <table className="stack">
                <thead><tr><th>Role</th><th>Service</th><th>Purpose</th><th>Port</th></tr></thead>
                <tbody>
                  {stack.map((r) => (
                    <tr key={r[0]}>
                      <td data-l="Role">{r[0]}</td>
                      <td data-l="Service"><strong>{r[1]}</strong></td>
                      <td data-l="Purpose">{r[2]}</td>
                      <td data-l="Port">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="deploy" className="band blue">
          <div className="wrap two">
            <div>
              <h2>Running in minutes</h2>
              <p>
                Deploy with Stacker to Hetzner or any server you can reach over SSH, open the dashboard,
                pull the models and crawl your site. Then paste one line into your pages.
              </p>
              <p className="small">Needs 2 GB RAM plus 2 GB swap; 8 GB or more for larger models.</p>
            </div>
            <div className="stackcode">
              <div className="code"><Copy text={install} /><pre><code>{install}</code></pre></div>
              <div className="code"><Copy text={embed} /><pre><code>{embed}</code></pre></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="band foot">
        <a href="#" className="brand"><Logo size={24} /> StackPilot</a>
        <span>MIT licensed · Self-hosted · Deployed with Stacker</span>
        <a href={REPO}>GitHub</a>
      </footer>
    </>
  );
}
