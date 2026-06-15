import { dateRanges } from '@/lib/data';
import Icon from './Icon';

export default function SettingsPanel({ settings, setSettings, darkMode, setDarkMode, onResetDemoData }) {
  function updateField(event) {
    const { name, value } = event.target;
    setSettings((current) => ({ ...current, [name]: value }));
  }

  return (
    <section className="module-section">
      <div className="module-hero card-soft">
        <div className="module-icon"><Icon name="settings" size={24} /></div>
        <div>
          <p className="text-secondary small fw-bold mb-1">Dashboard preferences</p>
          <h1 className="module-title">Settings</h1>
        </div>
      </div>

      <div className="row g-3 mt-1">
        <div className="col-12 col-xl-7">
          <section className="card-soft settings-card">
            <h2>Hospital profile</h2>
            <p className="text-secondary small fw-bold">These values update the sidebar brand and admin profile instantly.</p>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="hospitalName">Hospital name</label>
                <input id="hospitalName" name="hospitalName" className="form-control" value={settings.hospitalName} onChange={updateField} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="adminName">Admin name</label>
                <input id="adminName" name="adminName" className="form-control" value={settings.adminName} onChange={updateField} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="adminEmail">Admin email</label>
                <input id="adminEmail" name="adminEmail" type="email" className="form-control" value={settings.adminEmail} onChange={updateField} />
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="phone">Phone</label>
                <input id="phone" name="phone" className="form-control" value={settings.phone} onChange={updateField} />
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="address">Address</label>
                <input id="address" name="address" className="form-control" value={settings.address} onChange={updateField} />
              </div>
            </div>
          </section>
        </div>

        <div className="col-12 col-xl-5">
          <section className="card-soft settings-card h-100">
            <h2>Interface controls</h2>
            <div className="settings-option">
              <div>
                <p className="fw-bold mb-1">Dark mode</p>
                <p className="text-secondary small fw-bold mb-0">Switch the dashboard theme.</p>
              </div>
              <button className="btn btn-primary fw-bold" type="button" onClick={() => setDarkMode((value) => !value)}>
                {darkMode ? 'Light mode' : 'Dark mode'}
              </button>
            </div>

            <div className="settings-option">
              <div>
                <p className="fw-bold mb-1">Default report range</p>
                <p className="text-secondary small fw-bold mb-0">Used by the top bar date filter.</p>
              </div>
              <select className="form-select settings-select" name="defaultDateRange" value={settings.defaultDateRange} onChange={updateField}>
                {dateRanges.map((range) => <option key={range}>{range}</option>)}
              </select>
            </div>

            <div className="settings-option align-items-start">
              <div>
                <p className="fw-bold mb-1">Reset demo data</p>
                <p className="text-secondary small fw-bold mb-0">Restore all doctors, staff, patients, rooms, bills, records and ambulances.</p>
              </div>
              <button className="btn btn-light border fw-bold" type="button" onClick={onResetDemoData}>Reset</button>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
