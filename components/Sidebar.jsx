import Icon from './Icon';
import { navItems } from '@/lib/data';

export default function Sidebar({ open, onClose, activeNav, onNavigate, onAdd, onLogout, brandName = 'ICarePro' }) {
  return (
    <>
      <div className={`mobile-overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'mobile-open' : ''}`}>
        <div className="brand">{brandName}</div>

        <nav className="flex-grow-1" aria-label="Main dashboard navigation">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-pill ${activeNav === item.label ? 'active' : ''}`}
              aria-current={activeNav === item.label ? 'page' : undefined}
              onClick={() => {
                onNavigate(item.label);
                onClose();
              }}
              type="button"
            >
              <span className="nav-left">
                <span className="icon-box"><Icon name={item.icon} size={18} /></span>
                {item.label}
              </span>
              {item.hasAdd && (
                <span
                  className="nav-add"
                  role="button"
                  tabIndex={0}
                  aria-label={`Add ${item.label}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    onAdd(item.label);
                    onClose();
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      event.stopPropagation();
                      onAdd(item.label);
                      onClose();
                    }
                  }}
                >
                  <Icon name="plus" size={15} strokeWidth={2.4} />
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-4">
          <button className={`nav-pill ${activeNav === 'Settings' ? 'active' : ''}`} type="button" aria-current={activeNav === 'Settings' ? 'page' : undefined} onClick={() => { onNavigate('Settings'); onClose(); }}>
            <span className="nav-left"><span className="icon-box"><Icon name="settings" size={18} /></span>Settings</span>
          </button>
          <button className={`nav-pill ${activeNav === 'Logout' ? 'active' : ''}`} type="button" aria-current={activeNav === 'Logout' ? 'page' : undefined} onClick={() => { onLogout(); onClose(); }}>
            <span className="nav-left"><span className="icon-box"><Icon name="logout" size={18} /></span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
