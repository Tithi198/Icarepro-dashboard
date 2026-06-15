export const navItems = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'Appointments', icon: 'calendar', hasAdd: true },
  { label: 'Doctors', icon: 'doctor', hasAdd: true },
  { label: 'Staff', icon: 'staff', hasAdd: true },
  { label: 'Patients', icon: 'patients', hasAdd: true },
  { label: 'Room Allotment', icon: 'rooms', hasAdd: true },
  { label: 'Billing', icon: 'billing', hasAdd: true },
  { label: 'Records', icon: 'records', hasAdd: true },
  { label: 'Ambulance', icon: 'ambulance', hasAdd: true }
];

export const statCards = [
  {
    title: 'Appointments',
    value: '680.00',
    delta: '+12.4% this week',
    tone: 'red',
    icon: 'calendar',
    trend: [17, 24, 21, 31, 29, 39, 33, 45, 38, 35, 28, 30]
  },
  {
    title: 'Operations',
    value: '170.00',
    delta: '+8.1% this week',
    tone: 'orange',
    icon: 'operation',
    trend: [11, 14, 19, 16, 25, 20, 29, 23, 32, 27, 35, 28]
  },
  {
    title: 'New Patients',
    value: '280.00',
    delta: '+19.2% this week',
    tone: 'teal',
    icon: 'patients',
    trend: [10, 19, 16, 28, 17, 34, 23, 35, 29, 40, 27, 36]
  },
  {
    title: 'Earning',
    value: '$ 1286.00',
    delta: '+6.8% this week',
    tone: 'sky',
    icon: 'card',
    trend: [14, 19, 30, 22, 36, 27, 43, 24, 47, 33, 41, 26]
  }
];

export const surveyData = [
  { day: '10 Apr', newPatients: 22, oldPatients: 12 },
  { day: '11 Apr', newPatients: 12, oldPatients: 24 },
  { day: '12 Apr', newPatients: 24, oldPatients: 25 },
  { day: '13 Apr', newPatients: 14, oldPatients: 34 },
  { day: '14 Apr', newPatients: 18, oldPatients: 42 },
  { day: '15 Apr', newPatients: 12, oldPatients: 24 },
  { day: '16 Apr', newPatients: 14, oldPatients: 30 }
];

export const diseaseData = [
  { day: '10 Apr', cold: 13, allergies: 8, headache: 6 },
  { day: '11 Apr', cold: 15, allergies: 12, headache: 10 },
  { day: '12 Apr', cold: 24, allergies: 15, headache: 13 },
  { day: '13 Apr', cold: 18, allergies: 9, headache: 8 },
  { day: '14 Apr', cold: 12, allergies: 5, headache: 2 },
  { day: '15 Apr', cold: 20, allergies: 13, headache: 12 },
  { day: '16 Apr', cold: 24, allergies: 10, headache: 6 }
];

export const initialAppointments = [
  {
    id: 1,
    doctor: 'Dr. Allison Curtis',
    patient: 'Makenna Press',
    date: '2024-04-18',
    diseases: 'Allergies',
    avatar: 'AC',
    color: 'linear-gradient(135deg, #14b8a6, #0ea5e9)'
  },
  {
    id: 2,
    doctor: 'Dr. Zaire Herwitz',
    patient: 'Lincoln Lubin',
    date: '2024-04-21',
    diseases: 'Headaches',
    avatar: 'ZH',
    color: 'linear-gradient(135deg, #60a5fa, #f97316)'
  },
  {
    id: 3,
    doctor: 'Dr. Mavric Culha',
    patient: 'Tiana Bator',
    date: '2024-04-24',
    diseases: 'Allergies',
    avatar: 'MC',
    color: 'linear-gradient(135deg, #22c55e, #3b82f6)'
  },
  {
    id: 4,
    doctor: 'Dr. Diana Botos',
    patient: 'Paityn Lipshutz',
    date: '2024-04-26',
    diseases: 'Allergies',
    avatar: 'DB',
    color: 'linear-gradient(135deg, #111827, #94a3b8)'
  }
];

export const initialDoctors = [
  {
    id: 101,
    name: 'Dr. Ruben Bothman',
    credential: 'MS(Gen Surgery), FRCS(I), FRCS(D), DNB',
    specialty: 'General Surgery',
    phone: '+1 555 0110',
    status: 'Available',
    avatar: 'RB',
    color: 'linear-gradient(135deg, #06b6d4, #0f766e)'
  },
  {
    id: 102,
    name: 'Dr. Xioera GA',
    credential: 'MBBS, DCH, MD, DM (Neurology)',
    specialty: 'Neurology',
    phone: '+1 555 0111',
    status: 'Absent',
    avatar: 'XG',
    color: 'linear-gradient(135deg, #38bdf8, #fb923c)'
  },
  {
    id: 103,
    name: 'Dr. Anika Septimus',
    credential: 'MS(ENT), DLO, DA',
    specialty: 'ENT',
    phone: '+1 555 0112',
    status: 'Available',
    avatar: 'AS',
    color: 'linear-gradient(135deg, #6366f1, #ec4899)'
  },
  {
    id: 104,
    name: 'Dr. Jakob Passal',
    credential: 'MD, DM, FRCP (UK), FSCAI',
    specialty: 'Cardiology',
    phone: '+1 555 0113',
    status: 'Available',
    avatar: 'JP',
    color: 'linear-gradient(135deg, #0f172a, #14b8a6)'
  }
];

export const doctors = initialDoctors;

export const initialStaff = [
  { id: 201, name: 'Sofia Martin', role: 'Head Nurse', department: 'Emergency', phone: '+1 555 0201', status: 'On Duty' },
  { id: 202, name: 'Liam Brooks', role: 'Lab Technician', department: 'Pathology', phone: '+1 555 0202', status: 'On Duty' },
  { id: 203, name: 'Mia Foster', role: 'Receptionist', department: 'Front Desk', phone: '+1 555 0203', status: 'Off Duty' }
];

export const initialPatients = [
  { id: 301, name: 'Makenna Press', age: '36', gender: 'Female', phone: '+1 555 0301', disease: 'Allergies', status: 'Admitted' },
  { id: 302, name: 'Lincoln Lubin', age: '44', gender: 'Male', phone: '+1 555 0302', disease: 'Headaches', status: 'Outpatient' },
  { id: 303, name: 'Tiana Bator', age: '28', gender: 'Female', phone: '+1 555 0303', disease: 'Fever', status: 'Discharged' }
];

export const initialRooms = [
  { id: 401, roomNo: 'A-101', type: 'ICU', patient: 'Makenna Press', doctor: 'Dr. Ruben Bothman', admissionDate: '2024-04-18', status: 'Occupied' },
  { id: 402, roomNo: 'B-204', type: 'General', patient: 'Tiana Bator', doctor: 'Dr. Anika Septimus', admissionDate: '2024-04-20', status: 'Occupied' },
  { id: 403, roomNo: 'C-310', type: 'Private', patient: '', doctor: '', admissionDate: '', status: 'Available' }
];

export const initialBilling = [
  { id: 501, invoiceNo: 'INV-1001', patient: 'Makenna Press', service: 'Consultation + Lab', amount: '320', date: '2024-04-18', status: 'Paid' },
  { id: 502, invoiceNo: 'INV-1002', patient: 'Lincoln Lubin', service: 'Neurology Visit', amount: '180', date: '2024-04-21', status: 'Pending' },
  { id: 503, invoiceNo: 'INV-1003', patient: 'Tiana Bator', service: 'Room + Medication', amount: '640', date: '2024-04-24', status: 'Due' }
];

export const initialRecords = [
  { id: 601, recordNo: 'MR-9001', patient: 'Makenna Press', doctor: 'Dr. Ruben Bothman', diagnosis: 'Seasonal allergies', date: '2024-04-18', status: 'Open' },
  { id: 602, recordNo: 'MR-9002', patient: 'Lincoln Lubin', doctor: 'Dr. Xioera GA', diagnosis: 'Migraine review', date: '2024-04-21', status: 'Open' },
  { id: 603, recordNo: 'MR-9003', patient: 'Tiana Bator', doctor: 'Dr. Anika Septimus', diagnosis: 'Fever follow-up', date: '2024-04-24', status: 'Closed' }
];

export const initialAmbulances = [
  { id: 701, vehicleNo: 'AMB-01', driver: 'Ethan Shaw', phone: '+1 555 0701', location: 'Main Gate', status: 'Available' },
  { id: 702, vehicleNo: 'AMB-02', driver: 'Noah Reed', phone: '+1 555 0702', location: 'Emergency Bay', status: 'On Trip' },
  { id: 703, vehicleNo: 'AMB-03', driver: 'Ava Quinn', phone: '+1 555 0703', location: 'Maintenance', status: 'Maintenance' }
];

export const availableDiseases = ['Allergies', 'Headaches', 'Cold & Flu', 'Fever', 'Follow-up'];
export const dateRanges = ['10 - 16 Apr 2024', '17 - 23 Apr 2024', '24 - 30 Apr 2024'];

export const defaultHospitalSettings = {
  hospitalName: 'ICarePro',
  adminName: 'Noah Arthur',
  adminEmail: 'admin@icarepro.local',
  phone: '+1 555 0000',
  address: 'Central Medical Road',
  defaultDateRange: dateRanges[0]
};
