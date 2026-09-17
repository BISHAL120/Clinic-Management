// Mock data types & sample data for clinic management UI

export interface Doctor {
  id: string
  name: string
  email: string
  phone: string
  specialties: string[]
  consultationFee: number
  commissionPercent: number
  isActive: boolean
  joiningDate: string
  workingHours: { day: string; start: string; end: string }[]
  roomAssignment: string
  bio: string
}

export interface Service {
  id: string
  name: string
  category: string
  price: number
  duration: number
  isActive: boolean
  description: string
}

export interface ServicePackage {
  id: string
  name: string
  services: string[]
  price: number
  discountPercent: number
  isActive: boolean
}

export interface Patient {
  id: string
  patientId: string
  name: string
  phone: string
  email: string
  nid: string
  address: string
  bloodGroup: string
  dateOfBirth: string
  gender: string
  guardianName: string
  familyCode: string
  allergies: string[]
  chronicConditions: string[]
  isActive: boolean
  registeredDate: string
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  patientPhone: string
  doctorId: string
  doctorName: string
  service: string
  date: string
  time: string
  status: "scheduled" | "completed" | "cancelled" | "no-show"
  type: "online" | "walk-in"
  tokenNumber: number
  notes: string
}

export interface InvoiceItem {
  name: string
  type: "service" | "medicine" | "lab"
  price: number
}

export interface Invoice {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  doctorName: string
  date: string
  items: InvoiceItem[]
  subtotal: number
  discountPercent: number
  discountAmount: number
  discountReason: string
  total: number
  paid: number
  due: number
  paymentMethod: string
  status: "paid" | "partial" | "due"
}

export interface Medicine {
  name: string
  dosage: string
  duration: string
  timing: string
}

export interface Prescription {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  doctorName: string
  date: string
  diagnosis: string
  symptoms: string
  medicines: Medicine[]
  labTests: string[]
  notes: string
  followUpDate: string
}

export interface TreatmentPlan {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  doctorName: string
  title: string
  description: string
  totalSittings: number
  completedSittings: number
  toothNumbers: number[]
  status: "active" | "completed" | "cancelled"
  startDate: string
  estimatedEndDate: string
}

export interface Staff {
  id: string
  name: string
  role: string
  email: string
  phone: string
  isActive: boolean
  joiningDate: string
  shift: string
}

export interface InventoryItem {
  id: string
  name: string
  category: string
  quantity: number
  minStock: number
  unit: string
  unitPrice: number
  supplier: string
  lastRestocked: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "appointment" | "stock" | "leave" | "payment" | "general"
  isRead: boolean
  createdAt: string
}

export interface ClinicSettings {
  name: string
  logo: string
  address: string
  phone: string
  email: string
  website: string
  taxRate: number
  currency: string
  workingDays: string[]
  workingHours: { start: string; end: string }
  letterhead: string
}

// ========== MOCK DATA ==========

export const doctors: Doctor[] = [
  {
    id: "DOC-001",
    name: "Dr. Sarah Rahman",
    email: "sarah.rahman@clinic.com",
    phone: "+880 1712-345678",
    specialties: ["General Physician", "Cardiology"],
    consultationFee: 800,
    commissionPercent: 60,
    isActive: true,
    joiningDate: "2023-01-15",
    workingHours: [
      { day: "Sun", start: "09:00", end: "14:00" },
      { day: "Mon", start: "09:00", end: "17:00" },
      { day: "Tue", start: "09:00", end: "17:00" },
      { day: "Wed", start: "09:00", end: "14:00" },
      { day: "Thu", start: "09:00", end: "17:00" },
    ],
    roomAssignment: "Room 201",
    bio: "Specialist in internal medicine with 12+ years of experience.",
  },
  {
    id: "DOC-002",
    name: "Dr. Kamal Hossain",
    email: "kamal.hossain@clinic.com",
    phone: "+880 1718-987654",
    specialties: ["Dentist", "Orthodontist"],
    consultationFee: 1200,
    commissionPercent: 65,
    isActive: true,
    joiningDate: "2023-03-20",
    workingHours: [
      { day: "Sun", start: "10:00", end: "18:00" },
      { day: "Mon", start: "10:00", end: "18:00" },
      { day: "Tue", start: "10:00", end: "18:00" },
      { day: "Wed", start: "10:00", end: "14:00" },
      { day: "Thu", start: "10:00", end: "18:00" },
    ],
    roomAssignment: "Room 302",
    bio: "Senior orthodontist specializing in braces, aligners, and corrective jaw surgery.",
  },
  {
    id: "DOC-003",
    name: "Dr. Fatima Begum",
    email: "fatima.begum@clinic.com",
    phone: "+880 1713-456789",
    specialties: ["Dentist", "Endodontist"],
    consultationFee: 1000,
    commissionPercent: 55,
    isActive: true,
    joiningDate: "2024-01-10",
    workingHours: [
      { day: "Sat", start: "09:00", end: "14:00" },
      { day: "Sun", start: "09:00", end: "17:00" },
      { day: "Mon", start: "14:00", end: "20:00" },
      { day: "Tue", start: "09:00", end: "17:00" },
      { day: "Wed", start: "09:00", end: "14:00" },
    ],
    roomAssignment: "Room 303",
    bio: "Root canal specialist with expertise in microscopic endodontics.",
  },
  {
    id: "DOC-004",
    name: "Dr. Abul Hasan",
    email: "abul.hasan@clinic.com",
    phone: "+880 1715-234567",
    specialties: ["General Physician", "Dermatology"],
    consultationFee: 600,
    commissionPercent: 50,
    isActive: false,
    joiningDate: "2022-06-01",
    workingHours: [
      { day: "Sun", start: "15:00", end: "20:00" },
      { day: "Mon", start: "15:00", end: "20:00" },
      { day: "Tue", start: "15:00", end: "20:00" },
      { day: "Wed", start: "15:00", end: "20:00" },
      { day: "Thu", start: "15:00", end: "20:00" },
    ],
    roomAssignment: "Room 205",
    bio: "General physician with a focus on dermatological conditions.",
  },
  {
    id: "DOC-005",
    name: "Dr. Nadia Islam",
    email: "nadia.islam@clinic.com",
    phone: "+880 1719-876543",
    specialties: ["Dentist", "Pediatric Dentistry"],
    consultationFee: 900,
    commissionPercent: 60,
    isActive: true,
    joiningDate: "2024-05-01",
    workingHours: [
      { day: "Sat", start: "10:00", end: "16:00" },
      { day: "Sun", start: "10:00", end: "16:00" },
      { day: "Mon", start: "10:00", end: "16:00" },
      { day: "Tue", start: "10:00", end: "16:00" },
      { day: "Thu", start: "10:00", end: "16:00" },
    ],
    roomAssignment: "Room 304",
    bio: "Child-friendly dentist specializing in pediatric oral care and preventive treatments.",
  },
  {
    id: "DOC-006",
    name: "Dr. Mahmud Karim",
    email: "mahmud.karim@clinic.com",
    phone: "+880 1716-789012",
    specialties: ["Dentist", "Oral Surgeon"],
    consultationFee: 1500,
    commissionPercent: 70,
    isActive: true,
    joiningDate: "2023-09-15",
    workingHours: [
      { day: "Sun", start: "11:00", end: "19:00" },
      { day: "Mon", start: "11:00", end: "19:00" },
      { day: "Tue", start: "11:00", end: "19:00" },
      { day: "Wed", start: "11:00", end: "15:00" },
      { day: "Thu", start: "11:00", end: "19:00" },
    ],
    roomAssignment: "Room 301",
    bio: "Experienced oral surgeon handling complex extractions, implants, and jaw surgeries.",
  },
]

export const services: Service[] = [
  { id: "SRV-001", name: "General Checkup", category: "Consultation", price: 500, duration: 15, isActive: true, description: "Routine medical checkup" },
  { id: "SRV-002", name: "Dental Checkup", category: "Consultation", price: 600, duration: 20, isActive: true, description: "Comprehensive oral examination" },
  { id: "SRV-003", name: "Teeth Scaling", category: "Dental Procedure", price: 1500, duration: 45, isActive: true, description: "Professional teeth cleaning" },
  { id: "SRV-004", name: "Root Canal Treatment", category: "Dental Procedure", price: 5000, duration: 90, isActive: true, description: "Per sitting, multi-visit treatment" },
  { id: "SRV-005", name: "Tooth Extraction", category: "Dental Procedure", price: 2000, duration: 30, isActive: true, description: "Simple tooth extraction" },
  { id: "SRV-006", name: "Dental Filling", category: "Dental Procedure", price: 1500, duration: 30, isActive: true, description: "Composite filling per tooth" },
  { id: "SRV-007", name: "X-Ray (Periapical)", category: "Radiology", price: 500, duration: 10, isActive: true, description: "Single tooth X-ray" },
  { id: "SRV-008", name: "OPG (Panoramic X-Ray)", category: "Radiology", price: 1500, duration: 15, isActive: true, description: "Full mouth panoramic X-ray" },
  { id: "SRV-009", name: "CBC (Complete Blood Count)", category: "Lab Test", price: 400, duration: 5, isActive: true, description: "Full blood count test" },
  { id: "SRV-010", name: "Blood Sugar Test", category: "Lab Test", price: 200, duration: 5, isActive: true, description: "Fasting or random blood sugar" },
  { id: "SRV-011", name: "Braces Consultation", category: "Consultation", price: 800, duration: 30, isActive: true, description: "Orthodontic assessment" },
  { id: "SRV-012", name: "Teeth Whitening", category: "Cosmetic", price: 8000, duration: 60, isActive: true, description: "Professional bleaching treatment" },
  { id: "SRV-013", name: "Dental Implant", category: "Dental Procedure", price: 35000, duration: 120, isActive: true, description: "Single implant with crown" },
  { id: "SRV-014", name: "Fluoride Application", category: "Preventive", price: 800, duration: 15, isActive: true, description: "Topical fluoride treatment" },
  { id: "SRV-015", name: "ECG", category: "Lab Test", price: 600, duration: 15, isActive: true, description: "Electrocardiogram" },
]

export const servicePackages: ServicePackage[] = [
  {
    id: "PKG-001",
    name: "Full Dental Checkup",
    services: ["SRV-002", "SRV-003", "SRV-007"],
    price: 2000,
    discountPercent: 20,
    isActive: true,
  },
  {
    id: "PKG-002",
    name: "Root Canal Complete",
    services: ["SRV-004", "SRV-007", "SRV-006"],
    price: 6500,
    discountPercent: 15,
    isActive: true,
  },
  {
    id: "PKG-003",
    name: "Senior Citizen Health Check",
    services: ["SRV-001", "SRV-009", "SRV-010", "SRV-015"],
    price: 1200,
    discountPercent: 25,
    isActive: true,
  },
]

export const patients: Patient[] = [
  {
    id: "PAT-001",
    patientId: "MRN-2024001",
    name: "Md. Ariful Islam",
    phone: "+880 1711-111111",
    email: "ariful@email.com",
    nid: "1234567890",
    address: "12/B, Dhanmondi, Dhaka",
    bloodGroup: "A+",
    dateOfBirth: "1985-03-15",
    gender: "Male",
    guardianName: "Md. Jahangir Alam",
    familyCode: "FAM-001",
    allergies: ["Penicillin"],
    chronicConditions: ["Diabetes Type 2"],
    isActive: true,
    registeredDate: "2024-01-10",
  },
  {
    id: "PAT-002",
    patientId: "MRN-2024002",
    name: "Fatima Khatun",
    phone: "+880 1722-222222",
    email: "fatima.k@email.com",
    nid: "0987654321",
    address: "45, Mirpur Road, Dhaka",
    bloodGroup: "B+",
    dateOfBirth: "1992-07-22",
    gender: "Female",
    guardianName: "Md. Kabir Hossain",
    familyCode: "FAM-001",
    allergies: [],
    chronicConditions: [],
    isActive: true,
    registeredDate: "2024-02-05",
  },
  {
    id: "PAT-003",
    patientId: "MRN-2024003",
    name: "Shahidul Haque",
    phone: "+880 1733-333333",
    email: "shahidul@email.com",
    nid: "1122334455",
    address: "78, Gulshan Avenue, Dhaka",
    bloodGroup: "O+",
    dateOfBirth: "1978-11-30",
    gender: "Male",
    guardianName: "",
    familyCode: "FAM-002",
    allergies: ["Sulfa", "Aspirin"],
    chronicConditions: ["Hypertension"],
    isActive: true,
    registeredDate: "2024-02-20",
  },
  {
    id: "PAT-004",
    patientId: "MRN-2024004",
    name: "Nasrin Akhter",
    phone: "+880 1744-444444",
    email: "nasrin@email.com",
    nid: "5566778899",
    address: "23, Banasree, Rampura, Dhaka",
    bloodGroup: "AB+",
    dateOfBirth: "1995-05-10",
    gender: "Female",
    guardianName: "Md. Rafiqul Islam",
    familyCode: "FAM-003",
    allergies: [],
    chronicConditions: ["Asthma"],
    isActive: true,
    registeredDate: "2024-03-12",
  },
  {
    id: "PAT-005",
    patientId: "MRN-2024005",
    name: "Ratan Mia",
    phone: "+880 1755-555555",
    email: "ratan.m@email.com",
    nid: "9988776655",
    address: "56, Old Town, Chittagong",
    bloodGroup: "O-",
    dateOfBirth: "1965-09-05",
    gender: "Male",
    guardianName: "",
    familyCode: "FAM-002",
    allergies: ["Latex"],
    chronicConditions: ["Diabetes Type 2", "Hypertension"],
    isActive: true,
    registeredDate: "2024-03-25",
  },
  {
    id: "PAT-006",
    patientId: "MRN-2024006",
    name: "Tahmina Sultana",
    phone: "+880 1766-666666",
    email: "tahmina@email.com",
    nid: "4433221100",
    address: "8/A, Uttara, Dhaka",
    bloodGroup: "B-",
    dateOfBirth: "2000-01-20",
    gender: "Female",
    guardianName: "Md. Shahin Alam",
    familyCode: "FAM-004",
    allergies: [],
    chronicConditions: [],
    isActive: true,
    registeredDate: "2024-04-08",
  },
]

export const appointments: Appointment[] = [
  { id: "APT-001", patientId: "PAT-001", patientName: "Md. Ariful Islam", patientPhone: "+880 1711-111111", doctorId: "DOC-002", doctorName: "Dr. Kamal Hossain", service: "Dental Checkup", date: "2025-07-15", time: "10:00", status: "scheduled", type: "online", tokenNumber: 1, notes: "Regular checkup" },
  { id: "APT-002", patientId: "PAT-002", patientName: "Fatima Khatun", patientPhone: "+880 1722-222222", doctorId: "DOC-003", doctorName: "Dr. Fatima Begum", service: "Root Canal Treatment", date: "2025-07-15", time: "11:00", status: "scheduled", type: "online", tokenNumber: 2, notes: "Second sitting" },
  { id: "APT-003", patientId: "PAT-003", patientName: "Shahidul Haque", patientPhone: "+880 1733-333333", doctorId: "DOC-002", doctorName: "Dr. Kamal Hossain", service: "Braces Consultation", date: "2025-07-15", time: "14:00", status: "scheduled", type: "walk-in", tokenNumber: 3, notes: "" },
  { id: "APT-004", patientId: "PAT-004", patientName: "Nasrin Akhter", patientPhone: "+880 1744-444444", doctorId: "DOC-006", doctorName: "Dr. Mahmud Karim", service: "Tooth Extraction", date: "2025-07-15", time: "15:00", status: "scheduled", type: "online", tokenNumber: 4, notes: "Wisdom tooth removal" },
  { id: "APT-005", patientId: "PAT-005", patientName: "Ratan Mia", patientPhone: "+880 1755-555555", doctorId: "DOC-001", doctorName: "Dr. Sarah Rahman", service: "General Checkup", date: "2025-07-15", time: "09:00", status: "completed", type: "online", tokenNumber: 5, notes: "BP check" },
  { id: "APT-006", patientId: "PAT-006", patientName: "Tahmina Sultana", patientPhone: "+880 1766-666666", doctorId: "DOC-005", doctorName: "Dr. Nadia Islam", service: "Teeth Scaling", date: "2025-07-15", time: "11:30", status: "scheduled", type: "walk-in", tokenNumber: 6, notes: "" },
  { id: "APT-007", patientId: "PAT-001", patientName: "Md. Ariful Islam", patientPhone: "+880 1711-111111", doctorId: "DOC-001", doctorName: "Dr. Sarah Rahman", service: "General Checkup", date: "2025-07-14", time: "09:30", status: "completed", type: "online", tokenNumber: 1, notes: "Diabetes follow-up" },
  { id: "APT-008", patientId: "PAT-003", patientName: "Shahidul Haque", patientPhone: "+880 1733-333333", doctorId: "DOC-001", doctorName: "Dr. Sarah Rahman", service: "ECG", date: "2025-07-14", time: "10:30", status: "completed", type: "online", tokenNumber: 2, notes: "" },
  { id: "APT-009", patientId: "PAT-005", patientName: "Ratan Mia", patientPhone: "+880 1755-555555", doctorId: "DOC-001", doctorName: "Dr. Sarah Rahman", service: "Blood Sugar Test", date: "2025-07-14", time: "08:00", status: "no-show", type: "online", tokenNumber: 3, notes: "Patient did not show up" },
  { id: "APT-010", patientId: "PAT-002", patientName: "Fatima Khatun", patientPhone: "+880 1722-222222", doctorId: "DOC-003", doctorName: "Dr. Fatima Begum", service: "Root Canal Treatment", date: "2025-07-14", time: "16:00", status: "completed", type: "online", tokenNumber: 4, notes: "First sitting completed" },
  { id: "APT-011", patientId: "PAT-004", patientName: "Nasrin Akhter", patientPhone: "+880 1744-444444", doctorId: "DOC-005", doctorName: "Dr. Nadia Islam", service: "Fluoride Application", date: "2025-07-13", time: "11:00", status: "completed", type: "walk-in", tokenNumber: 1, notes: "" },
  { id: "APT-012", patientId: "PAT-006", patientName: "Tahmina Sultana", patientPhone: "+880 1766-666666", doctorId: "DOC-006", doctorName: "Dr. Mahmud Karim", service: "Dental Implant", date: "2025-07-16", time: "10:00", status: "scheduled", type: "online", tokenNumber: 1, notes: "Implant placement" },
]

export const invoices: Invoice[] = [
  {
    id: "INV-2025-001",
    patientId: "PAT-001",
    patientName: "Md. Ariful Islam",
    doctorId: "DOC-001",
    doctorName: "Dr. Sarah Rahman",
    date: "2025-07-14",
    items: [
      { name: "General Checkup", type: "service", price: 500 },
      { name: "Blood Sugar Test", type: "lab", price: 200 },
    ],
    subtotal: 700,
    discountPercent: 0,
    discountAmount: 0,
    discountReason: "",
    total: 700,
    paid: 700,
    due: 0,
    paymentMethod: "bKash",
    status: "paid",
  },
  {
    id: "INV-2025-002",
    patientId: "PAT-002",
    patientName: "Fatima Khatun",
    doctorId: "DOC-003",
    doctorName: "Dr. Fatima Begum",
    date: "2025-07-14",
    items: [
      { name: "Root Canal Treatment (1st Sitting)", type: "service", price: 5000 },
      { name: "X-Ray (Periapical)", type: "service", price: 500 },
    ],
    subtotal: 5500,
    discountPercent: 0,
    discountAmount: 0,
    discountReason: "",
    total: 5500,
    paid: 3000,
    due: 2500,
    paymentMethod: "Cash",
    status: "partial",
  },
  {
    id: "INV-2025-003",
    patientId: "PAT-003",
    patientName: "Shahidul Haque",
    doctorId: "DOC-001",
    doctorName: "Dr. Sarah Rahman",
    date: "2025-07-14",
    items: [
      { name: "ECG", type: "lab", price: 600 },
      { name: "CBC", type: "lab", price: 400 },
    ],
    subtotal: 1000,
    discountPercent: 10,
    discountAmount: 100,
    discountReason: "Senior Citizen Discount",
    total: 900,
    paid: 0,
    due: 900,
    paymentMethod: "",
    status: "due",
  },
  {
    id: "INV-2025-004",
    patientId: "PAT-004",
    patientName: "Nasrin Akhter",
    doctorId: "DOC-005",
    doctorName: "Dr. Nadia Islam",
    date: "2025-07-13",
    items: [
      { name: "Fluoride Application", type: "service", price: 800 },
    ],
    subtotal: 800,
    discountPercent: 0,
    discountAmount: 0,
    discountReason: "",
    total: 800,
    paid: 800,
    due: 0,
    paymentMethod: "Nagad",
    status: "paid",
  },
  {
    id: "INV-2025-005",
    patientId: "PAT-005",
    patientName: "Ratan Mia",
    doctorId: "DOC-001",
    doctorName: "Dr. Sarah Rahman",
    date: "2025-07-14",
    items: [
      { name: "General Checkup", type: "service", price: 500 },
      { name: "Blood Sugar Test", type: "lab", price: 200 },
      { name: "CBC", type: "lab", price: 400 },
    ],
    subtotal: 1100,
    discountPercent: 0,
    discountAmount: 0,
    discountReason: "",
    total: 1100,
    paid: 1100,
    due: 0,
    paymentMethod: "Cash",
    status: "paid",
  },
  {
    id: "INV-2025-006",
    patientId: "PAT-006",
    patientName: "Tahmina Sultana",
    doctorId: "DOC-005",
    doctorName: "Dr. Nadia Islam",
    date: "2025-07-13",
    items: [
      { name: "Full Dental Checkup (Package)", type: "service", price: 2000 },
    ],
    subtotal: 2000,
    discountPercent: 20,
    discountAmount: 400,
    discountReason: "Package Discount",
    total: 1600,
    paid: 1000,
    due: 600,
    paymentMethod: "bKash",
    status: "partial",
  },
]

export const prescriptions: Prescription[] = [
  {
    id: "PRS-001",
    patientId: "PAT-001",
    patientName: "Md. Ariful Islam",
    doctorId: "DOC-001",
    doctorName: "Dr. Sarah Rahman",
    date: "2025-07-14",
    diagnosis: "Type 2 Diabetes Mellitus, Hypertension",
    symptoms: "Fatigue, frequent urination, mild headache",
    medicines: [
      { name: "Metformin 500mg", dosage: "1 tablet", duration: "30 days", timing: "After breakfast and dinner" },
      { name: "Amlodipine 5mg", dosage: "1 tablet", duration: "30 days", timing: "Once daily at night" },
    ],
    labTests: ["HbA1c", "Lipid Profile", "Serum Creatinine"],
    notes: "Follow up in 1 month. Continue current medications.",
    followUpDate: "2025-08-14",
  },
  {
    id: "PRS-002",
    patientId: "PAT-002",
    patientName: "Fatima Khatun",
    doctorId: "DOC-003",
    doctorName: "Dr. Fatima Begum",
    date: "2025-07-14",
    diagnosis: "Pulpitis (Tooth #16)",
    symptoms: "Severe toothache, sensitivity to hot/cold",
    medicines: [
      { name: "Amoxicillin 500mg", dosage: "1 capsule", duration: "7 days", timing: "Every 8 hours" },
      { name: "Ibuprofen 400mg", dosage: "1 tablet", duration: "3 days", timing: "As needed for pain" },
    ],
    labTests: [],
    notes: "Root canal treatment in progress. Second sitting scheduled.",
    followUpDate: "2025-07-21",
  },
  {
    id: "PRS-003",
    patientId: "PAT-003",
    patientName: "Shahidul Haque",
    doctorId: "DOC-001",
    doctorName: "Dr. Sarah Rahman",
    date: "2025-07-14",
    diagnosis: "Essential Hypertension",
    symptoms: "Occasional dizziness, no visible symptoms",
    medicines: [
      { name: "Losartan 50mg", dosage: "1 tablet", duration: "30 days", timing: "Once daily in morning" },
    ],
    labTests: ["ECG", "Echocardiogram"],
    notes: "Monitor BP daily. Reduce salt intake.",
    followUpDate: "2025-08-14",
  },
]

export const treatmentPlans: TreatmentPlan[] = [
  {
    id: "TP-001",
    patientId: "PAT-002",
    patientName: "Fatima Khatun",
    doctorId: "DOC-003",
    doctorName: "Dr. Fatima Begum",
    title: "Root Canal Treatment - Tooth #16",
    description: "Three-sitting root canal treatment for upper right first molar",
    totalSittings: 3,
    completedSittings: 1,
    toothNumbers: [16],
    status: "active",
    startDate: "2025-07-14",
    estimatedEndDate: "2025-07-28",
  },
  {
    id: "TP-002",
    patientId: "PAT-006",
    patientName: "Tahmina Sultana",
    doctorId: "DOC-006",
    doctorName: "Dr. Mahmud Karim",
    title: "Dental Implant - Tooth #36",
    description: "Single implant placement for lower left first molar with delayed crown placement",
    totalSittings: 4,
    completedSittings: 0,
    toothNumbers: [36],
    status: "active",
    startDate: "2025-07-16",
    estimatedEndDate: "2025-10-16",
  },
]

export const staff: Staff[] = [
  { id: "STF-001", name: "Rafiqul Islam", role: "Admin", email: "rafiqul@clinic.com", phone: "+880 1700-000001", isActive: true, joiningDate: "2023-01-01", shift: "Day (9AM-5PM)" },
  { id: "STF-002", name: "Shamima Akhter", role: "Receptionist", email: "shamima@clinic.com", phone: "+880 1700-000002", isActive: true, joiningDate: "2023-01-15", shift: "Day (9AM-5PM)" },
  { id: "STF-003", name: "Jahangir Alam", role: "Accountant", email: "jahangir@clinic.com", phone: "+880 1700-000003", isActive: true, joiningDate: "2023-02-01", shift: "Day (9AM-5PM)" },
  { id: "STF-004", name: "Rubel Hossain", role: "Lab Technician", email: "rubel@clinic.com", phone: "+880 1700-000004", isActive: true, joiningDate: "2023-03-01", shift: "Evening (2PM-10PM)" },
  { id: "STF-005", name: "Momena Begum", role: "Receptionist", email: "momena@clinic.com", phone: "+880 1700-000005", isActive: true, joiningDate: "2024-06-01", shift: "Evening (2PM-10PM)" },
  { id: "STF-006", name: "Shahin Mia", role: "Lab Technician", email: "shahin@clinic.com", phone: "+880 1700-000006", isActive: false, joiningDate: "2023-04-01", shift: "Day (9AM-5PM)" },
  { id: "STF-007", name: "Parvez Ahmed", role: "Pharmacist", email: "parvez@clinic.com", phone: "+880 1700-000007", isActive: true, joiningDate: "2024-09-01", shift: "Day (9AM-5PM)" },
]

export const inventory: InventoryItem[] = [
  { id: "INV-001", name: "Surgical Gloves (Box)", category: "Consumables", quantity: 25, minStock: 10, unit: "Box", unitPrice: 450, supplier: "MediCare BD", lastRestocked: "2025-07-01" },
  { id: "INV-002", name: "Lignocaine 2% (Vial)", category: "Anesthesia", quantity: 8, minStock: 15, unit: "Vial", unitPrice: 120, supplier: "PharmaLink Ltd", lastRestocked: "2025-06-15" },
  { id: "INV-003", name: "Composite Filling Material", category: "Dental Material", quantity: 12, minStock: 5, unit: "Syringe", unitPrice: 1200, supplier: "DentaCare Inc", lastRestocked: "2025-07-05" },
  { id: "INV-004", name: "Gutta Percha Points", category: "Dental Material", quantity: 3, minStock: 5, unit: "Pack", unitPrice: 350, supplier: "DentaCare Inc", lastRestocked: "2025-06-20" },
  { id: "INV-005", name: "Disposable Syringes (5ml)", category: "Consumables", quantity: 150, minStock: 50, unit: "Piece", unitPrice: 15, supplier: "MediCare BD", lastRestocked: "2025-07-10" },
  { id: "INV-006", name: "X-Ray Film (Periapical)", category: "Radiology", quantity: 80, minStock: 30, unit: "Sheet", unitPrice: 35, supplier: "RayMed Ltd", lastRestocked: "2025-07-01" },
  { id: "INV-007", name: "Amoxicillin 500mg", category: "Medicine", quantity: 200, minStock: 50, unit: "Capsule", unitPrice: 8, supplier: "Square Pharma", lastRestocked: "2025-07-08" },
  { id: "INV-008", name: "Ibuprofen 400mg", category: "Medicine", quantity: 150, minStock: 50, unit: "Tablet", unitPrice: 5, supplier: "Beximco Pharma", lastRestocked: "2025-07-08" },
  { id: "INV-009", name: "Masks (3-ply)", category: "Consumables", quantity: 500, minStock: 100, unit: "Piece", unitPrice: 5, supplier: "SafetyFirst BD", lastRestocked: "2025-07-01" },
  { id: "INV-010", name: "Alcohol Swabs (Box)", category: "Consumables", quantity: 30, minStock: 10, unit: "Box", unitPrice: 180, supplier: "MediCare BD", lastRestocked: "2025-07-01" },
  { id: "INV-011", name: "Metformin 500mg", category: "Medicine", quantity: 100, minStock: 30, unit: "Tablet", unitPrice: 4, supplier: "Square Pharma", lastRestocked: "2025-07-05" },
  { id: "INV-012", name: "Dental Dam Sheets", category: "Dental Material", quantity: 50, minStock: 10, unit: "Sheet", unitPrice: 25, supplier: "DentaCare Inc", lastRestocked: "2025-06-28" },
]

export const notifications: Notification[] = [
  { id: "NOT-001", title: "New Appointment", message: "Md. Ariful Islam booked a Dental Checkup with Dr. Kamal Hossain at 10:00 AM tomorrow.", type: "appointment", isRead: false, createdAt: "2025-07-14T09:30:00" },
  { id: "NOT-002", title: "Low Stock Alert", message: "Gutta Percha Points is running low (3 remaining). Minimum stock is 5.", type: "stock", isRead: false, createdAt: "2025-07-14T08:00:00" },
  { id: "NOT-003", title: "Low Stock Alert", message: "Lignocaine 2% is running low (8 remaining). Minimum stock is 15.", type: "stock", isRead: false, createdAt: "2025-07-14T08:00:00" },
  { id: "NOT-004", title: "Payment Received", message: "Tk. 700 received from Md. Ariful Islam via bKash (Invoice INV-2025-001).", type: "payment", isRead: true, createdAt: "2025-07-14T10:30:00" },
  { id: "NOT-005", title: "No-Show Alert", message: "Ratan Mia did not show up for his 8:00 AM appointment with Dr. Sarah Rahman.", type: "appointment", isRead: true, createdAt: "2025-07-14T08:30:00" },
  { id: "NOT-006", title: "Follow-up Due", message: "Nasrin Akhter is due for follow-up after Fluoride Application treatment.", type: "appointment", isRead: false, createdAt: "2025-07-13T14:00:00" },
  { id: "NOT-007", title: "Staff Leave Request", message: "Shamima Akhter (Receptionist) has requested leave for July 20-22.", type: "leave", isRead: false, createdAt: "2025-07-13T11:00:00" },
  { id: "NOT-008", title: "Partial Payment", message: "Tahmina Sultana paid Tk. 1,000 via bKash. Due amount: Tk. 600.", type: "payment", isRead: true, createdAt: "2025-07-13T12:00:00" },
]

export const clinicSettings: ClinicSettings = {
  name: "CityCare Medical & Dental Center",
  logo: "",
  address: "123, Dhanmondi Road #5/A, Dhaka 1205, Bangladesh",
  phone: "+880 1700-000000",
  email: "info@citycare.com",
  website: "www.citycaredental.com",
  taxRate: 5,
  currency: "BDT",
  workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
  workingHours: { start: "09:00", end: "20:00" },
  letterhead: "CityCare Medical & Dental Center - Providing quality healthcare since 2020",
}

// ========== Receptionist-specific Types ==========

export interface QueueEntry {
  id: string
  doctorId: string
  doctorName: string
  appointmentId: string
  patientId: string
  patientName: string
  patientPhone: string
  tokenNumber: number
  status: "waiting" | "in-progress" | "completed" | "no-show" | "cancelled"
  type: "online" | "walk-in"
  service: string
  arrivedAt: string
  isPriority: boolean
  priorityReason: string
  notes: string
}

export interface ActivityLog {
  id: string
  receptionistId: string
  receptionistName: string
  action:
    | "patient_registered"
    | "patient_checked_in"
    | "appointment_booked"
    | "appointment_rescheduled"
    | "appointment_cancelled"
    | "queue_moved"
    | "payment_collected"
    | "document_uploaded"
    | "sms_sent"
    | "marked_no_show"
    | "family_linked"
  targetType: "patient" | "appointment" | "invoice" | "document"
  targetId: string
  targetName: string
  description: string
  timestamp: string
}

export interface PatientDocument {
  id: string
  patientId: string
  patientName: string
  documentType: "prescription" | "referral" | "lab-report" | "id" | "other"
  fileName: string
  fileSize: string
  uploadedAt: string
  notes: string
}

export interface VisitChecklist {
  id: string
  appointmentId: string
  patientId: string
  patientName: string
  doctorId: string
  documentsCollected: boolean
  vitalsTaken: boolean
  filePulled: boolean
  missingItems: string[]
  notes: string
}

// ========== Receptionist Mock Data ==========

export const queueEntries: QueueEntry[] = [
  { id: "QUE-001", doctorId: "DOC-002", doctorName: "Dr. Kamal Hossain", appointmentId: "APT-001", patientId: "PAT-001", patientName: "Md. Ariful Islam", patientPhone: "+880 1711-111111", tokenNumber: 1, status: "waiting", type: "online", service: "Dental Checkup", arrivedAt: "2025-07-15T09:45:00", isPriority: false, priorityReason: "", notes: "" },
  { id: "QUE-002", doctorId: "DOC-003", doctorName: "Dr. Fatima Begum", appointmentId: "APT-002", patientId: "PAT-002", patientName: "Fatima Khatun", patientPhone: "+880 1722-222222", tokenNumber: 2, status: "waiting", type: "online", service: "Root Canal Treatment", arrivedAt: "2025-07-15T10:30:00", isPriority: false, priorityReason: "", notes: "" },
  { id: "QUE-003", doctorId: "DOC-002", doctorName: "Dr. Kamal Hossain", appointmentId: "APT-003", patientId: "PAT-003", patientName: "Shahidul Haque", patientPhone: "+880 1733-333333", tokenNumber: 3, status: "waiting", type: "walk-in", service: "Braces Consultation", arrivedAt: "2025-07-15T13:30:00", isPriority: false, priorityReason: "", notes: "" },
  { id: "QUE-004", doctorId: "DOC-006", doctorName: "Dr. Mahmud Karim", appointmentId: "APT-004", patientId: "PAT-004", patientName: "Nasrin Akhter", patientPhone: "+880 1744-444444", tokenNumber: 4, status: "in-progress", type: "online", service: "Tooth Extraction", arrivedAt: "2025-07-15T14:30:00", isPriority: false, priorityReason: "", notes: "" },
  { id: "QUE-005", doctorId: "DOC-005", doctorName: "Dr. Nadia Islam", appointmentId: "APT-006", patientId: "PAT-006", patientName: "Tahmina Sultana", patientPhone: "+880 1766-666666", tokenNumber: 5, status: "waiting", type: "walk-in", service: "Teeth Scaling", arrivedAt: "2025-07-15T11:00:00", isPriority: false, priorityReason: "", notes: "" },
  { id: "QUE-006", doctorId: "DOC-002", doctorName: "Dr. Kamal Hossain", appointmentId: "", patientId: "PAT-005", patientName: "Ratan Mia", patientPhone: "+880 1755-555555", tokenNumber: 6, status: "waiting", type: "walk-in", service: "General Checkup", arrivedAt: "2025-07-15T14:00:00", isPriority: true, priorityReason: "Elderly patient, requested priority", notes: "BP elevated" },
]

export const activityLogs: ActivityLog[] = [
  { id: "ACT-001", receptionistId: "STF-002", receptionistName: "Shamima Akhter", action: "patient_checked_in", targetType: "patient", targetId: "PAT-001", targetName: "Md. Ariful Islam", description: "Checked in for Dental Checkup with Dr. Kamal Hossain", timestamp: "2025-07-15T09:45:00" },
  { id: "ACT-002", receptionistId: "STF-002", receptionistName: "Shamima Akhter", action: "patient_checked_in", targetType: "patient", targetId: "PAT-002", targetName: "Fatima Khatun", description: "Checked in for Root Canal Treatment with Dr. Fatima Begum", timestamp: "2025-07-15T10:30:00" },
  { id: "ACT-003", receptionistId: "STF-005", receptionistName: "Momena Begum", action: "appointment_booked", targetType: "appointment", targetId: "APT-003", targetName: "Shahidul Haque", description: "Walk-in booked for Braces Consultation with Dr. Kamal Hossain", timestamp: "2025-07-15T13:15:00" },
  { id: "ACT-004", receptionistId: "STF-005", receptionistName: "Momena Begum", action: "payment_collected", targetType: "invoice", targetId: "INV-2025-001", targetName: "Md. Ariful Islam", description: "Collected Tk. 700 via bKash", timestamp: "2025-07-15T10:00:00" },
  { id: "ACT-005", receptionistId: "STF-002", receptionistName: "Shamima Akhter", action: "patient_registered", targetType: "patient", targetId: "PAT-006", targetName: "Tahmina Sultana", description: "New patient registered and assigned to Dr. Nadia Islam", timestamp: "2025-07-15T11:00:00" },
]

export const patientDocuments: PatientDocument[] = [
  { id: "DOC-001", patientId: "PAT-001", patientName: "Md. Ariful Islam", documentType: "prescription", fileName: "old_prescription_mar2025.pdf", fileSize: "245 KB", uploadedAt: "2025-07-15T09:50:00", notes: "Previous prescription from Dr. Rahman" },
  { id: "DOC-002", patientId: "PAT-002", patientName: "Fatima Khatun", documentType: "lab-report", fileName: "cbc_report_jun2025.pdf", fileSize: "180 KB", uploadedAt: "2025-07-15T10:35:00", notes: "CBC report from external lab" },
  { id: "DOC-003", patientId: "PAT-004", patientName: "Nasrin Akhter", documentType: "referral", fileName: "referral_letter_dr_ahmed.pdf", fileSize: "120 KB", uploadedAt: "2025-07-15T14:00:00", notes: "Referral from Dr. Ahmed for wisdom tooth extraction" },
]

export const visitChecklists: VisitChecklist[] = [
  { id: "CHK-001", appointmentId: "APT-001", patientId: "PAT-001", patientName: "Md. Ariful Islam", doctorId: "DOC-002", documentsCollected: true, vitalsTaken: false, filePulled: true, missingItems: ["Vitals not recorded"], notes: "BP and weight pending — patient was in a hurry" },
  { id: "CHK-002", appointmentId: "APT-002", patientId: "PAT-002", patientName: "Fatima Khatun", doctorId: "DOC-003", documentsCollected: true, vitalsTaken: true, filePulled: true, missingItems: [], notes: "All ready for doctor" },
  { id: "CHK-003", appointmentId: "APT-004", patientId: "PAT-004", patientName: "Nasrin Akhter", doctorId: "DOC-006", documentsCollected: true, vitalsTaken: false, filePulled: true, missingItems: ["X-ray not uploaded yet"], notes: "Patient brought referral but OPG X-ray not yet available" },
]

// Helper: format currency
export const fmtCurrency = (amount: number) =>
  `Tk. ${amount.toLocaleString("en-BD")}`

// Helper: status badge variant
export const statusVariant = (status: string) => {
  switch (status) {
    case "active":
    case "paid":
    case "completed":
    case "scheduled":
      return "default" as const
    case "partial":
      return "secondary" as const
    case "no-show":
    case "cancelled":
    case "due":
    case "inactive":
      return "destructive" as const
    default:
      return "default" as const
  }
}
