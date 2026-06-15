import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';
import { availableDiseases, doctors as fallbackDoctors } from '@/lib/data';

function getEmptyForm(doctorOptions) {
  return {
    doctor: doctorOptions[0]?.name || fallbackDoctors[0]?.name || '',
    patient: '',
    date: '',
    diseases: availableDiseases[0]
  };
}

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function AppointmentModal({ open, onClose, onSave, editingAppointment, doctors = fallbackDoctors }) {
  const doctorOptions = doctors.length ? doctors : fallbackDoctors;
  const [form, setForm] = useState(() => getEmptyForm(doctorOptions));

  useEffect(() => {
    if (editingAppointment) {
      setForm({
        doctor: editingAppointment.doctor,
        patient: editingAppointment.patient,
        date: editingAppointment.date,
        diseases: editingAppointment.diseases
      });
    } else {
      setForm(getEmptyForm(doctorOptions));
    }
  }, [editingAppointment, open, doctorOptions]);

  const isValid = useMemo(() => Boolean(form.doctor && form.patient.trim() && form.date && form.diseases), [form]);

  if (!open) return null;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid) return;

    const savedAppointment = {
      ...editingAppointment,
      ...form,
      patient: form.patient.trim(),
      avatar: initials(form.doctor),
      color: editingAppointment?.color || 'linear-gradient(135deg, #5468ff, #17c4b2)'
    };

    onSave(savedAppointment);
  }

  return (
    <div className="appointment-modal-backdrop" role="presentation">
      <section className="appointment-modal" role="dialog" aria-modal="true" aria-labelledby="appointment-modal-title">
        <div className="d-flex align-items-center justify-content-between border-bottom px-4 py-3">
          <div>
            <h2 id="appointment-modal-title" className="fs-5 fw-bold mb-1">
              {editingAppointment ? 'Edit appointment' : 'Add new appointment'}
            </h2>
            <p className="text-secondary mb-0 small">Save appointment data directly into the dashboard table.</p>
          </div>
          <button className="icon-button" type="button" aria-label="Close modal" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label" htmlFor="doctor">Assigned doctor</label>
              <select id="doctor" name="doctor" className="form-select" value={form.doctor} onChange={handleChange}>
                {doctorOptions.map((doctor) => <option key={doctor.id || doctor.name} value={doctor.name}>{doctor.name}</option>)}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="patient">Patient name</label>
              <input
                id="patient"
                name="patient"
                className="form-control"
                placeholder="Enter patient name"
                value={form.patient}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="date">Date</label>
              <input id="date" name="date" type="date" className="form-control" value={form.date} onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="diseases">Diseases</label>
              <select id="diseases" name="diseases" className="form-select" value={form.diseases} onChange={handleChange}>
                {availableDiseases.map((disease) => <option key={disease}>{disease}</option>)}
              </select>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-light border fw-bold px-4" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary fw-bold px-4" disabled={!isValid}>
              {editingAppointment ? 'Save changes' : 'Create appointment'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
