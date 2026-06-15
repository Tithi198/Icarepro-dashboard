import Icon from './Icon';

function formatDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(date);
}

export default function AppointmentsTable({ appointments, search, setSearch, onAdd, onEdit, onDelete }) {
  return (
    <section className="card-soft table-card h-100">
      <div className="table-head">
        <h2>Booked Appointment</h2>
        <div className="d-flex flex-column flex-sm-row gap-2">
          <input
            className="search-input"
            placeholder="Search patient or doctor"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search appointments"
          />
          <button className="btn btn-primary btn-sm fw-bold px-3" type="button" onClick={onAdd}>
            + Add
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table icare-table">
          <thead>
            <tr>
              <th>Assigned Doctor</th>
              <th>Patient Name</th>
              <th>Date</th>
              <th>Diseases</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-secondary py-4">No appointments match your search.</td>
              </tr>
            ) : appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <span className="initial-avatar" style={{ background: appointment.color }}>{appointment.avatar}</span>
                    <span>{appointment.doctor}</span>
                  </div>
                </td>
                <td>{appointment.patient}</td>
                <td>{formatDate(appointment.date)}</td>
                <td>
                  <span className="badge text-bg-light border fw-bold">{appointment.diseases}</span>
                </td>
                <td className="text-end">
                  <button className="action-btn" type="button" aria-label={`Edit ${appointment.patient}`} onClick={() => onEdit(appointment)}>
                    <Icon name="edit" size={16} />
                  </button>
                  <button className="action-btn danger" type="button" aria-label={`Delete ${appointment.patient}`} onClick={() => onDelete(appointment.id)}>
                    <Icon name="trash" size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
