# 🏥 CityCare — Modern Clinic Management System

A comprehensive, role-based clinical operations platform built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **Shadcn UI**. Designed specifically for outpatient medical and dental practices, CityCare streamlines workflows across administration, doctors, front desk receptionists, and patients.

---

## 📑 Table of Contents

- [Overview & Goal](#-overview--goal)
- [Key Portals & Features](#-key-portals--features)
  - [1. Clinic Admin Dashboard](#1-clinic-admin-dashboard-dashboard)
  - [2. Doctor Clinical Portal](#2-doctor-clinical-portal-doctorslug)
  - [3. Receptionist & Front Desk Portal](#3-receptionist--front-desk-portal-receptionistslug)
  - [4. Patient Self-Service Portal](#4-patient-self-service-portal-patientid)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Getting Started](#-getting-started)
- [Demo Credentials](#-demo-credentials)
- [Available Scripts](#-available-scripts)
- [License](#-license)

---

## 🎯 Overview & Goal

Medical and dental clinics often face operational bottlenecks caused by disjointed systems: paper queues, fragmented patient histories, manual commission calculations, and lack of real-time visibility between the front desk and consultation rooms.

**CityCare** solves this by unifying four distinct workflows into a cohesive, responsive web application:
- **Operations & Management**: Centralized oversight of staff, inventory, billing, appointments, and doctors.
- **Clinical Efficiency**: Streamlined consultation notes, digital prescriptions, and an interactive **FDI Odontogram (Tooth Chart)** for dental procedures.
- **Front Desk Agility**: Live token queues, emergency priority triage, rapid patient registration with duplicate detection, and SMS communication templates.
- **Patient Experience**: Self-service portal for tracking treatment progress, reviewing invoices, and scheduling appointments.

---

## ✨ Key Portals & Features

### 1. Clinic Admin Dashboard (`/dashboard`)
*Central command center for clinic management and financial operations.*

- **Executive Analytics**: Real-time KPI summary with animated slot counters for total doctors, active patients, daily visits, low-stock alerts, and all-time revenue collection.
- **Doctor Management**: Complete physician directory with specialties, consultation fees, commission percentage rates, room assignments, and weekly duty hours.
- **Patient Registry**: Master medical records index (MRN, NID, blood group, chronic conditions, emergency contacts, and family grouping codes).
- **Appointment Scheduler**: Central appointment calendar with token tracking, status filtering (scheduled, completed, cancelled, no-show), and walk-in vs. online booking classification.
- **Services & Packages**: Configurable procedure catalog with pricing, estimated duration, and discounted bundling (e.g., Full Dental Checkup, Root Canal Package).
- **Billing & POS**: Itemized invoicing system supporting multi-tier discounts, due-balance tracking, and local payment methods (Cash, bKash, Nagad, Card).
- **Prescriptions & Treatments**: Digital repository of generated prescriptions, dosage instructions, diagnostic notes, and multi-sitting treatment plans.
- **Inventory & Consumables**: Medical supply inventory tracking with automatic minimum stock reorder thresholds, unit pricing, and supplier tracking.
- **Staff Directory**: Administrative, lab technician, accountant, and nursing staff rosters with assigned work shifts.
- **Reports & Analytics**: Comprehensive financial reporting, revenue distribution, doctor commission calculations, and appointment completion rates.
- **Clinic Settings**: Customization of clinic profile, tax rates, currency (BDT), working hours, and letterhead configurations.

---

### 2. Doctor Clinical Portal (`/doctor/[slug]`)
*Dedicated clinical workspace optimized for doctors and dental specialists.*

- **Doctor Dashboard**: Personalized view of today's patient queue, scheduled appointments, next patient in line, and high-priority medical alerts.
- **Interactive Odontogram (Tooth Chart)**: 32-tooth adult dental chart mapped across all four quadrants (FDI system) for interactive selection, notation, and procedure mapping.
- **Consultation & Visit Entry**:
  - Diagnosis recording and chief complaint logging.
  - Medication prescribing with dosage, frequency, duration, and meal-timing presets.
  - Lab test recommendations and follow-up date scheduling.
- **Earnings & Commission Calculator**:
  - Monthly gross revenue, doctor share based on contract commission %, clinic share, and historical payout status.
- **Leave & Availability Management**:
  - Submit leave requests (Sick, Personal, Conference) and inspect approval status.
- **Patient History**: Full timeline of past visits, active prescriptions, and prior treatment sittings.

---

### 3. Receptionist & Front Desk Portal (`/receptionist/[slug]`)
*Front desk hub for managing patient intake, physical queues, and cash collection.*

- **Live Waiting Room Queue**: Real-time token dispatching, status transitions (*Waiting* → *In-Progress* → *Completed* → *No-Show*), and room routing.
- **Priority Triage**: Flag elderly, pediatric, or acute emergency cases with priority status to advance them in the queue.
- **Fast Patient Registration**:
  - Instant duplicate prevention via phone/NID check.
  - Household linkage through shared Family Codes.
  - Direct appointment assignment upon registration.
- **Billing Desk**: Point-of-sale collection for invoices, partial payments, and digital receipt generation.
- **Document & File Intake**: Upload patient referral letters, external lab PDFs, and monitor pre-consultation visit checklists (vitals taken, physical file pulled).
- **Communication Center**: Quick SMS notifications using pre-built templates (*Doctor running late*, *Appointment reminder*, *Payment reminder*, *Follow-up due*).

---

### 4. Patient Self-Service Portal (`/patient/[id]`)
*Patient-facing portal for seamless access to personal health records.*

- **Frictionless Authentication**: Simulated phone or email OTP verification.
- **Patient Dashboard**: Upcoming appointment countdown, pending invoices, recent prescription timeline, and linked family members.
- **Appointment Booking**: Online scheduling with doctor selection, date/time picker, and reason for consultation.
- **Treatment Plan Visualizer**: Multi-sitting dental progress tracker with interactive tooth mapping showing completed vs. pending procedures.
- **Billing & Invoices**: Detailed breakdown of service and lab charges, payment receipts, and balance dues.
- **Health Profile**: Allergies, blood group, medical history, and emergency contact details.

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, Server & Client Components) |
| **UI Runtime** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/), [PostCSS](https://postcss.org/), `tw-animate-css` |
| **Component Primitives** | [Shadcn UI](https://ui.shadcn.com/) (`base-sera` style) built on top of `@base-ui/react` |
| **Icons** | [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/react`) |
| **Animations & Transitions** | [Framer Motion](https://www.framer.com/motion/) (Cascading digit reels & staggered fade-ins) |
| **Charts & Visualizations** | [Recharts](https://recharts.org/) |
| **Utilities** | `date-fns`, `clsx`, `tailwind-merge`, `sonner` |
| **Package Manager** | [pnpm](https://pnpm.io/) |

---

## 📁 Project Architecture

```plaintext
clinic-management/
├── app/
│   ├── (dashboard)/            # Admin & Operations Portal
│   │   ├── dashboard/          # Analytics, Appointments, Doctors, Patients,
│   │   │                       # Billing, Inventory, Staff, Reports, Settings
│   │   └── layout.tsx          # Collapsible Admin Shell & Navigation
│   ├── doctor/                 # Doctor Clinical Portal
│   │   ├── [slug]/             # Doctor-specific dashboard, Odontogram visit
│   │   │                       # entry, earnings, appointments, patients, leave
│   │   └── page.tsx            # Doctor portal login & profile selector
│   ├── receptionist/           # Front Desk Receptionist Portal
│   │   ├── [slug]/             # Live Token Queue, Patient intake, Invoicing,
│   │   │                       # Document checklists, SMS communication
│   │   └── page.tsx            # Receptionist login & staff selector
│   ├── patient/                # Patient Self-Service Portal
│   │   ├── [id]/               # Patient dashboard, booking, dental treatment
│   │   │                       # progress, invoice history, profile
│   │   └── page.tsx            # Phone/Email OTP sign-in flow
│   ├── globals.css             # OKLCH design tokens & Tailwind CSS v4 setup
│   ├── layout.tsx              # Root HTML, Geist & Oxanium fonts, ThemeProvider
│   └── page.tsx                # Application root page
├── components/
│   ├── ui/                     # 40+ Shadcn UI primitives (dialog, table, etc.)
│   ├── app-sidebar.tsx         # Operations administration sidebar
│   ├── doctor-sidebar.tsx      # Clinical doctor navigation sidebar
│   ├── receptionist-sidebar.tsx# Front desk queue navigation sidebar
│   ├── patient-sidebar.tsx     # Patient self-service navigation sidebar
│   ├── animated-number.tsx     # Slot-reel counter component
│   ├── fade-in.tsx             # Staggered section entrance transitions
│   └── theme-provider.tsx      # next-themes provider
├── hooks/
│   └── use-mobile.ts           # Responsive mobile breakpoint detection
├── lib/
│   ├── mock-data.ts            # Realistic healthcare mock dataset & TypeScript models
│   └── utils.ts                # Class merging helper (clsx + tailwind-merge)
├── types/
│   └── phosphor-icons.d.ts     # Type declarations for Phosphor Icons
├── public/                     # Static icons, logos, and favicons
├── components.json             # Shadcn UI configuration
├── eslint.config.mjs           # ESLint 9 configuration
├── next.config.ts              # Next.js configuration
├── package.json                # Project dependencies and npm scripts
└── tsconfig.json               # TypeScript strict configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.x` or later
- **pnpm**: `v9.x` or later (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/BISHAL120/Clinic-Management.git
cd Clinic-Management
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Start the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Demo Credentials

All portals contain pre-configured demo accounts for immediate testing:

### 1. Admin Dashboard
- URL: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
- Access: Direct access without authentication in demo mode.

### 2. Doctor Portal
- URL: [http://localhost:3000/doctor](http://localhost:3000/doctor)
- **Demo Email**: `kamal.hossain@clinic.com` (or any email in `doctors` list)
- **Password**: Any string of 4+ characters (e.g. `1234`)
- *Doctors available*: Dr. Kamal Hossain (Dentist), Dr. Sarah Rahman (Cardiologist), Dr. Fatima Begum (Endodontist), Dr. Mahmud Karim (Oral Surgeon).

### 3. Receptionist Portal
- URL: [http://localhost:3000/receptionist](http://localhost:3000/receptionist)
- **Demo Email**: `shamima@clinic.com` or `momena@clinic.com`
- **Password**: Any string of 4+ characters (e.g. `1234`)

### 4. Patient Portal
- URL: [http://localhost:3000/patient](http://localhost:3000/patient)
- **Demo Phone**: `+880 1711-111111`
- **Demo Email**: `ariful@email.com`
- **OTP**: Any 6-digit code (e.g. `123456`)

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Next.js development server with hot reloading |
| `pnpm build` | Compiles the production application bundle |
| `pnpm start` | Launches the production server |
| `pnpm typecheck` | Executes `tsc --noEmit` to validate TypeScript types |
| `pnpm lint` | Runs ESLint to inspect code quality and conventions |
| `pnpm format` | Formats all `.ts` and `.tsx` files using Prettier |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
