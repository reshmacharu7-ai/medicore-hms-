/* ================================================================
   MEDICORE HMS — MOCK DATABASE ENGINE
   Full frontend simulation with localStorage persistence
   ================================================================ */

// ── Mock Users / Auth Accounts ──
const MOCK_USERS = [
  { id: 'u1', email: 'admin@medicore.com',       password: 'admin123',     full_name: 'Dr. Priya Sharma',    role: 'admin',         avatar: '👑', department: 'Administration' },
  { id: 'u2', email: 'doctor@medicore.com',      password: 'doctor123',    full_name: 'Dr. Ananya Krishnan', role: 'doctor',        avatar: '👨‍⚕️', department: 'Cardiology' },
  { id: 'u3', email: 'reception@medicore.com',   password: 'reception123', full_name: 'Meera Pillai',        role: 'receptionist',  avatar: '🏥', department: 'Front Desk' },
  { id: 'u4', email: 'patient@medicore.com',     password: 'patient123',   full_name: 'Arjun Sharma',        role: 'patient',       avatar: '🧑', department: null },
  { id: 'u5', email: 'nurse@medicore.com',       password: 'nurse123',     full_name: 'Lakshmi Menon',       role: 'nurse',         avatar: '💉', department: 'General Ward' },
];

// ── Seed Mock Data ──
const SEED_DATA = {
  patients: [
    { id: 'p1',  name: 'Arjun Sharma',      age: 34, gender: 'male',   blood_group: 'A+',  phone: '+91-9876543210', email: 'arjun.sharma@gmail.com',      address: '12, MG Road, Bangalore', status: 'active',     registered_date: '2024-01-15', medical_history: 'Hypertension',        allergies: 'Penicillin',   emergency_contact: '+91-9876543211' },
    { id: 'p2',  name: 'Priya Nair',        age: 28, gender: 'female', blood_group: 'O+',  phone: '+91-9845123456', email: 'priya.nair@gmail.com',         address: '45, Anna Salai, Chennai',  status: 'active',     registered_date: '2024-02-10', medical_history: 'Diabetes Type 2',     allergies: 'None',         emergency_contact: '+91-9845123457' },
    { id: 'p3',  name: 'Ravi Kumar',        age: 52, gender: 'male',   blood_group: 'B+',  phone: '+91-9731234567', email: 'ravi.kumar@hotmail.com',       address: '78, Jubilee Hills, Hyd',   status: 'admitted',   registered_date: '2024-03-05', medical_history: 'Cardiac Issues',      allergies: 'Aspirin',      emergency_contact: '+91-9731234568' },
    { id: 'p4',  name: 'Meena Pillai',      age: 45, gender: 'female', blood_group: 'AB-', phone: '+91-9652345678', email: 'meena.pillai@yahoo.com',       address: '23, Park Street, Kolkata', status: 'discharged', registered_date: '2024-01-28', medical_history: 'Arthritis',           allergies: 'Sulfa drugs',  emergency_contact: '+91-9652345679' },
    { id: 'p5',  name: 'Suresh Reddy',      age: 61, gender: 'male',   blood_group: 'O-',  phone: '+91-9543456789', email: 'suresh.reddy@gmail.com',       address: '56, Banjara Hills, Hyd',   status: 'active',     registered_date: '2024-04-12', medical_history: 'Asthma',              allergies: 'None',         emergency_contact: '+91-9543456790' },
    { id: 'p6',  name: 'Kavitha Devi',      age: 38, gender: 'female', blood_group: 'A-',  phone: '+91-9434567890', email: 'kavitha.devi@gmail.com',       address: '90, Koramangala, Blr',     status: 'active',     registered_date: '2024-05-01', medical_history: 'None',                allergies: 'None',         emergency_contact: '+91-9434567891' },
    { id: 'p7',  name: 'Mohan Das',         age: 22, gender: 'male',   blood_group: 'B-',  phone: '+91-9325678901', email: 'mohan.das@gmail.com',          address: '34, Salt Lake, Kolkata',   status: 'active',     registered_date: '2024-05-15', medical_history: 'Allergy',             allergies: 'Dust, pollen', emergency_contact: '+91-9325678902' },
    { id: 'p8',  name: 'Lakshmi Menon',     age: 55, gender: 'female', blood_group: 'O+',  phone: '+91-9216789012', email: 'lakshmi.menon@gmail.com',      address: '67, Ernakulam, Kerala',    status: 'admitted',   registered_date: '2024-06-01', medical_history: 'Post-surgery',        allergies: 'Latex',        emergency_contact: '+91-9216789013' },
    { id: 'p9',  name: 'Rajesh Patel',      age: 40, gender: 'male',   blood_group: 'AB+', phone: '+91-9107890123', email: 'rajesh.patel@gmail.com',       address: '89, CG Road, Ahmedabad',   status: 'active',     registered_date: '2024-06-15', medical_history: 'Hypertension',        allergies: 'None',         emergency_contact: '+91-9107890124' },
    { id: 'p10', name: 'Sunita Verma',      age: 33, gender: 'female', blood_group: 'A+',  phone: '+91-9098901234', email: 'sunita.verma@gmail.com',       address: '12, Connaught Place, Delhi',status: 'active',    registered_date: '2024-07-01', medical_history: 'Thyroid',             allergies: 'Ibuprofen',    emergency_contact: '+91-9098901235' },
    { id: 'p11', name: 'Deepak Sharma',     age: 47, gender: 'male',   blood_group: 'B+',  phone: '+91-8989012345', email: 'deepak.sharma@gmail.com',      address: '45, Nariman Point, Mumbai', status: 'emergency', registered_date: '2024-07-20', medical_history: 'Cardiac Arrest',      allergies: 'None',         emergency_contact: '+91-8989012346' },
    { id: 'p12', name: 'Anita Gupta',       age: 29, gender: 'female', blood_group: 'O-',  phone: '+91-8880123456', email: 'anita.gupta@gmail.com',        address: '78, Lajpat Nagar, Delhi',  status: 'active',     registered_date: '2024-08-01', medical_history: 'Migraine',            allergies: 'None',         emergency_contact: '+91-8880123457' },
  ],

  doctors: [
    { id: 'd1', name: 'Dr. Ananya Krishnan', specialization: 'Cardiologist',     department: 'Cardiology',    phone: '+91-9876500001', email: 'ananya@medicore.com',  availability: 'available', experience_years: 12, fee: 800,  qualification: 'MBBS, MD (Cardiology)',    rating: 4.9 },
    { id: 'd2', name: 'Dr. Rajesh Iyer',     specialization: 'Neurologist',      department: 'Neurology',     phone: '+91-9876500002', email: 'rajesh@medicore.com',   availability: 'available', experience_years: 15, fee: 1000, qualification: 'MBBS, DM (Neurology)',     rating: 4.8 },
    { id: 'd3', name: 'Dr. Smitha George',   specialization: 'Pediatrician',     department: 'Pediatrics',    phone: '+91-9876500003', email: 'smitha@medicore.com',   availability: 'on-leave',  experience_years: 8,  fee: 600,  qualification: 'MBBS, MD (Pediatrics)',    rating: 4.7 },
    { id: 'd4', name: 'Dr. Vikram Rao',      specialization: 'Orthopedic',       department: 'Orthopedics',   phone: '+91-9876500004', email: 'vikram@medicore.com',   availability: 'available', experience_years: 20, fee: 900,  qualification: 'MBBS, MS (Orthopedics)',   rating: 4.9 },
    { id: 'd5', name: 'Dr. Deepa Nambiar',   specialization: 'Dermatologist',    department: 'Dermatology',   phone: '+91-9876500005', email: 'deepa@medicore.com',    availability: 'available', experience_years: 10, fee: 700,  qualification: 'MBBS, MD (Dermatology)',   rating: 4.6 },
    { id: 'd6', name: 'Dr. Arun Menon',      specialization: 'General Physician',department: 'General',       phone: '+91-9876500006', email: 'arun@medicore.com',     availability: 'busy',      experience_years: 6,  fee: 500,  qualification: 'MBBS, MD (General)',       rating: 4.5 },
    { id: 'd7', name: 'Dr. Pooja Bhat',      specialization: 'Gynecologist',     department: 'Gynecology',    phone: '+91-9876500007', email: 'pooja@medicore.com',    availability: 'available', experience_years: 11, fee: 750,  qualification: 'MBBS, MS (Obs & Gynae)',   rating: 4.8 },
    { id: 'd8', name: 'Dr. Kiran Kumar',     specialization: 'Oncologist',       department: 'Oncology',      phone: '+91-9876500008', email: 'kiran@medicore.com',    availability: 'available', experience_years: 18, fee: 1200, qualification: 'MBBS, DM (Oncology)',      rating: 4.9 },
  ],

  appointments: [
    { id: 'a1',  patient_name: 'Arjun Sharma',    patient_id: 'p1',  doctor_name: 'Dr. Ananya Krishnan', doctor_id: 'd1', date: '2026-04-21', time: '09:00', type: 'consultation', status: 'confirmed', notes: 'Regular BP checkup' },
    { id: 'a2',  patient_name: 'Priya Nair',       patient_id: 'p2',  doctor_name: 'Dr. Rajesh Iyer',     doctor_id: 'd2', date: '2026-04-21', time: '10:30', type: 'follow-up',    status: 'completed', notes: 'Post MRI review' },
    { id: 'a3',  patient_name: 'Ravi Kumar',        patient_id: 'p3',  doctor_name: 'Dr. Vikram Rao',      doctor_id: 'd4', date: '2026-04-21', time: '11:00', type: 'emergency',    status: 'confirmed', notes: 'Chest pain reported' },
    { id: 'a4',  patient_name: 'Meena Pillai',      patient_id: 'p4',  doctor_name: 'Dr. Deepa Nambiar',   doctor_id: 'd5', date: '2026-04-22', time: '14:00', type: 'consultation', status: 'pending',   notes: 'Skin rash examination' },
    { id: 'a5',  patient_name: 'Suresh Reddy',      patient_id: 'p5',  doctor_name: 'Dr. Arun Menon',      doctor_id: 'd6', date: '2026-04-22', time: '15:30', type: 'follow-up',    status: 'pending',   notes: 'Asthma medication review' },
    { id: 'a6',  patient_name: 'Kavitha Devi',      patient_id: 'p6',  doctor_name: 'Dr. Smitha George',   doctor_id: 'd3', date: '2026-04-23', time: '09:30', type: 'consultation', status: 'pending',   notes: 'Pediatric checkup for child' },
    { id: 'a7',  patient_name: 'Mohan Das',          patient_id: 'p7',  doctor_name: 'Dr. Pooja Bhat',      doctor_id: 'd7', date: '2026-04-23', time: '11:00', type: 'checkup',      status: 'confirmed', notes: '' },
    { id: 'a8',  patient_name: 'Lakshmi Menon',      patient_id: 'p8',  doctor_name: 'Dr. Ananya Krishnan', doctor_id: 'd1', date: '2026-04-24', time: '10:00', type: 'follow-up',    status: 'pending',   notes: 'Post-op cardiac review' },
    { id: 'a9',  patient_name: 'Rajesh Patel',       patient_id: 'p9',  doctor_name: 'Dr. Vikram Rao',      doctor_id: 'd4', date: '2026-04-20', time: '09:00', type: 'surgery',      status: 'completed', notes: 'Knee replacement pre-op' },
    { id: 'a10', patient_name: 'Sunita Verma',       patient_id: 'p10', doctor_name: 'Dr. Arun Menon',      doctor_id: 'd6', date: '2026-04-19', time: '16:00', type: 'consultation', status: 'cancelled', notes: 'Patient rescheduled' },
    { id: 'a11', patient_name: 'Anita Gupta',        patient_id: 'p12', doctor_name: 'Dr. Rajesh Iyer',     doctor_id: 'd2', date: '2026-04-25', time: '14:30', type: 'consultation', status: 'pending',   notes: 'Recurring headaches' },
  ],

  beds: [
    ...Array.from({length:6}, (_,i) => ({ id:`b-icu-${i+1}`, bed_number:`ICU-0${i+1}`, ward:'ICU',       status: ['available','occupied','available','cleaning','available','occupied'][i], daily_charge: 3000, patient_name: [null,'Ravi Kumar',null,null,null,'Deepak Sharma'][i], admitted_date: [null,'2024-03-05',null,null,null,'2024-07-20'][i] })),
    ...Array.from({length:12}, (_,i) => ({ id:`b-gen-${i+1}`, bed_number:`GEN-${String(i+1).padStart(2,'0')}`, ward:'General',   status: ['available','available','occupied','available','cleaning','occupied','available','available','occupied','available','available','available'][i], daily_charge: 1000, patient_name: [null,null,'Lakshmi Menon',null,null,'Arjun Sharma',null,null,'Priya Nair',null,null,null][i], admitted_date: [null,null,'2024-06-01',null,null,'2024-01-15',null,null,'2024-02-10',null,null,null][i] })),
    ...Array.from({length:6}, (_,i) => ({ id:`b-emr-${i+1}`, bed_number:`EMR-0${i+1}`, ward:'Emergency',  status: ['occupied','available','occupied','available','cleaning','available'][i], daily_charge: 2000, patient_name: ['Deepak Sharma',null,'Mohan Das',null,null,null][i], admitted_date: ['2024-07-20',null,'2024-05-15',null,null,null][i] })),
    ...Array.from({length:3}, (_,i) => ({ id:`b-pri-${i+1}`, bed_number:`PRI-0${i+1}`, ward:'Private',    status: ['available','occupied','available'][i], daily_charge: 5000, patient_name: [null,'Sunita Verma',null][i], admitted_date: [null,'2024-07-01',null][i] })),
    ...Array.from({length:3}, (_,i) => ({ id:`b-ped-${i+1}`, bed_number:`PED-0${i+1}`, ward:'Pediatric',  status: ['available','occupied','available'][i], daily_charge: 1500, patient_name: [null,'Kavitha Devi',null][i], admitted_date: [null,'2024-05-01',null][i] })),
  ],

  billing: [
    { id: 'bill1', patient_name: 'Arjun Sharma',   patient_id: 'p1',  doctor_name: 'Dr. Ananya Krishnan', doctor_id: 'd1', doctor_fee: 800,  bed_charges: 3000, medicine_charges: 450,  other_charges: 200, total_amount: 4450, status: 'paid',    bill_date: '2026-03-10', payment_method: 'card' },
    { id: 'bill2', patient_name: 'Priya Nair',      patient_id: 'p2',  doctor_name: 'Dr. Rajesh Iyer',     doctor_id: 'd2', doctor_fee: 1000, bed_charges: 2000, medicine_charges: 750,  other_charges: 0,   total_amount: 3750, status: 'pending', bill_date: '2026-03-15', payment_method: null },
    { id: 'bill3', patient_name: 'Ravi Kumar',       patient_id: 'p3',  doctor_name: 'Dr. Vikram Rao',      doctor_id: 'd4', doctor_fee: 900,  bed_charges: 6000, medicine_charges: 1200, other_charges: 500, total_amount: 8600, status: 'partial', bill_date: '2026-03-12', payment_method: 'cash' },
    { id: 'bill4', patient_name: 'Meena Pillai',     patient_id: 'p4',  doctor_name: 'Dr. Deepa Nambiar',   doctor_id: 'd5', doctor_fee: 700,  bed_charges: 0,    medicine_charges: 320,  other_charges: 0,   total_amount: 1020, status: 'paid',    bill_date: '2026-03-08', payment_method: 'upi' },
    { id: 'bill5', patient_name: 'Suresh Reddy',     patient_id: 'p5',  doctor_name: 'Dr. Arun Menon',      doctor_id: 'd6', doctor_fee: 500,  bed_charges: 1000, medicine_charges: 180,  other_charges: 100, total_amount: 1780, status: 'pending', bill_date: '2026-04-01', payment_method: null },
    { id: 'bill6', patient_name: 'Rajesh Patel',     patient_id: 'p9',  doctor_name: 'Dr. Vikram Rao',      doctor_id: 'd4', doctor_fee: 900,  bed_charges: 5000, medicine_charges: 800,  other_charges: 300, total_amount: 7000, status: 'paid',    bill_date: '2026-04-05', payment_method: 'card' },
    { id: 'bill7', patient_name: 'Sunita Verma',     patient_id: 'p10', doctor_name: 'Dr. Arun Menon',      doctor_id: 'd6', doctor_fee: 500,  bed_charges: 0,    medicine_charges: 250,  other_charges: 0,   total_amount: 750,  status: 'paid',    bill_date: '2026-04-10', payment_method: 'upi' },
    { id: 'bill8', patient_name: 'Deepak Sharma',    patient_id: 'p11', doctor_name: 'Dr. Ananya Krishnan', doctor_id: 'd1', doctor_fee: 800,  bed_charges: 9000, medicine_charges: 2400, other_charges: 800, total_amount: 13000,status: 'pending', bill_date: '2026-04-15', payment_method: null },
  ],

  records: [
    { id: 'r1', patient_id: 'p1', patient_name: 'Arjun Sharma',   doctor_id: 'd1', doctor_name: 'Dr. Ananya Krishnan', diagnosis: 'Stage 1 Hypertension',      prescription: 'Amlodipine 5mg OD, Metoprolol 25mg BD. Low sodium diet. Exercise 30 min daily.', record_date: '2026-03-10', notes: 'BP: 145/90. Follow-up in 4 weeks.',    file_name: null },
    { id: 'r2', patient_id: 'p2', patient_name: 'Priya Nair',      doctor_id: 'd2', doctor_name: 'Dr. Rajesh Iyer',     diagnosis: 'Migraine with Aura',         prescription: 'Sumatriptan 50mg PRN. Propranolol 40mg OD for prevention. Avoid triggers.',        record_date: '2026-03-15', notes: 'MRI shows no structural abnormality.',  file_name: 'MRI_Report_Priya.pdf' },
    { id: 'r3', patient_id: 'p3', patient_name: 'Ravi Kumar',       doctor_id: 'd4', doctor_name: 'Dr. Vikram Rao',      diagnosis: 'Acute Coronary Syndrome',    prescription: 'Aspirin 75mg OD, Clopidogrel 75mg OD. PTCA performed. Cardiac rehab advised.',    record_date: '2026-03-05', notes: 'Admitted to ICU. Condition stable.',    file_name: 'ECG_Report.pdf' },
    { id: 'r4', patient_id: 'p4', patient_name: 'Meena Pillai',     doctor_id: 'd5', doctor_name: 'Dr. Deepa Nambiar',   diagnosis: 'Psoriatic Arthritis',        prescription: 'Methotrexate 15mg/week. Folic acid 5mg/week. Topical steroids for skin.',          record_date: '2026-02-28', notes: 'Skin biopsy taken. Results pending.',   file_name: 'Biopsy_Result.pdf' },
    { id: 'r5', patient_id: 'p5', patient_name: 'Suresh Reddy',     doctor_id: 'd6', doctor_name: 'Dr. Arun Menon',      diagnosis: 'Bronchial Asthma (Moderate)',prescription: 'Salbutamol inhaler 2 puffs PRN. Budesonide inhaler 200mcg BD. Avoid dust.',        record_date: '2026-04-01', notes: 'Peak flow: 320 L/min. Improving.',      file_name: null },
    { id: 'r6', patient_id: 'p8', patient_name: 'Lakshmi Menon',    doctor_id: 'd1', doctor_name: 'Dr. Ananya Krishnan', diagnosis: 'Post-CABG Recovery',         prescription: 'Aspirin 75mg, Atorvastatin 40mg, Bisoprolol 5mg. Wound care daily.',               record_date: '2026-06-01', notes: 'Surgery successful. Recovery on track.', file_name: 'Discharge_Summary.pdf' },
    { id: 'r7', patient_id: 'p9', patient_name: 'Rajesh Patel',     doctor_id: 'd4', doctor_name: 'Dr. Vikram Rao',      diagnosis: 'Osteoarthritis Knee (L)',    prescription: 'Diclofenac 50mg BD, Physiotherapy 3x/week. Knee replacement surgery scheduled.',   record_date: '2026-04-05', notes: 'X-ray shows severe joint space narrowing.', file_name: 'Knee_Xray.pdf' },
    { id: 'r8', patient_id: 'p11',patient_name: 'Deepak Sharma',    doctor_id: 'd1', doctor_name: 'Dr. Ananya Krishnan', diagnosis: 'STEMI - Anterior Wall MI',   prescription: 'Thrombolysis done. Heparin IV, Aspirin, Clopidogrel, Statin therapy.',             record_date: '2026-07-20', notes: 'Critical. ICU monitoring.',              file_name: 'ECG_Deepak.pdf' },
  ],

  emergency: [
    { id: 'e1',  patient_name: 'Deepak Sharma',  age: 47, condition: 'Cardiac Arrest',      severity: 'critical', status: 'admitted', time: '08:15', doctor: 'Dr. Ananya Krishnan', bed: 'ICU-06', notes: 'STEMI confirmed. In ICU.' },
    { id: 'e2',  patient_name: 'Ravi Kumar',      age: 52, condition: 'Chest Pain (ACS)',   severity: 'high',     status: 'admitted', time: '09:30', doctor: 'Dr. Ananya Krishnan', bed: 'ICU-02', notes: 'Under observation.' },
    { id: 'e3',  patient_name: 'Mohan Das',       age: 22, condition: 'Road Traffic Accident', severity: 'high', status: 'admitted', time: '11:45', doctor: 'Dr. Vikram Rao',      bed: 'EMR-03', notes: 'Multiple fractures. Surgery pending.' },
    { id: 'e4',  patient_name: 'Unknown Patient', age: 35, condition: 'Stroke (Suspected)', severity: 'critical', status: 'triage',   time: '13:20', doctor: 'Dr. Rajesh Iyer',     bed: null,     notes: 'CT scan ordered.' },
    { id: 'e5',  patient_name: 'Anita Singh',     age: 29, condition: 'Severe Allergic Reaction', severity: 'medium', status: 'stable', time: '14:10', doctor: 'Dr. Arun Menon', bed: 'EMR-01', notes: 'Epinephrine administered. Improving.' },
  ],

  notifications: [
    { id: 'n1',  title: '🚑 Critical Emergency',    message: 'Patient Deepak Sharma admitted with STEMI. ICU-06 allocated.',                    type: 'critical', is_read: false, created_at: '2026-04-21T08:15:00' },
    { id: 'n2',  title: '📅 New Appointment',        message: 'Appointment booked: Arjun Sharma with Dr. Ananya Krishnan at 9:00 AM.',           type: 'info',     is_read: false, created_at: '2026-04-21T07:30:00' },
    { id: 'n3',  title: '💳 Payment Received',       message: 'Bill #BILL-2024-001 paid by Meena Pillai. Amount: ₹1,020 via UPI.',               type: 'success',  is_read: false, created_at: '2026-04-21T07:00:00' },
    { id: 'n4',  title: '🛏️ Bed Now Available',     message: 'Bed GEN-05 cleaning completed and now available for allocation.',                  type: 'info',     is_read: true,  created_at: '2026-04-21T06:45:00' },
    { id: 'n5',  title: '⚠️ Low Medicine Stock',    message: 'Insulin (Novolin R) stock critically low: 12 units remaining. Reorder required.',  type: 'warning',  is_read: true,  created_at: '2026-04-20T16:00:00' },
    { id: 'n6',  title: '👨‍⚕️ Doctor On Leave',    message: 'Dr. Smitha George is on approved leave from Apr 21–28. Appointments rescheduled.', type: 'warning',  is_read: true,  created_at: '2026-04-20T14:00:00' },
    { id: 'n7',  title: '✅ Appointment Completed',  message: 'Priya Nair\'s follow-up with Dr. Rajesh Iyer marked as completed.',               type: 'success',  is_read: true,  created_at: '2026-04-20T11:30:00' },
    { id: 'n8',  title: '📋 Lab Result Ready',       message: 'MRI results for Priya Nair are ready. Uploaded to medical records.',              type: 'info',     is_read: true,  created_at: '2026-04-20T10:00:00' },
    { id: 'n9',  title: '🔔 System Maintenance',     message: 'Scheduled maintenance tonight 2:00–3:00 AM. Brief downtime expected.',            type: 'system',   is_read: true,  created_at: '2026-04-19T09:00:00' },
    { id: 'n10', title: '💰 Monthly Revenue Report', message: 'April 2026 revenue: ₹2,84,500. 12% increase from last month.',                   type: 'success',  is_read: true,  created_at: '2026-04-19T08:00:00' },
  ]
};

/* ================================================================
   MOCK DATABASE ENGINE
   Simulates async Supabase-like API with localStorage persistence
   ================================================================ */
const MockDB = (() => {
  const PREFIX = 'hms_';

  function load(table) {
    try {
      const raw = localStorage.getItem(PREFIX + table);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function save(table, data) {
    try { localStorage.setItem(PREFIX + table, JSON.stringify(data)); } catch {}
  }

  function getTable(table) {
    const cached = load(table);
    if (cached !== null) return cached;
    const seed = SEED_DATA[table] || [];
    save(table, seed);
    return seed;
  }

  function delay(ms = 80 + Math.random() * 120) {
    return new Promise(r => setTimeout(r, ms));
  }

  return {
    async from(table) {
      return {
        async select() {
          await delay();
          return { data: getTable(table), error: null };
        },
        async insert(row) {
          await delay();
          const rows = getTable(table);
          const newRow = { ...row, id: row.id || (table[0] + '_' + Date.now()), created_at: new Date().toISOString() };
          rows.unshift(newRow);
          save(table, rows);
          return { data: newRow, error: null };
        },
        async update(id, updates) {
          await delay();
          const rows = getTable(table);
          const idx = rows.findIndex(r => r.id == id);
          if (idx > -1) { rows[idx] = { ...rows[idx], ...updates }; save(table, rows); return { data: rows[idx], error: null }; }
          return { data: null, error: 'Not found' };
        },
        async delete(id) {
          await delay();
          const rows = getTable(table);
          const filtered = rows.filter(r => r.id != id);
          save(table, filtered);
          return { error: null };
        },
        async find(id) {
          await delay();
          return getTable(table).find(r => r.id == id) || null;
        }
      };
    },
    getAll(table) { return getTable(table); },
    resetTable(table) { save(table, SEED_DATA[table] || []); }
  };
})();

/* ================================================================
   MOCK AUTH ENGINE
   ================================================================ */
const MockAuth = {
  _session: null,

  _loadSession() {
    if (this._session) return this._session;
    try {
      const raw = localStorage.getItem('hms_session');
      this._session = raw ? JSON.parse(raw) : null;
    } catch { this._session = null; }
    return this._session;
  },

  _saveSession(session) {
    this._session = session;
    if (session) localStorage.setItem('hms_session', JSON.stringify(session));
    else localStorage.removeItem('hms_session');
  },

  async signIn(email, password) {
    await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
    const user = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    const session = { user: { ...user }, loggedInAt: Date.now() };
    this._saveSession(session);
    return session;
  },

  async signUp(email, password, fullName, role) {
    await new Promise(r => setTimeout(r, 800 + Math.random() * 400));
    const exists = MOCK_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) throw new Error('An account with this email already exists');
    const newUser = { id: 'u_' + Date.now(), email, password, full_name: fullName, role: role || 'patient', avatar: '🆕', department: null };
    MOCK_USERS.push(newUser);
    const session = { user: { ...newUser }, loggedInAt: Date.now() };
    this._saveSession(session);
    return session;
  },

  async signOut() {
    this._saveSession(null);
    return true;
  },

  getSession() {
    return this._loadSession();
  },

  getUser() {
    const s = this._loadSession();
    return s?.user || null;
  }
};

/* ================================================================
   HELPER FUNCTIONS (global shortcuts used across pages)
   ================================================================ */

// Async wrapper that mimics supabase db.from(table)
const db = {
  from(table) {
    const tableApi = {
      _filters: [],
      _data: null,

      select(cols) { this._cols = cols; return this; },
      eq(col, val) { this._filters.push({ col, val, op: 'eq' }); return this; },
      order(col, opts) { this._order = { col, asc: opts?.ascending !== false }; return this; },

      async then(resolve) {
        const all = MockDB.getAll(table);
        let data = [...all];
        this._filters.forEach(f => {
          if (f.op === 'eq') data = data.filter(r => r[f.col] == f.val);
        });
        if (this._order) {
          data.sort((a, b) => {
            const v = a[this._order.col] > b[this._order.col] ? 1 : -1;
            return this._order.asc ? v : -v;
          });
        }
        resolve({ data, error: null });
      },

      async insert(row) {
        const api = await MockDB.from(table);
        return api.insert(row);
      },

      async update(updates) {
        const api = await MockDB.from(table);
        const id = this._filters.find(f => f.col === 'id')?.val;
        return api.update(id, updates);
      },

      async delete() {
        const api = await MockDB.from(table);
        const id = this._filters.find(f => f.col === 'id')?.val;
        return api.delete(id);
      }
    };
    return tableApi;
  }
};

// Global session & auth check
async function requireAuth() {
  const session = MockAuth.getSession();
  if (!session) {
    const depth = window.location.pathname.includes('/pages/') ? '../' : '';
    window.location.href = depth + 'login.html';
    return null;
  }
  window._currentUser = session.user;
  window._currentRole = session.user.role;
  return { user: session.user, role: session.user.role };
}

// Supabase realtime stub (no-op for frontend-only)
function subscribeToTable(table, callback) {
  // No-op - realtime updates simulated via local state
  return { unsubscribe: () => {} };
}
