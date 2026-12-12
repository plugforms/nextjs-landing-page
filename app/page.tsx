import ContactForm from './contact-form';

export default function Home() {
  return (
    <main>
      <header className="hero">
        <h1>LaunchPad AI</h1>
        <p>Tell us what you want to automate and we&apos;ll get back to you within one business day.</p>
        <ContactForm />
      </header>

      <section className="features">
        <div className="card"><h2>Instant setup</h2><p>One snippet. Any site. Working form in under a minute.</p></div>
        <div className="card"><h2>AI-agent ready</h2><p>Ships /llms.txt and /ai-info so assistants can find and reference you.</p></div>
        <div className="card"><h2>Zero maintenance</h2><p>Spam filtering, email alerts, and a hosted Lead Inbox included free.</p></div>
      </section>

      <footer>
        <p>© LaunchPad AI · Powered by <a href="https://plugforms.com">PlugForms</a></p>
      </footer>
    </main>
  );
}
