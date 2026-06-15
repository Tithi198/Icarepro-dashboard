import Icon from './Icon';

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(date);
}

function statusTone(value = '') {
  const normalized = value.toLowerCase();
  if (['available', 'paid', 'on duty', 'open', 'admitted', 'occupied'].includes(normalized)) return 'success';
  if (['pending', 'on trip', 'outpatient'].includes(normalized)) return 'warning';
  if (['absent', 'off duty', 'due', 'maintenance'].includes(normalized)) return 'danger';
  if (['closed', 'discharged'].includes(normalized)) return 'secondary';
  return 'primary';
}

function formatCell(item, column) {
  const value = item[column.name];
  if (!value) return '—';
  if (column.type === 'date') return formatDate(value);
  if (column.format === 'currency') return `$${Number(value || 0).toLocaleString()}`;
  return value;
}

export default function EntityTable({ title, subtitle, icon, items, fields, columns, search, setSearch, onAdd, onEdit, onDelete }) {
  const searchable = search.trim().toLowerCase();
  const visibleItems = searchable
    ? items.filter((item) => Object.values(item).some((value) => String(value ?? '').toLowerCase().includes(searchable)))
    : items;

  const activeCount = items.filter((item) => {
    const status = String(item.status || '').toLowerCase();
    return ['available', 'paid', 'on duty', 'open', 'admitted', 'occupied'].includes(status);
  }).length;

  return (
    <section className="module-section">
      <div className="module-hero card-soft">
        <div className="module-icon"><Icon name={icon} size={24} /></div>
        <div>
          <p className="text-secondary small fw-bold mb-1">{subtitle}</p>
          <h1 className="module-title">{title}</h1>
        </div>
        <div className="module-stats ms-auto">
          <span><strong>{items.length}</strong>Total</span>
          <span><strong>{activeCount}</strong>Active</span>
        </div>
      </div>

      <section className="card-soft table-card mt-3">
        <div className="table-head">
          <div>
            <h2>{title} Records</h2>
            <p className="text-secondary small fw-bold mb-0">Add, update, search and remove records.</p>
          </div>
          <div className="d-flex flex-column flex-sm-row gap-2">
            <input
              className="search-input"
              placeholder={`Search ${title.toLowerCase()}`}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label={`Search ${title}`}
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
                {columns.map((column) => <th key={column.name}>{column.label}</th>)}
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleItems.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="text-center text-secondary py-4">No records match your search.</td>
                </tr>
              ) : visibleItems.map((item) => (
                <tr key={item.id}>
                  {columns.map((column, index) => (
                    <td key={`${item.id}-${column.name}`}>
                      {index === 0 ? (
                        <div className="d-flex align-items-center gap-2">
                          <span className="initial-avatar" style={{ background: item.color || 'linear-gradient(135deg, #5468ff, #17c4b2)' }}>
                            {item.avatar || String(formatCell(item, column)).slice(0, 2).toUpperCase()}
                          </span>
                          <span>{formatCell(item, column)}</span>
                        </div>
                      ) : column.name === 'status' ? (
                        <span className={`record-status record-status-${statusTone(item.status)}`}>{item.status}</span>
                      ) : (
                        formatCell(item, column)
                      )}
                    </td>
                  ))}
                  <td className="text-end">
                    <button className="action-btn" type="button" aria-label={`Edit ${title} record`} onClick={() => onEdit(item)}>
                      <Icon name="edit" size={16} />
                    </button>
                    <button className="action-btn danger" type="button" aria-label={`Delete ${title} record`} onClick={() => onDelete(item.id)}>
                      <Icon name="trash" size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
