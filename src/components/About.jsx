import Icon from './Icon.jsx';

export default function About() {
  return (
    <>
      <div className="welcome-row page-title-row">
        <div><p className="eyebrow">A CALMER WAY TO KEEP TRACK</p><h1>Meet Ledger.</h1><p className="page-subtitle">A little more understanding. A lot more peace of mind.</p></div>
        <span className="about-mark"><Icon name="wallet" size={24} /></span>
      </div>
      <section className="panel about-panel">
        <div className="about-intro">
          <div className="about-illustration"><div className="illustration-card"><span className="illustration-dot" /><div /><div /><div /></div><span className="illustration-spark spark-one">✳</span><span className="illustration-spark spark-two">✦</span></div>
          <div><p className="eyebrow">YOUR MONEY, YOUR WAY</p><h2>Feel good about where it goes.</h2><p>Ledger is a simple, private space to understand your spending and celebrate your progress. No accounts to connect, no complicated setup — just you and a clearer picture.</p></div>
        </div>
        <div className="about-features">
          <article><span className="feature-icon feature-icon--green"><Icon name="wallet" size={20} /></span><h3>Everything in one place</h3><p>See your income, spending, and balance together in one simple view.</p></article>
          <article><span className="feature-icon feature-icon--blue"><Icon name="check" size={20} /></span><h3>Made to feel effortless</h3><p>Add, edit, or find a transaction in just a few clicks.</p></article>
          <article><span className="feature-icon feature-icon--sand"><Icon name="receipt" size={20} /></span><h3>Private by design</h3><p>Your entries stay in this browser, saved locally on your device.</p></article>
        </div>
        <div className="privacy-note"><Icon name="info" size={18} /><p><strong>A note on your data</strong><br />Ledger uses your browser’s local storage to remember transactions. Clearing browser data or switching devices will remove or not carry over your entries. No data is sent to a server.</p></div>
      </section>
    </>
  );
}
