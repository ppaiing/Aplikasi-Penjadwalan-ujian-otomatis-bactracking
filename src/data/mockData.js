// src/data/mockData.js

// 1. DATA MAHASISWA (SESUAI KRS ASLI)
export const initialStudents = [
  {
    id: 1,
    name: 'A. FACHRI',
    nim: '105841106522',
    courses: [
      { code: 'BW6042503', className: '7-B' }, // Technopreneurship
      { code: 'BW6042504', className: '7-B' }, // Metodologi
      { code: 'BW6042706', className: 'A' },   // Seminar Usul
      { code: 'BW6044705', className: 'A' },   // KKP-Plus
      { code: 'CW6552022541', className: '5-A' }, // Desain Algo
      { code: 'CW6552023789', className: 'A' }   // Capstone
    ]
  },
  {
    id: 2,
    name: 'MUH. AGUS SALIM', // Data dari Screenshot: Dominan 5-B & 5RPL-B
    nim: '105841105723',
    courses: [
      { code: 'BW6042502', className: '5-B' }, // Etika
      { code: 'BW6042503', className: '5-B' }, // Techno
      { code: 'BW6042504', className: '5-B' }, // Metodologi
      { code: 'CP6552022544', className: '5-B' }, // K3
      { code: 'CW6552022507', className: '5-B' }, // PBO
      { code: 'CW6552022541', className: '5-B' }, // Desain Algo
      { code: 'CW6552022542', className: '5-B' }, // Grafik Kom
      { code: 'CW6552022545', className: '5-B' }, // Sistem Pakar
      { code: 'CW6552022551', className: '5RPL-B' }, // Cloud Native
      { code: 'CW6552022553', className: '5RPL-B' }, // DevOps
      { code: 'CW6552022555', className: '5RPL-B' }  // Adv Soft Design
    ]
  },
  {
    id: 3,
    name: 'M. Fathur Rahman', // Data dari Screenshot: Dominan 5-A, PBO 5-F, & Jaringan
    nim: '105841120723',
    courses: [
      { code: 'BW6042502', className: '5-A' },
      { code: 'BW6042503', className: '5-A' },
      { code: 'BW6042504', className: '5-A' },
      { code: 'CW6552022507', className: '5-F' }, // PBO Beda Sendiri (5-F)
      { code: 'CW6552022541', className: '5-A' },
      { code: 'CW6552022542', className: '5-A' },
      { code: 'CW6552022545', className: '5-A' },
      { code: 'CW6552022556', className: '5JK-A' }, // Adv Network Sec
      { code: 'CW6552022558', className: '5JK-B' }, // Ethical Hacking
      { code: 'CW6552022560', className: '5JK-A' }  // GRC
    ]
  },
  {
    id: 4,
    name: 'Sarlinda sopalatu', // Data dari Screenshot: Dominan 5-A, PBO 5-B, & RPL-A
    nim: '105841101423',
    courses: [
      { code: 'BW6042502', className: '5-A' },
      { code: 'BW6042503', className: '5-A' },
      { code: 'BW6042504', className: '5-A' },
      { code: 'CP6552022544', className: '5-A' },
      { code: 'CW6552022507', className: '5-B' }, // PBO Beda (5-B)
      { code: 'CW6552022541', className: '5-A' },
      { code: 'CW6552022542', className: '5-A' },
      { code: 'CW6552022545', className: '5-A' },
      { code: 'CW6552022551', className: '5RPL-A' }, // Cloud Native
      { code: 'CW6552022553', className: '5RPL-A' }, // DevOps
      { code: 'CW6552022555', className: '5RPL-A' }  // Adv Soft Design
    ]
  },
  {
    id: 5,
    name: 'APRILIANINGSIH', // Data Screenshot: Etika 5-F, PBO 5-B, Konsentrasi AI
    nim: '105841100323',
    courses: [
      { code: 'BW6042502', className: '5-F' }, // Etika (5-F)
      { code: 'BW6042503', className: '5-A' },
      { code: 'BW6042504', className: '5-A' },
      { code: 'CP6552022544', className: '5-A' },
      { code: 'CW6552022507', className: '5-B' }, // PBO (5-B)
      { code: 'CW6552022541', className: '5-A' },
      { code: 'CW6552022542', className: '5-A' },
      { code: 'CW6552022545', className: '5-A' },
      { code: 'CW6552022546', className: '5AI-A' }, // Applied ML
      { code: 'CW6552022548', className: '5AI-B' }, // Data Eng
      { code: 'CW6552022550', className: '5AI-B' }  // Math for AI
    ]
  },
  {
    id: 6,
    name: 'Hasriana', // Data Screenshot: PBO 5-F, Konsentrasi RPL Campur A & B
    nim: '105841107623',
    courses: [
      { code: 'BW6042502', className: '5-A' },
      { code: 'BW6042503', className: '5-A' },
      { code: 'BW6042504', className: '5-A' },
      { code: 'CP6552022544', className: '5-A' },
      { code: 'CW6552022507', className: '5-F' }, // PBO (5-F)
      { code: 'CW6552022541', className: '5-A' },
      { code: 'CW6552022542', className: '5-A' },
      { code: 'CW6552022545', className: '5-A' },
      { code: 'CW6552022551', className: '5RPL-B' }, // Cloud Native (B)
      { code: 'CW6552022553', className: '5RPL-A' }, // DevOps (A)
      { code: 'CW6552022555', className: '5RPL-A' }  // Adv Soft Design (A)
    ]
  }
];

// 2. DATABASE MATA KULIAH (LENGKAP SEMUA KONSENTRASI)
export const initialCourses = [
  { code: 'BW6042706', name: 'SEMINAR USUL', sks: 2 },
  { code: 'BW6044705', name: 'KKP-PLUS', sks: 4 },
  { code: 'CW6552023789', name: 'CAPSTONE PROJECT', sks: 3 },
  { code: 'BW6042502', name: 'ETIKA PROFESI', sks: 2 },
  { code: 'BW6042503', name: 'TECHNOPRENEURSHIP', sks: 2 },
  { code: 'BW6042504', name: 'METODOLOGI PENELITIAN', sks: 2 },
  { code: 'CP6552022544', name: 'K3 (KESELAMATAN KERJA)', sks: 2 },
  { code: 'CW6552022507', name: 'PEMROGRAMAN BERBASIS OBJEK', sks: 2 },
  { code: 'CW6552022541', name: 'DESAIN DAN ANALISIS ALGORITMA', sks: 2 },
  { code: 'CW6552022542', name: 'GRAFIK KOMPUTER', sks: 2 },
  { code: 'CW6552022545', name: 'SISTEM PAKAR', sks: 2 },
  // Konsentrasi RPL
  { code: 'CW6552022551', name: 'CLOUD-NATIVE APP DEV', sks: 2 },
  { code: 'CW6552022553', name: 'DEVOPS AND CI/CD PIPELINES', sks: 2 },
  { code: 'CW6552022555', name: 'ADVANCED SOFTWARE DESIGN', sks: 2 },
  // Konsentrasi Jaringan (JK)
  { code: 'CW6552022556', name: 'ADVANCED NETWORK SECURITY', sks: 2 },
  { code: 'CW6552022558', name: 'ETHICAL HACKING', sks: 2 },
  { code: 'CW6552022560', name: 'SECURITY GRC', sks: 2 },
  // Konsentrasi AI
  { code: 'CW6552022546', name: 'APPLIED MACHINE LEARNING', sks: 2 },
  { code: 'CW6552022548', name: 'DATA ENGINEERING', sks: 2 },
  { code: 'CW6552022550', name: 'MATHEMATICS FOR AI', sks: 2 }
];

export const initialRooms = [
  { id: 1, name: 'Lab Komputer ', capacity: 25 },
  { id: 2, name: 'Lab Jaringan', capacity: 30 },
  { id: 3, name: 'Ruang 3.1', capacity: 30 },
  { id: 4, name: 'Ruang 3.2', capacity: 30 },
  { id: 5, name: 'Ruang 3.3', capacity: 30 }
];

export const initialTimeSlots = [
  'Senin 08:00-10:00',
  'Senin 10:30-12:30',
  'Senin 13:00-15:00',
  'Selasa 08:00-10:00',
  'Selasa 10:30-12:30',
  'Selasa 13:00-15:00',
  'Rabu 08:00-10:00',
  'Rabu 10:30-12:30',
  'Kamis 08:00-10:00',
  'Kamis 10:30-12:30',
  'Jumat 08:00-10:00'
];