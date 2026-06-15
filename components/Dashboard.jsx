'use client';

import { useEffect, useMemo, useState } from 'react';
import { signOut } from 'next-auth/react';
import AppointmentModal from './AppointmentModal';
import AppointmentsTable from './AppointmentsTable';
import BarChart from './BarChart';
import DoctorsList from './DoctorsList';
import EntityModal from './EntityModal';
import EntityTable from './EntityTable';
import Icon from './Icon';
import LineChart from './LineChart';
import SettingsPanel from './SettingsPanel';
import Sidebar from './Sidebar';
import StatCard from './StatCard';
import Topbar from './Topbar';
import {
  dateRanges,
  defaultHospitalSettings,
  diseaseData,
  initialAmbulances,
  initialAppointments,
  initialBilling,
  initialDoctors,
  initialPatients,
  initialRecords,
  initialRooms,
  initialStaff,
  statCards,
  surveyData
} from '@/lib/data';

function shiftNumber(value, selectedRange) {
  const rangeIndex = dateRanges.indexOf(selectedRange);
  return Math.max(2, value + rangeIndex * 4 + (rangeIndex === 2 ? -2 : 0));
}

function adaptSurvey(data, selectedRange) {
  return data.map((item, index) => ({
    ...item,
    newPatients: shiftNumber(item.newPatients + (index % 2 === 0 ? 2 : -1), selectedRange),
    oldPatients: shiftNumber(item.oldPatients + (index % 3 === 0 ? -2 : 2), selectedRange)
  }));
}

function adaptDiseases(data, selectedRange) {
  const rangeIndex = dateRanges.indexOf(selectedRange);
  return data.map((item, index) => ({
    ...item,
    cold: Math.max(1, item.cold + rangeIndex * 2 + (index % 2 ? 1 : -1)),
    allergies: Math.max(1, item.allergies + rangeIndex * 3),
    headache: Math.max(1, item.headache + rangeIndex + (index % 3 === 0 ? 2 : 0))
  }));
}

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'NA';
}

function formatDisplayDate(value) {
  if (!value) return 'No date';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

function compactText(values) {
  return values
    .filter((value) => value !== undefined && value !== null && String(value).trim() !== '')
    .map((value) => String(value).trim())
    .join(' • ');
}

function nextId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function useStoredState(key, initialValue) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored) setValue(JSON.parse(stored));
    } catch {
      // Ignore localStorage errors so the dashboard still works in restricted browsers.
    }
  }, [key]);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore localStorage errors so the dashboard still works in restricted browsers.
    }
  }, [key, value]);

  return [value, setValue];
}

function decorateRecord(section, record) {
  if (section === 'Doctors') {
    return {
      ...record,
      avatar: record.avatar || initials(record.name),
      color: record.color || 'linear-gradient(135deg, #06b6d4, #0f766e)'
    };
  }

  if (section === 'Patients') {
    return {
      ...record,
      avatar: record.avatar || initials(record.name),
      color: record.color || 'linear-gradient(135deg, #5468ff, #17c4b2)'
    };
  }

  if (section === 'Staff') {
    return {
      ...record,
      avatar: record.avatar || initials(record.name),
      color: record.color || 'linear-gradient(135deg, #f97316, #6366f1)'
    };
  }

  return record;
}

export default function Dashboard() {
  const [appointments, setAppointments] = useStoredState('icarepro.appointments', initialAppointments);
  const [doctorsData, setDoctorsData] = useStoredState('icarepro.doctors', initialDoctors);
  const [staffData, setStaffData] = useStoredState('icarepro.staff', initialStaff);
  const [patientsData, setPatientsData] = useStoredState('icarepro.patients', initialPatients);
  const [roomsData, setRoomsData] = useStoredState('icarepro.rooms', initialRooms);
  const [billingData, setBillingData] = useStoredState('icarepro.billing', initialBilling);
  const [recordsData, setRecordsData] = useStoredState('icarepro.records', initialRecords);
  const [ambulancesData, setAmbulancesData] = useStoredState('icarepro.ambulances', initialAmbulances);
  const [hospitalSettings, setHospitalSettings] = useStoredState('icarepro.settings', defaultHospitalSettings);
  const [search, setSearch] = useState('');
  const [moduleSearch, setModuleSearch] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [entityModal, setEntityModal] = useState({ open: false, section: '', item: null });
  const [selectedRange, setSelectedRange] = useState(defaultHospitalSettings.defaultDateRange);
  const [darkMode, setDarkMode] = useStoredState('icarepro.darkMode', false);
  const [readNotificationIds, setReadNotificationIds] = useStoredState('icarepro.readNotifications', []);

  useEffect(() => {
    if (hospitalSettings.defaultDateRange) setSelectedRange(hospitalSettings.defaultDateRange);
  }, [hospitalSettings.defaultDateRange]);

  const doctorNames = useMemo(() => doctorsData.map((doctor) => doctor.name), [doctorsData]);
  const patientNames = useMemo(() => patientsData.map((patient) => patient.name), [patientsData]);

  const moduleConfig = useMemo(() => ({
    Doctors: {
      title: 'Doctors',
      subtitle: 'Manage doctors, availability, specialties and contact details.',
      icon: 'doctor',
      items: doctorsData,
      setItems: setDoctorsData,
      fields: [
        { name: 'name', label: 'Doctor name', required: true, placeholder: 'Dr. Jane Smith' },
        { name: 'specialty', label: 'Specialty', required: true, placeholder: 'Cardiology' },
        { name: 'credential', label: 'Credential', required: true, placeholder: 'MBBS, MD' },
        { name: 'phone', label: 'Phone', required: true, placeholder: '+1 555 0100' },
        { name: 'status', label: 'Status', type: 'select', options: ['Available', 'Absent'], required: true }
      ],
      columns: [
        { name: 'name', label: 'Doctor' },
        { name: 'specialty', label: 'Specialty' },
        { name: 'phone', label: 'Phone' },
        { name: 'status', label: 'Status' }
      ]
    },
    Staff: {
      title: 'Staff',
      subtitle: 'Manage hospital staff, roles, departments and duty status.',
      icon: 'staff',
      items: staffData,
      setItems: setStaffData,
      fields: [
        { name: 'name', label: 'Staff name', required: true, placeholder: 'Full name' },
        { name: 'role', label: 'Role', required: true, placeholder: 'Nurse' },
        { name: 'department', label: 'Department', required: true, placeholder: 'Emergency' },
        { name: 'phone', label: 'Phone', required: true, placeholder: '+1 555 0200' },
        { name: 'status', label: 'Status', type: 'select', options: ['On Duty', 'Off Duty'], required: true }
      ],
      columns: [
        { name: 'name', label: 'Staff' },
        { name: 'role', label: 'Role' },
        { name: 'department', label: 'Department' },
        { name: 'phone', label: 'Phone' },
        { name: 'status', label: 'Status' }
      ]
    },
    Patients: {
      title: 'Patients',
      subtitle: 'Manage patient profiles, diseases and admission status.',
      icon: 'patients',
      items: patientsData,
      setItems: setPatientsData,
      fields: [
        { name: 'name', label: 'Patient name', required: true, placeholder: 'Full name' },
        { name: 'age', label: 'Age', type: 'number', required: true, placeholder: '35' },
        { name: 'gender', label: 'Gender', type: 'select', options: ['Female', 'Male', 'Other'], required: true },
        { name: 'phone', label: 'Phone', required: true, placeholder: '+1 555 0300' },
        { name: 'disease', label: 'Disease', required: true, placeholder: 'Fever' },
        { name: 'status', label: 'Status', type: 'select', options: ['Admitted', 'Outpatient', 'Discharged'], required: true }
      ],
      columns: [
        { name: 'name', label: 'Patient' },
        { name: 'age', label: 'Age' },
        { name: 'gender', label: 'Gender' },
        { name: 'disease', label: 'Disease' },
        { name: 'status', label: 'Status' }
      ]
    },
    'Room Allotment': {
      title: 'Room Allotment',
      subtitle: 'Assign patients and doctors to available hospital rooms.',
      icon: 'rooms',
      items: roomsData,
      setItems: setRoomsData,
      fields: [
        { name: 'roomNo', label: 'Room number', required: true, placeholder: 'A-101' },
        { name: 'type', label: 'Room type', type: 'select', options: ['ICU', 'General', 'Private', 'Operation'], required: true },
        { name: 'patient', label: 'Patient', type: 'select', options: ['', ...patientNames] },
        { name: 'doctor', label: 'Doctor', type: 'select', options: ['', ...doctorNames] },
        { name: 'admissionDate', label: 'Admission date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['Available', 'Occupied', 'Maintenance'], required: true }
      ],
      columns: [
        { name: 'roomNo', label: 'Room' },
        { name: 'type', label: 'Type' },
        { name: 'patient', label: 'Patient' },
        { name: 'doctor', label: 'Doctor' },
        { name: 'admissionDate', label: 'Admission', type: 'date' },
        { name: 'status', label: 'Status' }
      ]
    },
    Billing: {
      title: 'Billing',
      subtitle: 'Create invoices, track services, dates, amounts and payment status.',
      icon: 'billing',
      items: billingData,
      setItems: setBillingData,
      fields: [
        { name: 'invoiceNo', label: 'Invoice number', required: true, placeholder: 'INV-1004' },
        { name: 'patient', label: 'Patient', type: 'select', options: patientNames.length ? patientNames : [''], required: true },
        { name: 'service', label: 'Service', required: true, placeholder: 'Consultation' },
        { name: 'amount', label: 'Amount', type: 'number', required: true, placeholder: '250' },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'status', label: 'Status', type: 'select', options: ['Paid', 'Pending', 'Due'], required: true }
      ],
      columns: [
        { name: 'invoiceNo', label: 'Invoice' },
        { name: 'patient', label: 'Patient' },
        { name: 'service', label: 'Service' },
        { name: 'amount', label: 'Amount', format: 'currency' },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'status', label: 'Status' }
      ]
    },
    Records: {
      title: 'Records',
      subtitle: 'View and manage medical records, diagnoses and case status.',
      icon: 'records',
      items: recordsData,
      setItems: setRecordsData,
      fields: [
        { name: 'recordNo', label: 'Record number', required: true, placeholder: 'MR-9004' },
        { name: 'patient', label: 'Patient', type: 'select', options: patientNames.length ? patientNames : [''], required: true },
        { name: 'doctor', label: 'Doctor', type: 'select', options: doctorNames.length ? doctorNames : [''], required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'status', label: 'Status', type: 'select', options: ['Open', 'Closed'], required: true },
        { name: 'diagnosis', label: 'Diagnosis', type: 'textarea', fullWidth: true, required: true, placeholder: 'Diagnosis notes' }
      ],
      columns: [
        { name: 'recordNo', label: 'Record' },
        { name: 'patient', label: 'Patient' },
        { name: 'doctor', label: 'Doctor' },
        { name: 'diagnosis', label: 'Diagnosis' },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'status', label: 'Status' }
      ]
    },
    Ambulance: {
      title: 'Ambulance',
      subtitle: 'Track ambulance vehicles, drivers, locations and availability.',
      icon: 'ambulance',
      items: ambulancesData,
      setItems: setAmbulancesData,
      fields: [
        { name: 'vehicleNo', label: 'Vehicle number', required: true, placeholder: 'AMB-04' },
        { name: 'driver', label: 'Driver', required: true, placeholder: 'Driver name' },
        { name: 'phone', label: 'Phone', required: true, placeholder: '+1 555 0700' },
        { name: 'location', label: 'Location', required: true, placeholder: 'Emergency Bay' },
        { name: 'status', label: 'Status', type: 'select', options: ['Available', 'On Trip', 'Maintenance'], required: true }
      ],
      columns: [
        { name: 'vehicleNo', label: 'Vehicle' },
        { name: 'driver', label: 'Driver' },
        { name: 'phone', label: 'Phone' },
        { name: 'location', label: 'Location' },
        { name: 'status', label: 'Status' }
      ]
    }
  }), [ambulancesData, billingData, doctorNames, doctorsData, patientNames, patientsData, recordsData, roomsData, staffData]);

  const filteredAppointments = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return appointments;
    return appointments.filter((appointment) => (
      appointment.doctor.toLowerCase().includes(query)
      || appointment.patient.toLowerCase().includes(query)
      || appointment.diseases.toLowerCase().includes(query)
    ));
  }, [appointments, search]);

  const globalSearchResults = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    if (!query) return [];

    const appointmentEntries = appointments.map((appointment) => ({
      id: `appointment-${appointment.id}`,
      section: 'Appointments',
      icon: 'calendar',
      label: appointment.patient,
      searchTerm: appointment.patient,
      description: compactText([appointment.doctor, appointment.diseases, formatDisplayDate(appointment.date)]),
      searchableText: compactText([appointment.patient, appointment.doctor, appointment.diseases, appointment.date])
    }));

    const moduleEntries = Object.entries(moduleConfig).flatMap(([section, config]) => (
      config.items.map((item) => {
        const primaryColumn = config.columns[0];
        const label = String(
          item.name
          || item.patient
          || item.invoiceNo
          || item.roomNo
          || item.recordNo
          || item.vehicleNo
          || item[primaryColumn?.name]
          || config.title
        );
        const description = compactText(
          config.columns
            .slice(1, 4)
            .map((column) => column.type === 'date' ? formatDisplayDate(item[column.name]) : item[column.name])
        ) || config.subtitle;

        return {
          id: `${section}-${item.id}`,
          section,
          icon: config.icon,
          label,
          searchTerm: label,
          description,
          searchableText: compactText(Object.values(item))
        };
      })
    ));

    return [...appointmentEntries, ...moduleEntries]
      .filter((entry) => entry.searchableText.toLowerCase().includes(query))
      .slice(0, 8);
  }, [appointments, globalSearch, moduleConfig]);

  const notificationItems = useMemo(() => {
    const readIds = new Set(readNotificationIds);
    const openRecords = recordsData
      .filter((record) => record.status === 'Open')
      .map((record) => ({
        id: `record-${record.id}`,
        icon: 'records',
        title: `${record.recordNo} is still open`,
        body: compactText([record.patient, record.doctor, record.diagnosis]),
        section: 'Records',
        searchTerm: record.recordNo
      }));

    const appointmentReminders = appointments.map((appointment) => ({
      id: `appointment-${appointment.id}`,
      icon: 'calendar',
      title: `${appointment.patient} has an appointment`,
      body: compactText([appointment.doctor, appointment.diseases, formatDisplayDate(appointment.date)]),
      section: 'Appointments',
      searchTerm: appointment.patient
    }));

    return [...openRecords, ...appointmentReminders]
      .map((item) => ({ ...item, read: readIds.has(item.id) }))
      .slice(0, 8);
  }, [appointments, readNotificationIds, recordsData]);

  const unreadNotificationCount = notificationItems.filter((item) => !item.read).length;

  const reportSurvey = useMemo(() => adaptSurvey(surveyData, selectedRange), [selectedRange]);
  const reportDiseases = useMemo(() => adaptDiseases(diseaseData, selectedRange), [selectedRange]);

  function navigateToSection(section, query = '') {
    setActiveNav(section);
    setSearchOpen(false);
    setNotificationsOpen(false);
    setSearch('');
    setModuleSearch('');

    if (section === 'Appointments') {
      setSearch(query);
    } else if (moduleConfig[section]) {
      setModuleSearch(query);
    }
  }

  function handleGlobalSearchSubmit() {
    if (globalSearchResults.length > 0) {
      handleGlobalSearchResultSelect(globalSearchResults[0]);
      return;
    }

    setSearchOpen(true);
  }

  function handleGlobalSearchResultSelect(result) {
    setGlobalSearch(result.searchTerm);
    navigateToSection(result.section, result.searchTerm);
  }

  function handleNotificationClick(item) {
    setReadNotificationIds((current) => Array.from(new Set([...current, item.id])));
    navigateToSection(item.section, item.searchTerm);
  }

  function markAllNotificationsRead() {
    setReadNotificationIds((current) => Array.from(new Set([...current, ...notificationItems.map((item) => item.id)])));
  }

  function openCreateModal() {
    setActiveNav('Appointments');
    setEditingAppointment(null);
    setModalOpen(true);
  }

  function openEditModal(appointment) {
    setActiveNav('Appointments');
    setEditingAppointment(appointment);
    setModalOpen(true);
  }

  function handleSaveAppointment(appointment) {
    if (appointment.id) {
      setAppointments((current) => current.map((item) => (item.id === appointment.id ? appointment : item)));
    } else {
      setAppointments((current) => [
        ...current,
        {
          ...appointment,
          id: nextId()
        }
      ]);
    }
    setModalOpen(false);
    setEditingAppointment(null);
  }

  function handleDeleteAppointment(id) {
    if (typeof window !== 'undefined' && !window.confirm('Delete this appointment?')) return;
    setAppointments((current) => current.filter((appointment) => appointment.id !== id));
  }

  function openAddForSection(section) {
    if (section === 'Appointments') {
      openCreateModal();
      return;
    }

    if (!moduleConfig[section]) return;
    setActiveNav(section);
    setEntityModal({ open: true, section, item: null });
  }

  function openEditForSection(section, item) {
    setActiveNav(section);
    setEntityModal({ open: true, section, item });
  }

  function closeEntityModal() {
    setEntityModal({ open: false, section: '', item: null });
  }

  function saveEntity(section, item) {
    const config = moduleConfig[section];
    if (!config) return;

    const saved = decorateRecord(section, {
      ...item,
      id: item.id || nextId()
    });

    config.setItems((current) => (
      item.id
        ? current.map((record) => (record.id === item.id ? saved : record))
        : [...current, saved]
    ));
    closeEntityModal();
  }

  function deleteEntity(section, id) {
    const config = moduleConfig[section];
    if (!config) return;
    if (typeof window !== 'undefined' && !window.confirm(`Delete this ${section.toLowerCase()} record?`)) return;
    config.setItems((current) => current.filter((record) => record.id !== id));
  }

  function resetDemoData() {
    if (typeof window !== 'undefined' && !window.confirm('Reset all local demo data?')) return;
    setAppointments(initialAppointments);
    setDoctorsData(initialDoctors);
    setStaffData(initialStaff);
    setPatientsData(initialPatients);
    setRoomsData(initialRooms);
    setBillingData(initialBilling);
    setRecordsData(initialRecords);
    setAmbulancesData(initialAmbulances);
    setHospitalSettings(defaultHospitalSettings);
    setSearch('');
    setModuleSearch('');
    setGlobalSearch('');
    setReadNotificationIds([]);
  }

  function renderDashboardHome() {
    return (
      <>
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 d-md-none">
          <div>
            <p className="text-secondary small fw-bold mb-0">Good morning</p>
            <h1 className="fs-4 fw-bold mb-0">Hospital Dashboard</h1>
          </div>
          <button className="btn btn-primary fw-bold" type="button" onClick={openCreateModal}>Add Appointment</button>
        </div>

        <section className="row g-3 mb-3" aria-label="Key hospital metrics">
          {statCards.map((card) => (
            <div key={card.title} className="col-12 col-sm-6 col-xl-3">
              <StatCard item={card} />
            </div>
          ))}
        </section>

        <section className="row g-3 mb-3">
          <div className="col-12 col-xl-6">
            <article className="card-soft chart-card h-100">
              <div className="card-title-row">
                <div>
                  <h2>Hospital Survey</h2>
                  <div className="legend">
                    <span><span className="legend-dot" style={{ background: '#6574ff' }} />New Patients</span>
                    <span><span className="legend-dot" style={{ background: '#ff4e6a' }} />Old Patients</span>
                  </div>
                </div>
                <span className="badge rounded-pill text-bg-light border fw-bold px-3 py-2">{selectedRange}</span>
              </div>
              <LineChart data={reportSurvey} />
            </article>
          </div>
          <div className="col-12 col-xl-6">
            <article className="card-soft chart-card h-100">
              <div className="card-title-row">
                <div>
                  <h2>Common Diseases Report</h2>
                  <div className="legend">
                    <span><span className="legend-dot" style={{ background: '#1f5dff' }} />Colds and Flu</span>
                    <span><span className="legend-dot" style={{ background: '#6d73ff' }} />Allergies</span>
                    <span><span className="legend-dot" style={{ background: '#c7c3ff' }} />Headaches</span>
                  </div>
                </div>
                <span className="badge rounded-pill text-bg-light border fw-bold px-3 py-2">{selectedRange}</span>
              </div>
              <BarChart data={reportDiseases} />
            </article>
          </div>
        </section>

        <section className="row g-3">
          <div className="col-12 col-xl-8">
            <AppointmentsTable
              appointments={filteredAppointments}
              search={search}
              setSearch={setSearch}
              onAdd={openCreateModal}
              onEdit={openEditModal}
              onDelete={handleDeleteAppointment}
            />
          </div>
          <div className="col-12 col-xl-4">
            <DoctorsList doctors={doctorsData} onAddDoctor={() => openAddForSection('Doctors')} />
          </div>
        </section>
      </>
    );
  }

  function renderAppointmentsPage() {
    return (
      <section className="module-section">
        <div className="module-hero card-soft">
          <div className="module-icon"><Icon name="calendar" size={24} /></div>
          <div>
            <p className="text-secondary small fw-bold mb-1">Manage patient visits and assigned doctors.</p>
            <h1 className="module-title">Appointments</h1>
          </div>
          <div className="module-stats ms-auto">
            <span><strong>{appointments.length}</strong>Total</span>
            <span><strong>{filteredAppointments.length}</strong>Visible</span>
          </div>
        </div>

        <div className="mt-3">
          <AppointmentsTable
            appointments={filteredAppointments}
            search={search}
            setSearch={setSearch}
            onAdd={openCreateModal}
            onEdit={openEditModal}
            onDelete={handleDeleteAppointment}
          />
        </div>
      </section>
    );
  }

  function renderActiveContent() {
    if (activeNav === 'Dashboard') return renderDashboardHome();
    if (activeNav === 'Appointments') return renderAppointmentsPage();
    if (activeNav === 'Settings') {
      return (
        <SettingsPanel
          settings={hospitalSettings}
          setSettings={setHospitalSettings}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onResetDemoData={resetDemoData}
        />
      );
    }

    const config = moduleConfig[activeNav];
    if (!config) return renderDashboardHome();

    return (
      <EntityTable
        title={config.title}
        subtitle={config.subtitle}
        icon={config.icon}
        items={config.items}
        fields={config.fields}
        columns={config.columns}
        search={moduleSearch}
        setSearch={setModuleSearch}
        onAdd={() => openAddForSection(activeNav)}
        onEdit={(item) => openEditForSection(activeNav, item)}
        onDelete={(id) => deleteEntity(activeNav, id)}
      />
    );
  }

  const activeEntityConfig = entityModal.section ? moduleConfig[entityModal.section] : null;
  const modalTitle = {
    Doctors: 'Doctor',
    Staff: 'Staff member',
    Patients: 'Patient',
    'Room Allotment': 'Room allotment',
    Billing: 'Billing invoice',
    Records: 'Medical record',
    Ambulance: 'Ambulance'
  }[entityModal.section] || entityModal.section;
  const activeTitle = activeNav === 'Dashboard' ? `${hospitalSettings.hospitalName} Dashboard` : activeNav;

  return (
    <div className={`dashboard-shell ${darkMode ? 'dashboard-dark' : ''}`}>
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeNav={activeNav}
        onNavigate={(section) => navigateToSection(section)}
        onAdd={openAddForSection}
        onLogout={() => {
          signOut({ callbackUrl: '/login' });
        }}
        brandName={hospitalSettings.hospitalName}
      />

      <main className="main-content">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          selectedRange={selectedRange}
          setSelectedRange={setSelectedRange}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          title={activeTitle}
          adminName={hospitalSettings.adminName}
          globalSearch={globalSearch}
          setGlobalSearch={setGlobalSearch}
          searchOpen={searchOpen}
          setSearchOpen={setSearchOpen}
          searchResults={globalSearchResults}
          onSearchSubmit={handleGlobalSearchSubmit}
          onSearchResultSelect={handleGlobalSearchResultSelect}
          notificationItems={notificationItems}
          unreadNotificationCount={unreadNotificationCount}
          notificationsOpen={notificationsOpen}
          setNotificationsOpen={setNotificationsOpen}
          onNotificationClick={handleNotificationClick}
          onMarkNotificationsRead={markAllNotificationsRead}
        />

        <div className="content-pad">
          {renderActiveContent()}

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mt-3 text-secondary small fw-bold">
            <span>Active section: {activeNav}</span>
            <span className="d-inline-flex align-items-center gap-1"><Icon name="bell" size={14} /> {appointments.length} appointments • {recordsData.filter((record) => record.status === 'Open').length} open records</span>
          </div>
        </div>
      </main>

      <AppointmentModal
        open={modalOpen}
        editingAppointment={editingAppointment}
        doctors={doctorsData}
        onClose={() => {
          setModalOpen(false);
          setEditingAppointment(null);
        }}
        onSave={handleSaveAppointment}
      />

      {activeEntityConfig && (
        <EntityModal
          open={entityModal.open}
          title={modalTitle}
          fields={activeEntityConfig.fields}
          editingItem={entityModal.item}
          onClose={closeEntityModal}
          onSave={(item) => saveEntity(entityModal.section, item)}
        />
      )}
    </div>
  );
}
