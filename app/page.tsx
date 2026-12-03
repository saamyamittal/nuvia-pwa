'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles, Sun, Cloud, CloudRain, Moon, Flower2, Heart, MessageCircle, BookOpen, Wind, Sprout, ChevronRight, Menu, X, ShieldCheck } from 'lucide-react';

const moods = [
  { label: 'Good', emoji: '☀️', icon: Sun, color: 'mood-sun' },
  { label: 'Okay', emoji: '⛅', icon: Cloud, color: 'mood-cloud' },
  { label: 'Low', emoji: '🌧️', icon: CloudRain, color: 'mood-rain' },
  { label: 'Not sure', emoji: '🌙', icon: Moon, color: 'mood-moon' },
];
const spaces = [
  { number: '01', title: 'Understand a feeling', detail: 'Find the words for what’s going on.', icon: Flower2, color: 'lavender', tag: 'FEEL' },
  { number: '02', title: 'Get it out of your head', detail: 'A no-rules space to write it all down.', icon: BookOpen, color: 'peach', tag: 'EXPRESS' },
  { number: '03', title: 'Take a tiny pause', detail: 'Try a grounding or breathing activity.', icon: Wind, color: 'mint', tag: 'PAUSE' },
  { number: '04', title: 'Talk it through', detail: 'Reflect with your AI companion.', icon: MessageCircle, color: 'blue', tag: 'EXPLORE' },
];

export default function Home() {
  const [mood, setMood] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showCheckin, setShowCheckin] = useState(false);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);
  const nav = ['Your space', 'Feel', 'Express', 'Pause', 'Little universe'];

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#home" aria-label="nuvia home"><span className="brand-mark">n</span><span>nuvia<span className="brand-dot">.</span></span></a>
        <div className="side-label">YOUR LITTLE WORLD</div>
        <nav className="side-nav" aria-label="Main navigation">
          {nav.map((item, i) => <a key={item} className={`nav-link ${i === 0 ? 'active' : ''}`} href={i === 0 ? '#home' : '#spaces'} onClick={() => setMobileOpen(false)}><span className="nav-icon">{['✳','◉','✎','〰','✿'][i]}</span>{item}{i === 0 && <span className="nav-dot" />}</a>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="tiny-garden"><div className="garden-sparkle">✦</div><div className="garden-flower">✿</div><strong>Your world is growing</strong><span>Little by little is still progress.</span></div>
          <div className="profile"><div className="avatar">✿</div><div><strong>Your space</strong><span>A little sanctuary</span></div><span className="profile-more">···</span></div>
        </div>
      </aside>

      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <section className="main-area" id="home">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button>
          <div className="breadcrumb">Your space <span>/</span> <b>Today</b></div>
          <div className="top-actions"><span className="date-pill">A LITTLE SPACE FOR YOU</span><div className="top-avatar">✿</div></div>
        </header>

        <div className="content-wrap">
          <section className="welcome-row">
            <div className="welcome-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR DAY, YOUR PACE</div><h1>A little space<br/>to <em>be you.</em></h1><p>No fixing, no rushing, no expectations.<br className="desktop-break"/> Just a moment to check in with yourself.</p><button className="primary-button" onClick={() => setShowCheckin(true)}>Take a little check-in <ArrowRight size={17}/></button></div>
            <div className="hero-art" aria-label="Illustration of a little floating garden"><div className="hero-sun"/><div className="hero-cloud cloud-one"/><div className="hero-cloud cloud-two"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="floating-star star-one">✦</div><div className="floating-star star-two">✧</div><div className="hero-island"><div className="hill hill-back"/><div className="hill hill-front"/><div className="hero-tree">♣</div><div className="hero-flower flower-one">✿</div><div className="hero-flower flower-two">✿</div><div className="hero-stone">·</div></div><div className="art-caption">your world, at your pace <span>✳</span></div></div>
          </section>

          <section className="checkin-card">
            <div className="checkin-heading"><div><span className="section-kicker">A MOMENT WITH YOURSELF</span><h2>How are you arriving today?</h2><p>Every feeling is welcome here.</p></div><div className="checkin-scribble">〰</div></div>
            <div className="mood-options">{moods.map(m => <button key={m.label} className={`mood-option ${mood === m.label ? 'selected' : ''}`} onClick={() => { setMood(m.label); setSaved(false); }}><span className="mood-emoji">{m.emoji}</span><span>{m.label}</span></button>)}</div>
            {mood && <div className="mood-response"><span>Thanks for checking in. <b>{mood === 'Good' ? 'Let’s make room for the good stuff.' : mood === 'Okay' ? 'You don’t have to feel any particular way.' : mood === 'Low' ? 'You deserve gentleness today.' : 'It’s okay not to have the words yet.'}</b></span><button onClick={() => setShowCheckin(true)}>Add a little more <ArrowRight size={14}/></button></div>}
          </section>

          <section className="spaces-section" id="spaces"><div className="section-heading"><div><span className="section-kicker">PICK WHAT FEELS RIGHT</span><h2>Where would you like to wander?</h2></div><a href="#spaces" className="see-all">Explore all <ArrowRight size={15}/></a></div><div className="space-grid">{spaces.map(s => <a href="#coming-soon" key={s.number} className={`space-card ${s.color}`}><div className="space-card-top"><span>{s.tag}</span><span className="space-number">{s.number}</span></div><div className="space-icon"><s.icon size={25} strokeWidth={1.7}/></div><h3>{s.title}</h3><p>{s.detail}</p><div className="space-arrow"><ArrowRight size={17}/></div></a>)}</div></section>

          <section className="bottom-grid"><div className="quote-card"><div className="quote-mark">“</div><p>You don’t have to bloom every day. Some days, just being here is enough.</p><span>A LITTLE REMINDER FOR YOU</span><div className="quote-flower">✿</div></div><div className="universe-card"><div className="universe-copy"><span className="section-kicker">A WORLD THAT’S YOURS</span><h3>Your little universe<br/>is waiting.</h3><p>Make it yours, one tiny thing at a time.</p><a href="#coming-soon">Visit your universe <ArrowRight size={15}/></a></div><div className="planet-art"><div className="planet-ring"/><div className="planet">✿</div><span className="planet-star ps1">✦</span><span className="planet-star ps2">✧</span><span className="planet-star ps3">·</span></div></div></section>
          <footer className="footer"><span>nuvia<span className="brand-dot">.</span> <span className="footer-muted">A space for every version of you.</span></span><span className="privacy-note"><ShieldCheck size={13}/> Your space is yours.</span></footer>
        </div>
      </section>

      {showCheckin && <div className="modal-backdrop" role="presentation" onClick={() => setShowCheckin(false)}><section className="checkin-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setShowCheckin(false)} aria-label="Close"><X size={19}/></button><div className="modal-sparkle">✦</div><span className="section-kicker">A LITTLE MORE, IF YOU LIKE</span><h2 id="modal-title">What's on your mind?</h2><p>There’s no right way to put it. This is just for you.</p><textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Start anywhere..." rows={5}/><div className="modal-actions"><span>Your thoughts stay on this screen for now.</span><button className="primary-button" onClick={() => { setSaved(true); setShowCheckin(false); }}>Done for now <Heart size={15}/></button></div></section></div>}
      {saved && <div className="toast"><Heart size={15}/> Thanks for taking a moment for yourself.</div>}
    </main>
  );
}
