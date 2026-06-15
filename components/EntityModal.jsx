import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';

function emptyValueFor(field) {
  if (field.defaultValue !== undefined) return field.defaultValue;
  if (field.type === 'select' && field.options?.length) return field.options[0];
  return '';
}

function buildEmptyForm(fields) {
  return fields.reduce((form, field) => ({ ...form, [field.name]: emptyValueFor(field) }), {});
}

export default function EntityModal({ open, title, fields, editingItem, onClose, onSave }) {
  const [form, setForm] = useState(() => buildEmptyForm(fields));

  useEffect(() => {
    if (!open) return;
    if (editingItem) {
      setForm(fields.reduce((next, field) => ({ ...next, [field.name]: editingItem[field.name] ?? emptyValueFor(field) }), {}));
    } else {
      setForm(buildEmptyForm(fields));
    }
  }, [editingItem, fields, open]);

  const isValid = useMemo(() => fields.every((field) => {
    if (!field.required) return true;
    return String(form[field.name] ?? '').trim().length > 0;
  }), [fields, form]);

  if (!open) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid) return;

    const cleaned = Object.entries(form).reduce((next, [key, value]) => ({
      ...next,
      [key]: typeof value === 'string' ? value.trim() : value
    }), {});

    onSave({ ...editingItem, ...cleaned });
  }

  return (
    <div className="appointment-modal-backdrop" role="presentation">
      <section className="appointment-modal" role="dialog" aria-modal="true" aria-labelledby="entity-modal-title">
        <div className="d-flex align-items-center justify-content-between border-bottom px-4 py-3">
          <div>
            <h2 id="entity-modal-title" className="fs-5 fw-bold mb-1">
              {editingItem ? `Edit ${title}` : `Add ${title}`}
            </h2>
            <p className="text-secondary mb-0 small">Complete the required fields and save the record.</p>
          </div>
          <button className="icon-button" type="button" aria-label="Close modal" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          <div className="row g-3">
            {fields.map((field) => (
              <div className={field.fullWidth ? 'col-12' : 'col-md-6'} key={field.name}>
                <label className="form-label" htmlFor={field.name}>
                  {field.label}{field.required ? ' *' : ''}
                </label>

                {field.type === 'select' ? (
                  <select
                    id={field.name}
                    name={field.name}
                    className="form-select"
                    value={form[field.name] ?? ''}
                    onChange={handleChange}
                  >
                    {(field.options || []).map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    className="form-control"
                    rows={3}
                    placeholder={field.placeholder}
                    value={form[field.name] ?? ''}
                    onChange={handleChange}
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type || 'text'}
                    className="form-control"
                    placeholder={field.placeholder}
                    value={form[field.name] ?? ''}
                    onChange={handleChange}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-light border fw-bold px-4" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary fw-bold px-4" disabled={!isValid}>
              {editingItem ? 'Save changes' : 'Create record'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
