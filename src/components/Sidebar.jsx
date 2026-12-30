import Icon from './Icon.jsx';

const links = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'add', label: 'Add transaction', icon: 'plus' },
  { id: 'history', label: 'Transaction history', icon: 'receipt' },
  { id: 'about', label: 'About Ledger', icon: 'info' },
];

export default function Sidebar({ page, onNavigate, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Icon name="wallet" size={22} /></div>
          <span>ledger<span className="brand-dot">.</span></span>
          <button className="icon-button sidebar-close" aria-label="Close menu" onClick={onClose}><Icon name="close" /></button>
        </div>
        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map((link) => (
            <button
              key={link.id}
              className={`nav-link ${page === link.id ? 'nav-link--active' : ''}`}
              onClick={() => { onNavigate(link.id); onClose(); }}
            >
              <Icon name={link.icon} size={19} />
              <span>{link.label}</span>
              {page === link.id && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon"><Icon name="sparkle" size={17} /></div>
            <p className="tip-title">A little clarity goes a long way.</p>
            <p className="tip-copy">Small steps today make a more confident tomorrow.</p>
          </div>
          <div className="profile">
            <div className="avatar"><Icon name="wallet" size={17} /></div>
            <div className="profile-copy"><strong>Personal account</strong><span>Saved on this device</span></div>
          </div>
        </div>
      </aside>
    </>
  );
}
