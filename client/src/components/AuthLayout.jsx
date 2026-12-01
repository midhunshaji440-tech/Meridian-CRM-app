import { ArrowUpRight, Check } from 'lucide-react';
import Brand from './Brand.jsx';

export default function AuthLayout({ children, mode = 'login' }) {
  return <main className="auth-layout">
    <aside className="auth-aside">
      <div className="aside-top"><Brand /></div>
      <div className="aside-content">
        <div className="aside-kicker"><span className="sparkle">✳</span> YOUR RELATIONSHIPS, IN FOCUS</div>
        <h1>Good work<br />starts with<br /><em>good people.</em></h1>
        <p>One thoughtful place to keep every relationship moving forward.</p>
        <div className="mini-dashboard">
          <div className="mini-head"><span>YOUR MOMENTUM</span><span className="live-dot">●&nbsp; THIS WEEK</span></div>
          <div className="mini-numbers"><strong>24 <small>people in your orbit</small></strong><span className="mini-sparkline">⌁⌁⌁⌁⌁</span></div>
          <div className="mini-progress"><span /></div><div className="mini-foot"><span>Keep building</span><span>Looking good <span className="foot-check">✓</span></span></div>
        </div>
        <div className="quote-line"><div className="quote-avatar">S</div><span>“Finally, a CRM that feels like<br />a breath of fresh air.”</span><small>— Sam, founder</small></div>
      </div>
      <div className="aside-footer"><span>© 2025 Meridian Studio</span><span>Made for meaningful work <span className="heart">♥</span></span></div>
    </aside>
    <section className="auth-main">
      <div className="auth-topline"><span className="secure-tag"><span>◈</span> PRIVATE BY DESIGN</span><a href="mailto:hello@meridiancrm.app">Need a hand? <ArrowUpRight size={13} /></a></div>
      <div className="auth-form-wrap">{children}</div>
      <div className="auth-bottom">{mode === 'login' ? <><span>✦</span> Good to have you back.</> : <><Check size={13} /> No credit card needed. Just good connections.</>}</div>
    </section>
  </main>;
}
