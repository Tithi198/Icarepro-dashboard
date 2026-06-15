import { useMemo, useState } from 'react';
import Icon from './Icon';
import { doctors as fallbackDoctors } from '@/lib/data';

export default function DoctorsList({ doctors = fallbackDoctors, onAddDoctor }) {
  const [filter, setFilter] = useState('All');

  const filteredDoctors = useMemo(() => {
    if (filter === 'All') return doctors;
    return doctors.filter((doctor) => doctor.status === filter);
  }, [doctors, filter]);

  const activeDoctors = doctors.filter((doctor) => doctor.status === 'Available').length;
  const capacity = doctors.length ? Math.round((activeDoctors / doctors.length) * 100) : 0;

  return (
    <section className="card-soft table-card h-100">
      <div className="table-head align-items-start">
        <div>
          <h2>Doctors List</h2>
          <p className="text-secondary small fw-bold mb-0">Realtime availability roster</p>
        </div>
        <button className="action-btn" type="button" aria-label="Add doctor" onClick={onAddDoctor}>
          <Icon name="plus" size={17} />
        </button>
      </div>

      <div className="d-flex gap-2 mb-3">
        {['All', 'Available', 'Absent'].map((status) => (
          <button
            key={status}
            type="button"
            className={`btn btn-sm fw-bold ${filter === status ? 'btn-primary' : 'btn-light border'}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="doctor-list">
        {filteredDoctors.map((doctor) => (
          <article className="doctor-row" key={doctor.id || doctor.name}>
            <span className="doctor-avatar" style={{ background: doctor.color }}>{doctor.avatar}</span>
            <div className="min-w-0">
              <p className="doctor-name text-truncate">{doctor.name}</p>
              <p className="doctor-meta text-truncate">{doctor.credential || doctor.specialty}</p>
            </div>
            <span className="status-pill">
              <span className="status-dot" style={{ background: doctor.status === 'Available' ? '#17b978' : '#ef4444' }} />
              {doctor.status}
            </span>
          </article>
        ))}
      </div>

      <div className="quick-panel">
        <p className="fw-bold mb-1">Today’s capacity</p>
        <div className="d-flex justify-content-between small fw-bold text-secondary mb-2">
          <span>Active doctors</span><span>{activeDoctors} / {doctors.length}</span>
        </div>
        <div className="progress" role="progressbar" aria-label="Doctor availability" aria-valuenow={capacity} aria-valuemin="0" aria-valuemax="100" style={{ height: 9 }}>
          <div className="progress-bar" style={{ width: `${capacity}%` }} />
        </div>
      </div>
    </section>
  );
}
