import './AddOnToggle.css';

const ADDON_META = {
  gps:       { label: 'GPS Navigation', desc: 'Turn-by-turn navigation built in', icon: '🗺️' },
  insurance: { label: 'Full Insurance',  desc: 'Zero excess, comprehensive cover',  icon: '🛡️' },
  driver:    { label: 'Personal Driver', desc: 'Professional chauffeur included',   icon: '🧑‍✈️' },
  childSeat: { label: 'Child Seat',      desc: 'Safety-certified child booster',    icon: '🪑' },
};

export default function AddOnToggle({ addons, addonPrices, toggleAddon, days = 1 }) {
  return (
    <div className="addon-list">
      {Object.entries(ADDON_META).map(([key, meta]) => {
        const active = addons[key];
        return (
          <div
            key={key}
            className={`addon-item ${active ? 'addon-item--active' : ''}`}
            onClick={() => toggleAddon(key)}
            role="checkbox"
            aria-checked={active}
            tabIndex={0}
            onKeyDown={e => e.key === ' ' && toggleAddon(key)}
          >
            <span className="addon-icon">{meta.icon}</span>
            <div className="addon-info">
              <span className="addon-label">{meta.label}</span>
              <span className="addon-desc text-xs text-muted">{meta.desc}</span>
            </div>
            <div className="addon-right">
              <span className="addon-price">
                +₹{(addonPrices[key] * days).toLocaleString()}
              </span>
              <div className={`addon-toggle ${active ? 'addon-toggle--on' : ''}`}>
                <div className="addon-toggle-thumb" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
