'use client'
// @ts-nocheck
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

// ─── SINGLE SOURCE OF TRUTH — edit TASKS_JSON to change all tasks ─────────────
const TASKS_JSON = {
  "meta": {
    "project": "dentdz",
    "branches": [
      "main","feat/appointment-workflow","feat/patient-management",
      "feat/patient-portal","feat/permissions-roles","feat/calendar-scheduling",
      "feat/notifications-sms","feat/procedures-stock","feat/lab-work",
      "feat/prescriptions","feat/payments-invoices","feat/analytics-reports",
      "feat/backup-security","feat/document-management","feat/pwa-mobile",
      "feat/ux-ui","content/marketing","content/social-media"
    ],
    "categories": ["Dev","Design/UX","Content","Marketing"],
    "priorities": ["High","Medium","Low"],
    "labels": [
      "Appointment","Patient","Portal","Auth","Permissions","Calendar","SMS",
      "Notifications","PWA","Stock","Lab","Prescription","PDF","Payments",
      "Invoice","Analytics","Reports","Backup","Security","Documents","Mobile",
      "UX","UI","API","DB","Workflow","Marketing","Social","Video","Multilang"
    ]
  },
  "tasks": [
    {"id":"apt-001","title":"Decouple appointments from treatments on booking","desc":"Redesign booking flow so receptionists can create appointments without linking a treatment. Treatment association becomes optional and can be added later by a doctor.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/appointment-workflow","labels":["Appointment","Workflow","DB"],"subtasks":[{"id":"apt-001-s1","title":"Update DB schema — make treatment FK nullable on appointments","done":false},{"id":"apt-001-s2","title":"Update appointment creation API endpoint","done":false},{"id":"apt-001-s3","title":"Update frontend booking form to remove required treatment field","done":false},{"id":"apt-001-s4","title":"Add 'Link Treatment' action on appointment detail page","done":false}]},
    {"id":"apt-002","title":"Receptionist quick-book appointment UI","desc":"Simple, fast booking form for receptionists: patient search, date/time picker, doctor selection, optional notes. No treatment required.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/appointment-workflow","labels":["Appointment","UI","UX"],"subtasks":[{"id":"apt-002-s1","title":"Wireframe quick-book modal","done":false},{"id":"apt-002-s2","title":"Design patient search autocomplete component","done":false},{"id":"apt-002-s3","title":"Design time slot picker","done":false}]},
    {"id":"apt-003","title":"Doctor treatment linking on appointment detail","desc":"Allow doctors to open an existing appointment and associate one or more treatments. Save partial or full treatment details at any time.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/appointment-workflow","labels":["Appointment","Workflow","API"],"subtasks":[{"id":"apt-003-s1","title":"Build treatment selector on appointment detail page","done":false},{"id":"apt-003-s2","title":"API endpoint: PATCH /appointments/:id/treatments","done":false},{"id":"apt-003-s3","title":"Show treatment badge on appointment card when linked","done":false}]},
    {"id":"pat-001","title":"Complete patient profile — personal & health data","desc":"Full patient profile: name, DOB, gender, phone, email, address, allergies, current medications, chronic conditions, blood type, emergency contact.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/patient-management","labels":["Patient","DB","API"],"subtasks":[{"id":"pat-001-s1","title":"DB schema: patients, health_history, medications, allergies tables","done":false},{"id":"pat-001-s2","title":"CRUD API for patient profiles","done":false},{"id":"pat-001-s3","title":"Patient profile form with validation","done":false},{"id":"pat-001-s4","title":"Medical history section with add/edit/delete entries","done":false}]},
    {"id":"pat-002","title":"Patient summary dashboard","desc":"At-a-glance dashboard per patient: recent appointments, active treatments, outstanding balance, prescriptions, lab results, uploaded documents.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/patient-management","labels":["Patient","UI","UX"],"subtasks":[{"id":"pat-002-s1","title":"Design patient summary card layout","done":false},{"id":"pat-002-s2","title":"Recent activity timeline component","done":false},{"id":"pat-002-s3","title":"Quick stats row: appointments, balance, prescriptions","done":false}]},
    {"id":"pat-003","title":"Patient timeline — simplified navigation","desc":"Chronological timeline of all interactions: appointments, treatments, payments, documents, lab results. Filterable by type and date range.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/patient-management","labels":["Patient","UI","Workflow"],"subtasks":[{"id":"pat-003-s1","title":"Timeline data aggregation API","done":false},{"id":"pat-003-s2","title":"Timeline UI component with filter tabs","done":false},{"id":"pat-003-s3","title":"Collapse/expand entries by month","done":false}]},
    {"id":"portal-001","title":"Patient portal — optional account creation","desc":"Patients can create an account via email or phone. Clinic can also generate a URL-based access link with no account needed.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/patient-portal","labels":["Portal","Auth","API"],"subtasks":[{"id":"portal-001-s1","title":"Patient auth: register/login with email+phone","done":false},{"id":"portal-001-s2","title":"Generate secure URL token for link-based access","done":false},{"id":"portal-001-s3","title":"Portal session management and expiry","done":false}]},
    {"id":"portal-002","title":"Patient portal — view appointments & history","desc":"Patients can see upcoming and past appointments, treatment summaries, and visit notes shared by the clinic.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/patient-portal","labels":["Portal","Appointment","Patient"],"subtasks":[{"id":"portal-002-s1","title":"Portal appointments list page","done":false},{"id":"portal-002-s2","title":"Appointment detail view for patients","done":false},{"id":"portal-002-s3","title":"Treatment summary read-only view","done":false}]},
    {"id":"portal-003","title":"Patient portal — reschedule & cancel (clinic-controlled)","desc":"If clinic enables it, patients can request to reschedule or cancel. Clinic receives notification and confirms.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/patient-portal","labels":["Portal","Appointment","Notifications"],"subtasks":[{"id":"portal-003-s1","title":"Clinic setting: enable/disable patient rescheduling","done":false},{"id":"portal-003-s2","title":"Patient reschedule request flow","done":false},{"id":"portal-003-s3","title":"Staff notification on reschedule request","done":false},{"id":"portal-003-s4","title":"Confirm/reject workflow for clinic staff","done":false}]},
    {"id":"portal-004","title":"Patient portal — prescriptions, documents, lab results","desc":"Patients can access their prescriptions, uploaded documents, and lab results shared by the clinic. Download and print available.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/patient-portal","labels":["Portal","Prescription","Lab","Documents"],"subtasks":[{"id":"portal-004-s1","title":"Prescriptions tab in portal","done":false},{"id":"portal-004-s2","title":"Documents tab: filtered view of shared docs","done":false},{"id":"portal-004-s3","title":"Lab results tab with status and file download","done":false}]},
    {"id":"portal-005","title":"Patient portal — UX design","desc":"Clean, mobile-first portal UI. Simple navigation: appointments, documents, prescriptions, lab results.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/patient-portal","labels":["Portal","UX","UI","Mobile"],"subtasks":[{"id":"portal-005-s1","title":"Portal wireframes (mobile + desktop)","done":false},{"id":"portal-005-s2","title":"Design system for patient-facing UI","done":false},{"id":"portal-005-s3","title":"Responsive implementation","done":false}]},
    {"id":"perm-001","title":"Custom permissions system — replace rigid roles","desc":"Clinic owner can define any role and assign granular permissions per feature area: appointments, patients, payments, documents, stock.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/permissions-roles","labels":["Permissions","Auth","Security","DB"],"subtasks":[{"id":"perm-001-s1","title":"DB schema: roles, permissions, role_permissions tables","done":false},{"id":"perm-001-s2","title":"Permission enum: define all granular actions","done":false},{"id":"perm-001-s3","title":"Middleware: enforce permission checks on all API routes","done":false},{"id":"perm-001-s4","title":"Owner role management UI: create/edit roles","done":false},{"id":"perm-001-s5","title":"Assign permissions per role with toggle UI","done":false},{"id":"perm-001-s6","title":"Assign role to staff members","done":false}]},
    {"id":"perm-002","title":"Permissions UX — role management interface","desc":"Clean permissions matrix UI: rows = permissions, columns = roles. Toggle access. Preview what each role can/can't do.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/permissions-roles","labels":["Permissions","UI","UX"],"subtasks":[{"id":"perm-002-s1","title":"Permissions matrix grid design","done":false},{"id":"perm-002-s2","title":"Role preview panel","done":false},{"id":"perm-002-s3","title":"Mobile-friendly permissions editor","done":false}]},
    {"id":"cal-001","title":"Visual calendar — day, week, month views","desc":"Full calendar with day/week/month views. Events represent appointments. Color-coded by treatment type, urgency, or lab work.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/calendar-scheduling","labels":["Calendar","Appointment","UI"],"subtasks":[{"id":"cal-001-s1","title":"Integrate calendar library (FullCalendar or custom)","done":false},{"id":"cal-001-s2","title":"Day view with hourly slots and doctor columns","done":false},{"id":"cal-001-s3","title":"Week view with multi-doctor support","done":false},{"id":"cal-001-s4","title":"Month view with appointment count per day","done":false},{"id":"cal-001-s5","title":"Color-coding logic per appointment type","done":false}]},
    {"id":"cal-002","title":"Drag-and-drop appointment rescheduling on calendar","desc":"Staff can drag an appointment block to a new time slot or date. Confirmation dialog before saving.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/calendar-scheduling","labels":["Calendar","Appointment","Workflow"],"subtasks":[{"id":"cal-002-s1","title":"Enable drag-and-drop on calendar events","done":false},{"id":"cal-002-s2","title":"Conflict detection on drop (doctor availability)","done":false},{"id":"cal-002-s3","title":"Confirm reschedule dialog with summary","done":false},{"id":"cal-002-s4","title":"Trigger optional SMS/notification on reschedule","done":false}]},
    {"id":"cal-003","title":"Waiting room / real-time queue system","desc":"Live queue view for staff: patients checked-in, waiting, in-treatment, done. Status updates in real time. Doctor can see who's next.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/calendar-scheduling","labels":["Calendar","Workflow","Notifications"],"subtasks":[{"id":"cal-003-s1","title":"Queue status enum: waiting, called, in-treatment, done","done":false},{"id":"cal-003-s2","title":"Real-time updates via WebSocket or polling","done":false},{"id":"cal-003-s3","title":"Waiting room UI for reception desk","done":false},{"id":"cal-003-s4","title":"Doctor queue panel: next patient card","done":false}]},
    {"id":"cal-004","title":"Calendar UX design — scheduling interface","desc":"Design the calendar views, appointment blocks, and drag interactions. Clear visual hierarchy for doctor, time, and treatment type.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/calendar-scheduling","labels":["Calendar","UI","UX"],"subtasks":[{"id":"cal-004-s1","title":"Calendar views wireframes (day/week/month)","done":false},{"id":"cal-004-s2","title":"Appointment block design with color system","done":false},{"id":"cal-004-s3","title":"Waiting room queue UI design","done":false}]},
    {"id":"sms-001","title":"SMS appointment reminder integration","desc":"Automated SMS sent 24h and 2h before appointment. Configurable timing and message templates per clinic. Integrate with SMS provider.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/notifications-sms","labels":["SMS","Notifications","API"],"subtasks":[{"id":"sms-001-s1","title":"Choose and integrate SMS provider","done":false},{"id":"sms-001-s2","title":"SMS scheduler: cron job for upcoming appointments","done":false},{"id":"sms-001-s3","title":"Configurable reminder timing in clinic settings","done":false},{"id":"sms-001-s4","title":"SMS delivery status tracking and logs","done":false}]},
    {"id":"sms-002","title":"SMS template management","desc":"Clinic can create and edit SMS templates with variables: {patient_name}, {date}, {time}, {doctor}, {clinic_name}. Preview before saving.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/notifications-sms","labels":["SMS","Workflow"],"subtasks":[{"id":"sms-002-s1","title":"Template editor with variable insertion","done":false},{"id":"sms-002-s2","title":"Template preview with sample data","done":false},{"id":"sms-002-s3","title":"Assign templates to reminder triggers","done":false}]},
    {"id":"sms-003","title":"PWA push notifications for patients","desc":"Browser push notifications: appointment reminders, queue updates, cancellations. Works after permission grant on any device.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/notifications-sms","labels":["PWA","Notifications","Mobile"],"subtasks":[{"id":"sms-003-s1","title":"Service worker setup for push notifications","done":false},{"id":"sms-003-s2","title":"Push subscription management API","done":false},{"id":"sms-003-s3","title":"Notification triggers: reminder, queue change, cancel","done":false}]},
    {"id":"sms-004","title":"Internal staff notification system","desc":"In-app notifications for clinic staff: new appointment, patient arrival, lab result ready, low stock alert. Notification center with read/unread.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/notifications-sms","labels":["Notifications","Workflow"],"subtasks":[{"id":"sms-004-s1","title":"Notifications DB table and API","done":false},{"id":"sms-004-s2","title":"Notification center UI (bell icon + dropdown)","done":false},{"id":"sms-004-s3","title":"Real-time delivery via WebSocket","done":false}]},
    {"id":"sms-005","title":"SMS copy for all treatment types","desc":"Write 15+ SMS templates in French and Arabic: check-up, orthodontics, surgery, follow-up, cancellation, rescheduling.","category":"Content","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/notifications-sms","labels":["SMS","Multilang"],"subtasks":[{"id":"sms-005-s1","title":"French SMS templates (all types)","done":false},{"id":"sms-005-s2","title":"Arabic SMS templates (all types)","done":false},{"id":"sms-005-s3","title":"Review and tone consistency check","done":false}]},
    {"id":"stock-001","title":"Procedure catalog with CRUD","desc":"Manage all dental procedures: name, category, default price, linked stock items, duration. Searchable and filterable.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/procedures-stock","labels":["Stock","Workflow","DB"],"subtasks":[{"id":"stock-001-s1","title":"DB schema: procedures, procedure_stock_items","done":false},{"id":"stock-001-s2","title":"CRUD API for procedures","done":false},{"id":"stock-001-s3","title":"Procedure management UI","done":false},{"id":"stock-001-s4","title":"Link stock items to procedures","done":false}]},
    {"id":"stock-002","title":"Stock inventory management","desc":"Full inventory: item name, category, quantity, unit, supplier, reorder level. Manual add/edit/delete. Stock movement history log.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/procedures-stock","labels":["Stock","DB","API"],"subtasks":[{"id":"stock-002-s1","title":"DB schema: inventory_items, stock_movements, suppliers","done":false},{"id":"stock-002-s2","title":"CRUD API for inventory","done":false},{"id":"stock-002-s3","title":"Stock inventory list UI with search/filter","done":false},{"id":"stock-002-s4","title":"Stock history log view per item","done":false}]},
    {"id":"stock-003","title":"Auto-deduct stock when procedure is performed","desc":"When a procedure is marked done, automatically deduct linked stock items from inventory. Log deduction with timestamp and patient ref.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/procedures-stock","labels":["Stock","Workflow","API"],"subtasks":[{"id":"stock-003-s1","title":"Deduction trigger on procedure completion","done":false},{"id":"stock-003-s2","title":"Stock deduction API with rollback on error","done":false},{"id":"stock-003-s3","title":"Deduction log entry with audit trail","done":false}]},
    {"id":"stock-004","title":"Low-stock alerts and supplier tracking","desc":"Alert staff when items fall below reorder level. Supplier contact stored per item. Generate reorder list PDF.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/procedures-stock","labels":["Stock","Notifications","PDF"],"subtasks":[{"id":"stock-004-s1","title":"Reorder level threshold check job","done":false},{"id":"stock-004-s2","title":"Low-stock notification to staff","done":false},{"id":"stock-004-s3","title":"Supplier management: add/edit/link to items","done":false},{"id":"stock-004-s4","title":"Export reorder list as PDF","done":false}]},
    {"id":"lab-001","title":"Lab work request management","desc":"Create lab requests linked to patients: lab type, submission date, expected return, status. Track from doctor or reception.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/lab-work","labels":["Lab","Workflow","DB"],"subtasks":[{"id":"lab-001-s1","title":"DB schema: lab_requests, lab_results","done":false},{"id":"lab-001-s2","title":"CRUD API for lab requests","done":false},{"id":"lab-001-s3","title":"Lab request list UI with status filters","done":false},{"id":"lab-001-s4","title":"Status update flow: pending → sent → received","done":false}]},
    {"id":"lab-002","title":"Lab result upload and linking","desc":"Upload lab result files (PDF, image) linked to a patient and request. Viewable from patient profile and doctor dashboard.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/lab-work","labels":["Lab","Documents","API"],"subtasks":[{"id":"lab-002-s1","title":"File upload API for lab results","done":false},{"id":"lab-002-s2","title":"Link uploaded file to lab request","done":false},{"id":"lab-002-s3","title":"Notify doctor when result is uploaded","done":false}]},
    {"id":"lab-003","title":"Lab work dashboard view","desc":"Dashboard widget: pending lab work, overdue requests, recently received results. For doctors and receptionists.","category":"Design/UX","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/lab-work","labels":["Lab","UI","Analytics"],"subtasks":[{"id":"lab-003-s1","title":"Lab work status widget design","done":false},{"id":"lab-003-s2","title":"Overdue lab request highlight","done":false}]},
    {"id":"lab-004","title":"Lab cost tracking","desc":"Track cost per lab request. Link to patient account for billing. Monthly lab expense summary in reports.","category":"Dev","priority":"Low","column":"backlog","due":"","assignee":"","branch":"feat/lab-work","labels":["Lab","Payments","Analytics"],"subtasks":[{"id":"lab-004-s1","title":"Add cost field to lab request","done":false},{"id":"lab-004-s2","title":"Lab cost summary in reports","done":false}]},
    {"id":"rx-001","title":"Prescription creation with reusable templates","desc":"Doctors write prescriptions: medications, dosage, duration, instructions. Save as template for common treatments. Link to patient and appointment.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/prescriptions","labels":["Prescription","Workflow","DB"],"subtasks":[{"id":"rx-001-s1","title":"DB schema: prescriptions, medications, templates","done":false},{"id":"rx-001-s2","title":"CRUD API for prescriptions","done":false},{"id":"rx-001-s3","title":"Prescription editor UI with medication search","done":false},{"id":"rx-001-s4","title":"Save-as-template functionality","done":false},{"id":"rx-001-s5","title":"Load template into new prescription","done":false}]},
    {"id":"rx-002","title":"Prescription PDF export with clinic branding","desc":"Branded PDF: clinic logo, doctor signature placeholder, patient info, medication list. Printable and shareable.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/prescriptions","labels":["Prescription","PDF"],"subtasks":[{"id":"rx-002-s1","title":"PDF generation library integration","done":false},{"id":"rx-002-s2","title":"Prescription PDF template design","done":false},{"id":"rx-002-s3","title":"Clinic logo and branding injection","done":false},{"id":"rx-002-s4","title":"Print and download actions","done":false}]},
    {"id":"rx-003","title":"Prescription UI — doctor prescription writer","desc":"Fast prescription UI: autocomplete medication names, dosage presets, clear layout. Optimised for speed during patient visit.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/prescriptions","labels":["Prescription","UI","UX"],"subtasks":[{"id":"rx-003-s1","title":"Prescription form wireframe","done":false},{"id":"rx-003-s2","title":"Medication autocomplete component","done":false},{"id":"rx-003-s3","title":"Template picker design","done":false}]},
    {"id":"pay-001","title":"Payment management — patient invoicing","desc":"Create invoices linked to treatments. Track paid/unpaid/partial. Record payments with method (cash, card, transfer). Outstanding balance calculation.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/payments-invoices","labels":["Payments","Invoice","DB"],"subtasks":[{"id":"pay-001-s1","title":"DB schema: invoices, payments, invoice_items","done":false},{"id":"pay-001-s2","title":"CRUD API for invoices and payments","done":false},{"id":"pay-001-s3","title":"Invoice creation UI with line items","done":false},{"id":"pay-001-s4","title":"Record payment modal (amount, method, date)","done":false},{"id":"pay-001-s5","title":"Outstanding balance display on patient profile","done":false}]},
    {"id":"pay-002","title":"Invoice PDF export with clinic branding","desc":"Branded invoice PDFs: clinic logo, patient info, itemised treatments, total, payment status, date. Download and print.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/payments-invoices","labels":["Invoice","PDF"],"subtasks":[{"id":"pay-002-s1","title":"Invoice PDF template design","done":false},{"id":"pay-002-s2","title":"PDF generation API for invoices","done":false},{"id":"pay-002-s3","title":"Download/print action on invoice detail","done":false}]},
    {"id":"pay-003","title":"Clinic expenses tracking","desc":"Log clinic expenses by category: rent, salaries, supplies, lab, utilities. Monthly expense summary.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/payments-invoices","labels":["Payments","Analytics"],"subtasks":[{"id":"pay-003-s1","title":"DB schema: expenses table","done":false},{"id":"pay-003-s2","title":"Expense CRUD API","done":false},{"id":"pay-003-s3","title":"Expense log UI","done":false}]},
    {"id":"pay-004","title":"Payments UI — invoices and receipts design","desc":"Clean payments section: invoice list, create invoice, record payment, payment history per patient. Overdue invoice indicators.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/payments-invoices","labels":["Payments","Invoice","UI"],"subtasks":[{"id":"pay-004-s1","title":"Invoice list page wireframe","done":false},{"id":"pay-004-s2","title":"Invoice detail and payment panel design","done":false},{"id":"pay-004-s3","title":"Overdue invoice highlight system","done":false}]},
    {"id":"ana-001","title":"Analytics dashboard — core 10 charts","desc":"Essential analytics: daily/weekly/monthly appointments, revenue, new vs returning patients, treatment distribution, payment collection rate, no-show rate.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/analytics-reports","labels":["Analytics","UI","API"],"subtasks":[{"id":"ana-001-s1","title":"Analytics data aggregation API endpoints","done":false},{"id":"ana-001-s2","title":"Chart library integration (Recharts or Chart.js)","done":false},{"id":"ana-001-s3","title":"Revenue chart (daily/weekly/monthly toggle)","done":false},{"id":"ana-001-s4","title":"Appointment volume chart","done":false},{"id":"ana-001-s5","title":"Treatment distribution pie/donut chart","done":false},{"id":"ana-001-s6","title":"Patient stats: new vs returning","done":false},{"id":"ana-001-s7","title":"Payment collection rate gauge","done":false},{"id":"ana-001-s8","title":"No-show/cancellation rate chart","done":false}]},
    {"id":"ana-002","title":"Expanded analytics — 50+ graphs","desc":"Full analytics suite: stock usage, lab stats, comparative periods, doctor performance, peak hours, expense breakdown, patient retention.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/analytics-reports","labels":["Analytics","Reports"],"subtasks":[{"id":"ana-002-s1","title":"Stock usage over time chart","done":false},{"id":"ana-002-s2","title":"Lab work volume and cost chart","done":false},{"id":"ana-002-s3","title":"Period comparison (this month vs last)","done":false},{"id":"ana-002-s4","title":"Doctor performance KPIs","done":false},{"id":"ana-002-s5","title":"Peak hours heatmap","done":false},{"id":"ana-002-s6","title":"Expense breakdown chart","done":false},{"id":"ana-002-s7","title":"Patient retention rate over time","done":false}]},
    {"id":"ana-003","title":"PDF report generation — financial and operational","desc":"Generate and export PDF reports: monthly financial summary, appointment report, stock report, patient statistics. Clinic branded.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/analytics-reports","labels":["Reports","PDF","Analytics"],"subtasks":[{"id":"ana-003-s1","title":"Report template engine setup","done":false},{"id":"ana-003-s2","title":"Financial report PDF template","done":false},{"id":"ana-003-s3","title":"Appointment report PDF template","done":false},{"id":"ana-003-s4","title":"Report scheduler: auto-generate monthly","done":false}]},
    {"id":"ana-004","title":"Audit logs — all staff actions tracked","desc":"Log every create/update/delete with: who, what, when, before/after values. Searchable audit log viewer for clinic owner.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/analytics-reports","labels":["Security","Backup","DB"],"subtasks":[{"id":"ana-004-s1","title":"Audit log DB schema and logging middleware","done":false},{"id":"ana-004-s2","title":"Audit log API with search/filter","done":false},{"id":"ana-004-s3","title":"Audit log viewer UI","done":false}]},
    {"id":"bak-001","title":"Automated and manual backup system","desc":"Schedule automatic daily/weekly database backups. Allow manual backup trigger from settings. Secure storage with retention policy.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/backup-security","labels":["Backup","Security","DB"],"subtasks":[{"id":"bak-001-s1","title":"Backup cron job setup (daily, weekly)","done":false},{"id":"bak-001-s2","title":"Backup storage and retention management","done":false},{"id":"bak-001-s3","title":"Manual backup trigger from admin settings","done":false},{"id":"bak-001-s4","title":"Backup status and history log in UI","done":false}]},
    {"id":"bak-002","title":"Data restore from backup","desc":"Allow clinic admin to restore from a specific backup point. Confirmation dialog with impact warning. Restore log entry.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/backup-security","labels":["Backup","Security"],"subtasks":[{"id":"bak-002-s1","title":"Restore API endpoint with validation","done":false},{"id":"bak-002-s2","title":"Restore confirmation and impact warning UI","done":false}]},
    {"id":"doc-001","title":"Centralized document storage","desc":"Upload and organize X-rays, lab results, treatment docs, prescriptions, consent forms per patient. Folder structure, tags, search.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/document-management","labels":["Documents","API","DB"],"subtasks":[{"id":"doc-001-s1","title":"File storage backend (S3 or local)","done":false},{"id":"doc-001-s2","title":"Document upload API with type validation","done":false},{"id":"doc-001-s3","title":"Document metadata: type, date, linked patient, tags","done":false},{"id":"doc-001-s4","title":"Document list with search, filter, folder view","done":false}]},
    {"id":"doc-002","title":"Staff document access with permissions","desc":"Staff can only access document types their role permits. Owner controls which roles can view/upload/delete specific document types.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/document-management","labels":["Documents","Permissions","Security"],"subtasks":[{"id":"doc-002-s1","title":"Permission gates on document API routes","done":false},{"id":"doc-002-s2","title":"Document type permission matrix in settings","done":false}]},
    {"id":"doc-003","title":"Document management UI design","desc":"Clean document library UI: grid/list view, folder navigation, upload zone, preview pane for images and PDFs.","category":"Design/UX","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/document-management","labels":["Documents","UI","UX"],"subtasks":[{"id":"doc-003-s1","title":"Document library wireframes","done":false},{"id":"doc-003-s2","title":"Preview pane for PDF/image files","done":false},{"id":"doc-003-s3","title":"Upload drag-and-drop zone design","done":false}]},
    {"id":"pwa-001","title":"Progressive Web App (PWA) setup","desc":"Configure PWA manifest, service worker, offline caching. App installable on desktop, tablet, and phone.","category":"Dev","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/pwa-mobile","labels":["PWA","Mobile"],"subtasks":[{"id":"pwa-001-s1","title":"Web app manifest setup","done":false},{"id":"pwa-001-s2","title":"Service worker with caching strategy","done":false},{"id":"pwa-001-s3","title":"Offline fallback page","done":false},{"id":"pwa-001-s4","title":"Install prompt for mobile users","done":false}]},
    {"id":"pwa-002","title":"Mobile-responsive UI — all core screens","desc":"Ensure all screens are fully responsive and touch-optimised: calendar, patient list, booking, payments, documents.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/pwa-mobile","labels":["Mobile","UI","UX"],"subtasks":[{"id":"pwa-002-s1","title":"Mobile audit of all screens","done":false},{"id":"pwa-002-s2","title":"Touch-optimised date/time pickers","done":false},{"id":"pwa-002-s3","title":"Bottom navigation for mobile app shell","done":false}]},
    {"id":"ux-001","title":"Main dashboard redesign — key metrics at a glance","desc":"Clinic home dashboard: today's appointments, revenue, queue status, pending lab work, low stock alerts, recent activity. Role-adaptive.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/ux-ui","labels":["UI","UX","Analytics"],"subtasks":[{"id":"ux-001-s1","title":"Dashboard widget layout design","done":false},{"id":"ux-001-s2","title":"Role-based dashboard content logic","done":false},{"id":"ux-001-s3","title":"Today's schedule widget","done":false},{"id":"ux-001-s4","title":"Alerts panel: low stock, overdue lab, unpaid invoices","done":false}]},
    {"id":"ux-002","title":"Settings page — clinic configuration","desc":"Clinic settings: currency, timezone, name/logo, portal permissions, SMS preferences, notification settings, backup schedule.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/ux-ui","labels":["UI","Workflow"],"subtasks":[{"id":"ux-002-s1","title":"Settings schema and API","done":false},{"id":"ux-002-s2","title":"General settings page UI","done":false},{"id":"ux-002-s3","title":"Portal settings section","done":false},{"id":"ux-002-s4","title":"Notification preferences section","done":false}]},
    {"id":"ux-003","title":"Multi-language support — FR, AR, EN","desc":"Full i18n: French (primary), Arabic (RTL support), English. Language switcher in settings. All strings externalised.","category":"Dev","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"feat/ux-ui","labels":["Multilang","UX"],"subtasks":[{"id":"ux-003-s1","title":"i18n library integration (i18next)","done":false},{"id":"ux-003-s2","title":"Extract all UI strings to translation files","done":false},{"id":"ux-003-s3","title":"French translations","done":false},{"id":"ux-003-s4","title":"Arabic translations + RTL layout","done":false},{"id":"ux-003-s5","title":"Language switcher in settings","done":false}]},
    {"id":"ux-004","title":"Global design system and component library","desc":"Unified design system: typography, spacing, colours, buttons, forms, modals, tables, cards. Consistent across all pages.","category":"Design/UX","priority":"High","column":"backlog","due":"","assignee":"","branch":"feat/ux-ui","labels":["UI","UX"],"subtasks":[{"id":"ux-004-s1","title":"Colour palette and typography system","done":false},{"id":"ux-004-s2","title":"Core UI components: Button, Input, Modal, Table","done":false},{"id":"ux-004-s3","title":"Form components with validation states","done":false},{"id":"ux-004-s4","title":"Storybook or component documentation","done":false}]},
    {"id":"mkt-001","title":"Patient management demo reel — social media","desc":"30–60s video showing patient profile creation, appointment booking, treatment linking, and document access in one flow.","category":"Marketing","priority":"High","column":"backlog","due":"","assignee":"","branch":"content/social-media","labels":["Marketing","Social","Video"],"subtasks":[{"id":"mkt-001-s1","title":"Script and storyboard for patient management reel","done":false},{"id":"mkt-001-s2","title":"Screen recording with demo data","done":false},{"id":"mkt-001-s3","title":"Video editing and captions (FR/AR)","done":false}]},
    {"id":"mkt-002","title":"Calendar scheduling demo reel","desc":"Reel showing day/week/month calendar views, drag-and-drop rescheduling, and waiting room queue in real time.","category":"Marketing","priority":"High","column":"backlog","due":"","assignee":"","branch":"content/social-media","labels":["Marketing","Social","Video"],"subtasks":[{"id":"mkt-002-s1","title":"Calendar feature script","done":false},{"id":"mkt-002-s2","title":"Screen recording of calendar interactions","done":false},{"id":"mkt-002-s3","title":"Edit and publish","done":false}]},
    {"id":"mkt-003","title":"Cloud benefits post — access anywhere, never lose data","desc":"Educational post/reel: clinic data in the cloud, any device, automatic backups, no data loss. Targeted at clinic owners.","category":"Marketing","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"content/social-media","labels":["Marketing","Social"],"subtasks":[{"id":"mkt-003-s1","title":"Copywriting for cloud benefits post (FR)","done":false},{"id":"mkt-003-s2","title":"Visual design for post carousel","done":false},{"id":"mkt-003-s3","title":"Arabic version of the post","done":false}]},
    {"id":"mkt-004","title":"Patient portal demo reel","desc":"Show patients how they access appointments, documents, prescriptions via the portal. No app download needed.","category":"Marketing","priority":"High","column":"backlog","due":"","assignee":"","branch":"content/social-media","labels":["Marketing","Social","Video","Portal"],"subtasks":[{"id":"mkt-004-s1","title":"Patient portal demo script","done":false},{"id":"mkt-004-s2","title":"Screen record portal flow","done":false},{"id":"mkt-004-s3","title":"Edit reel with FR voiceover or captions","done":false}]},
    {"id":"mkt-005","title":"Ramadan special campaign — scheduling content","desc":"Social media posts for Ramadan: flexible scheduling, adjusted hours, reminder messages. Culturally relevant design and copy.","category":"Marketing","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"content/social-media","labels":["Marketing","Social"],"subtasks":[{"id":"mkt-005-s1","title":"Ramadan campaign concept and copy (AR/FR)","done":false},{"id":"mkt-005-s2","title":"3 posts/stories design","done":false}]},
    {"id":"mkt-006","title":"Q2 social media content calendar","desc":"Plan 3 posts/week across Instagram and Facebook for April–June: feature highlights, tips, clinic culture, patient stories (consented).","category":"Marketing","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"content/social-media","labels":["Marketing","Social"],"subtasks":[{"id":"mkt-006-s1","title":"April content calendar","done":false},{"id":"mkt-006-s2","title":"May content calendar","done":false},{"id":"mkt-006-s3","title":"June content calendar","done":false}]},
    {"id":"cont-001","title":"Help centre articles for patient portal","desc":"10 FAQ articles: how to log in, view appointments, access prescriptions, download documents, update personal info, contact clinic.","category":"Content","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"content/marketing","labels":["Portal"],"subtasks":[{"id":"cont-001-s1","title":"Article: How to access the patient portal","done":false},{"id":"cont-001-s2","title":"Article: Viewing and managing appointments","done":false},{"id":"cont-001-s3","title":"Article: Accessing prescriptions and documents","done":false},{"id":"cont-001-s4","title":"Article: Contacting your clinic","done":false},{"id":"cont-001-s5","title":"6 remaining FAQ articles","done":false}]},
    {"id":"cont-002","title":"Treatment catalogue descriptions","desc":"Professional descriptions for 20+ dental treatments: consultation, scaling, filling, extraction, root canal, orthodontics, implants, whitening.","category":"Content","priority":"Low","column":"backlog","due":"","assignee":"","branch":"content/marketing","labels":["Portal"],"subtasks":[{"id":"cont-002-s1","title":"Consultation and check-up descriptions","done":false},{"id":"cont-002-s2","title":"Surgical treatments descriptions","done":false},{"id":"cont-002-s3","title":"Orthodontics and cosmetic treatments","done":false}]},
    {"id":"cont-003","title":"Onboarding guide for clinic admins","desc":"Step-by-step written guide for new clinic owners: initial setup, adding staff, permissions, first appointment, billing setup.","category":"Content","priority":"Medium","column":"backlog","due":"","assignee":"","branch":"content/marketing","labels":[],"subtasks":[{"id":"cont-003-s1","title":"Onboarding guide outline","done":false},{"id":"cont-003-s2","title":"Step-by-step written guide (FR)","done":false},{"id":"cont-003-s3","title":"Screenshots and annotations","done":false}]}
  ]
};

// ─── Derived config from JSON meta ────────────────────────────────────────────
const { categories: CATS, priorities: PRIS, labels: ALL_LABELS, branches: BRANCHES } = TASKS_JSON.meta;
const COLUMNS = [
  { id:"today", label:"Today", accent:"#f43f5e" },
  { id:"backlog", label:"Backlog", accent:"#6366f1" },
  { id:"inprogress", label:"In Progress", accent:"#f59e0b" },
  { id:"review", label:"Review / Test", accent:"#06b6d4" },
  { id:"done", label:"Done", accent:"#10b981" },
];
const CAT_CLR = {
  "Dev":       { bg:"#1a2540", ring:"#6366f1", text:"#a5b4fc" },
  "Design/UX": { bg:"#2a1535", ring:"#ec4899", text:"#f9a8d4" },
  "Content":   { bg:"#0f2a1a", ring:"#10b981", text:"#6ee7b7" },
  "Marketing": { bg:"#2a1508", ring:"#f97316", text:"#fdba74" },
};
const PRI_CLR = {
  "High":   { bg:"#350a0a", text:"#fca5a5", dot:"#ef4444" },
  "Medium": { bg:"#351a05", text:"#fdba74", dot:"#f97316" },
  "Low":    { bg:"#082a14", text:"#6ee7b7", dot:"#10b981" },
};
const LP = ["#6366f1","#ec4899","#10b981","#f59e0b","#06b6d4","#f97316","#8b5cf6","#14b8a6","#f43f5e","#84cc16","#3b82f6","#a855f7","#0ea5e9","#d946ef"];
const lc = l => LP[l.charCodeAt(0) % LP.length];
const uid = () => Math.random().toString(36).slice(2,10);
const fmtD = d => d ? new Date(d).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"2-digit"}) : null;
const overdue = (d,col) => d && col!=="done" && new Date(d)<new Date();
const iStyle = {width:"100%",background:"#111827",border:"1px solid #1e2d40",borderRadius:8,padding:"8px 11px",color:"#e2e8f0",fontSize:13,outline:"none",boxSizing:"border-box" as const,fontFamily:"inherit"};
const bPri = {background:"linear-gradient(135deg,#6366f1,#7c3aed)",color:"#fff",border:"none",borderRadius:8,padding:"9px 20px",fontSize:13,fontWeight:700,cursor:"pointer"};
const bSec = {background:"#111827",color:"#94a3b8",border:"1px solid #1e2d40",borderRadius:8,padding:"9px 20px",fontSize:13,fontWeight:600,cursor:"pointer"};

// ─── Sub-progress bar ─────────────────────────────────────────────────────────
function SubBar({ subtasks }) {
  if (!subtasks?.length) return null;
  const d = subtasks.filter(s=>s.done).length;
  const p = Math.round(d/subtasks.length*100);
  return (
    <div style={{marginTop:7}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
        <span style={{fontSize:9.5,color:"#334155",fontWeight:600,letterSpacing:"0.05em",textTransform:"uppercase"}}>Subtasks</span>
        <span style={{fontSize:9.5,color:"#334155"}}>{d}/{subtasks.length}</span>
      </div>
      <div style={{height:3,borderRadius:99,background:"#1a2233",overflow:"hidden"}}>
        <div style={{height:"100%",width:`${p}%`,background:p===100?"#10b981":"#6366f1",borderRadius:99,transition:"width .3s"}}/>
      </div>
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function Modal({ task, onSave, onClose }) {
  const isNew = !task?.id;
  const [f, setF] = useState(task || {title:"",desc:"",category:"Dev",priority:"Medium",due:"",assignee:"",branch:"feat/appointment-workflow",labels:[],column:"today",subtasks:[]});
  const [ns, setNs] = useState("");
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  const tgl = l => set("labels", f.labels.includes(l)?f.labels.filter(x=>x!==l):[...f.labels,l]);
  const tglSub = id => set("subtasks", f.subtasks.map(s=>s.id===id?{...s,done:!s.done}:s));
  const addSub = () => { if(ns.trim()){set("subtasks",[...f.subtasks,{id:uid(),title:ns.trim(),done:false}]);setNs("");} };
  const rmSub = id => set("subtasks", f.subtasks.filter(s=>s.id!==id));

  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()}
      style={{position:"fixed",inset:0,zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.8)",backdropFilter:"blur(8px)"}}>
      <div style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:16,padding:28,width:"min(600px,96vw)",maxHeight:"93vh",overflowY:"auto",boxShadow:"0 40px 100px rgba(0,0,0,0.95)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <h2 style={{margin:0,fontSize:16,fontWeight:800,color:"#f1f5f9",letterSpacing:"-0.02em"}}>{isNew?"New Task":"Edit Task"}</h2>
          <button onClick={onClose} style={{background:"#1e2d40",border:"none",color:"#64748b",cursor:"pointer",borderRadius:7,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>✕</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Fld l="Title"><input value={f.title} onChange={e=>set("title",e.target.value)} placeholder="One-line task title..." style={iStyle}/></Fld>
          <Fld l="Description"><textarea value={f.desc} onChange={e=>set("desc",e.target.value)} rows={3} placeholder="What needs to be done..." style={{...iStyle,resize:"vertical"}}/></Fld>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Fld l="Category"><select value={f.category} onChange={e=>set("category",e.target.value)} style={iStyle}>{CATS.map(c=><option key={c}>{c}</option>)}</select></Fld>
            <Fld l="Priority"><select value={f.priority} onChange={e=>set("priority",e.target.value)} style={iStyle}>{PRIS.map(p=><option key={p}>{p}</option>)}</select></Fld>
            <Fld l="Column / Status"><select value={f.column} onChange={e=>set("column",e.target.value)} style={iStyle}>{COLUMNS.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></Fld>
            <Fld l="Due Date"><input type="date" value={f.due} onChange={e=>set("due",e.target.value)} style={iStyle}/></Fld>
            <Fld l="Assigned To"><input value={f.assignee} onChange={e=>set("assignee",e.target.value)} placeholder="Name..." style={iStyle}/></Fld>
            <Fld l="GitHub Branch"><select value={f.branch} onChange={e=>set("branch",e.target.value)} style={iStyle}>{BRANCHES.map(b=><option key={b}>{b}</option>)}</select></Fld>
          </div>
          <Fld l="Labels">
            <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
              {ALL_LABELS.map(l=>(
                <button key={l} onClick={()=>tgl(l)}
                  style={{padding:"3px 9px",borderRadius:99,border:`1px solid ${f.labels.includes(l)?lc(l)+"bb":"#1e2d40"}`,background:f.labels.includes(l)?lc(l)+"22":"transparent",color:f.labels.includes(l)?lc(l):"#334155",fontSize:10,cursor:"pointer",fontWeight:600,transition:"all .12s"}}>
                  {l}
                </button>
              ))}
            </div>
          </Fld>
          <Fld l={`Subtasks — ${f.subtasks.filter(s=>s.done).length}/${f.subtasks.length} done`}>
            <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:8}}>
              {f.subtasks.map(s=>(
                <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,background:"#0d1628",borderRadius:8,padding:"6px 10px"}}>
                  <input type="checkbox" checked={s.done} onChange={()=>tglSub(s.id)} style={{accentColor:"#6366f1",cursor:"pointer",width:13,height:13,flexShrink:0}}/>
                  <span style={{flex:1,fontSize:12,color:s.done?"#334155":"#64748b",textDecoration:s.done?"line-through":"none",lineHeight:1.4}}>{s.title}</span>
                  <button onClick={()=>rmSub(s.id)} style={{background:"none",border:"none",color:"#334155",cursor:"pointer",fontSize:11,padding:0,lineHeight:1,flexShrink:0}}>✕</button>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:8}}>
              <input value={ns} onChange={e=>setNs(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSub()}
                placeholder="Add subtask, press Enter..." style={{...iStyle,fontSize:12}}/>
              <button onClick={addSub} style={{...bSec,padding:"8px 14px",fontSize:11,whiteSpace:"nowrap"}}>+ Add</button>
            </div>
          </Fld>
        </div>
        <div style={{display:"flex",gap:10,marginTop:24,justifyContent:"flex-end"}}>
          <button onClick={onClose} style={bSec}>Cancel</button>
          <button onClick={()=>{if(f.title.trim())onSave({...f,id:f.id||uid()});}} style={bPri}>{isNew?"Create Task":"Save Changes"}</button>
        </div>
      </div>
    </div>
  );
}
const Fld = ({l,children}) => (
  <div><label style={{display:"block",fontSize:10,fontWeight:700,color:"#334155",marginBottom:5,letterSpacing:"0.08em",textTransform:"uppercase"}}>{l}</label>{children}</div>
);

// ─── Task Card ────────────────────────────────────────────────────────────────
function Card({ task, onEdit, onDelete, onTogSub }) {
  const [hov, setHov] = useState(false);
  const cc = CAT_CLR[task.category] || CAT_CLR.Dev;
  const pc = PRI_CLR[task.priority] || PRI_CLR.Medium;
  const od = overdue(task.due, task.column);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{background:"#0b1120",border:`1px solid ${hov?"#1e3050":"#111d30"}`,borderLeft:`3px solid ${cc.ring}`,borderRadius:10,padding:"12px 13px",
        boxShadow:hov?"0 8px 30px rgba(0,0,0,0.5)":"none",transition:"border .15s, box-shadow .15s"}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:8,marginBottom:8}}>
        <span style={{fontSize:12.5,fontWeight:600,color:"#c4d3e8",lineHeight:1.4,flex:1}}>{task.title}</span>
        <div style={{display:"flex",gap:3,flexShrink:0,opacity:hov?1:0,transition:"opacity .15s"}}>
          <IB title="Edit" del={false} onClick={e=>{e.stopPropagation();onEdit(task);}}>✎</IB>
          <IB title="Delete" del={true} onClick={e=>{e.stopPropagation();onDelete(task.id);}}>✕</IB>
        </div>
      </div>
      <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:6}}>
        <Chip bg={cc.bg} color={cc.text}>{task.category}</Chip>
        <Chip bg={pc.bg} color={pc.text}><Dot c={pc.dot}/>{task.priority}</Chip>
        {od && <Chip bg="#350a0a" color="#fca5a5">⚠ Overdue</Chip>}
      </div>
      {task.labels?.length > 0 && (
        <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:6}}>
          {task.labels.map(l=><Tag key={l} l={l}/>)}
        </div>
      )}
      <SubBar subtasks={task.subtasks}/>
      {hov && (
        <div style={{borderTop:"1px solid #111d30",paddingTop:9,marginTop:8}}>
          {task.desc && <p style={{margin:"0 0 8px",fontSize:11,color:"#3d5270",lineHeight:1.55}}>{task.desc}</p>}
          <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:task.subtasks?.length?8:0}}>
            {task.due && <Meta ic="📅" mono={false} c={od?"#f87171":"#334155"}>{fmtD(task.due)}</Meta>}
            {task.assignee && <Meta ic="👤" mono={false} c="#334155">{task.assignee}</Meta>}
            {task.branch && <Meta ic="⎇" c="#334155" mono>{task.branch}</Meta>}
          </div>
          {task.subtasks?.length > 0 && (
            <div style={{display:"flex",flexDirection:"column",gap:3,marginTop:6}}>
              {task.subtasks.map(s=>(
                <label key={s.id} style={{display:"flex",alignItems:"flex-start",gap:7,cursor:"pointer"}}>
                  <input type="checkbox" checked={s.done} onChange={()=>onTogSub(task.id,s.id)}
                    style={{accentColor:"#6366f1",cursor:"pointer",width:12,height:12,marginTop:2,flexShrink:0}}/>
                  <span style={{fontSize:11,color:s.done?"#1e3050":"#334155",textDecoration:s.done?"line-through":"none",lineHeight:1.4}}>{s.title}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
const Chip = ({bg,color,children}) => <span style={{fontSize:9.5,padding:"2px 7px",borderRadius:99,background:bg,color,fontWeight:700,display:"inline-flex",alignItems:"center",letterSpacing:"0.03em",whiteSpace:"nowrap"}}>{children}</span>;
const Dot = ({c}) => <span style={{width:5,height:5,borderRadius:"50%",background:c,display:"inline-block",marginRight:4,flexShrink:0}}/>;
const Tag = ({l}) => <span style={{fontSize:9.5,padding:"1px 7px",borderRadius:99,background:lc(l)+"1e",color:lc(l),fontWeight:700}}>{l}</span>;
const Meta = ({ic,c,children,mono}) => <span style={{fontSize:10,color:c,display:"flex",alignItems:"center",gap:3,fontFamily:mono?"'Space Mono',monospace":"inherit"}}><span>{ic}</span>{children}</span>;
const IB = ({onClick,title,del,children}) => (
  <button title={title} onClick={onClick}
    style={{background:"none",border:"none",color:del?"#2a1010":"#1e3050",cursor:"pointer",fontSize:12,padding:"2px 4px",borderRadius:4,lineHeight:1,transition:"all .1s"}}
    onMouseEnter={(e: any)=>{(e.target as HTMLButtonElement).style.color=del?"#f87171":"#7c9cbf";e.target.style.background=del?"#350a0a":"#111d30";}}
    onMouseLeave={(e: any)=>{(e.target as HTMLButtonElement).style.color=del?"#2a1010":"#1e3050";e.target.style.background="none";}}>{children}</button>
);

// ─── Board Column ─────────────────────────────────────────────────────────────
function Col({ col, tasks, draggingId, onDragStart, onDragOver, onDrop, onEdit, onDelete, onTogSub, onAdd }) {
  const [over, setOver] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const allSubs = tasks.reduce((a,t)=>a+(t.subtasks?.length||0),0);
  const doneSubs = tasks.reduce((a,t)=>a+(t.subtasks?.filter(s=>s.done).length||0),0);
  const pct = allSubs ? Math.round(doneSubs/allSubs*100) : 0;
  
  return (
    <div style={{flex:"0 0 288px",minWidth:260,display:"flex",flexDirection:"column"}}>
      <div style={{padding:"11px 14px 10px",background:"#080d18",borderRadius:"12px 12px 0 0",borderBottom:`2px solid ${col.accent}`}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:7}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:col.accent,boxShadow:`0 0 10px ${col.accent}`}}/>
            <span style={{fontSize:11,fontWeight:800,color:"#4a6080",letterSpacing:"0.08em",textTransform:"uppercase"}}>{col.label}</span>
          </div>
          <div style={{display:"flex",gap:7,alignItems:"center"}}>
            <span style={{fontSize:11,fontWeight:700,color:col.accent,background:col.accent+"18",padding:"2px 9px",borderRadius:99}}>{tasks.length}</span>
            <button onClick={()=>onAdd(col.id)} style={{background:col.accent+"18",border:`1px solid ${col.accent}44`,borderRadius:6,color:col.accent,width:22,height:22,cursor:"pointer",fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700}}>+</button>
          </div>
        </div>
        <div style={{marginTop:8,display:"flex",alignItems:"center",gap:8}}>
          <div style={{flex:1,height:2,borderRadius:99,background:"#111d30",overflow:"hidden"}}>
            <div style={{height:"100%",width:`${pct}%`,background:col.accent,borderRadius:99,transition:"width .4s"}}/>
          </div>
          <span style={{fontSize:9,color:"#1e3050",fontWeight:600,minWidth:28,textAlign:"right"}}>{pct}%</span>
        </div>
      </div>
      <div
        onDragOver={e=>{e.preventDefault();setOver(true);}}
        onDragLeave={()=>{setOver(false);setDragOverIndex(null);}}
        onDrop={e=>{e.preventDefault();setOver(false);setDragOverIndex(null);onDrop(col.id,-1);}}
        style={{flex:1,padding:"9px 8px",background:over?col.accent+"0a":"transparent",border:`1px dashed ${over?col.accent+"55":"#0e1825"}`,borderTop:"none",borderRadius:"0 0 12px 12px",display:"flex",flexDirection:"column",gap:8,transition:"background .15s, border-color .15s"}}>
        {tasks.map((t,idx)=>(
          <div key={t.id}>
            <div
              draggable
              onDragStart={()=>onDragStart(t.id,col.id,idx)}
              onDragOver={e=>{e.preventDefault();e.stopPropagation();setDragOverIndex(idx);onDragOver(col.id,idx);}}
              onDragLeave={()=>setDragOverIndex(null)}
              onDrop={e=>{e.preventDefault();e.stopPropagation();setDragOverIndex(null);onDrop(col.id,idx);}}
              style={{opacity:draggingId===t.id?0.3:1,transition:"opacity .15s",cursor:"grab",position:"relative"}}>
              {dragOverIndex===idx && draggingId!==t.id && (
                <div style={{position:"absolute",top:-4,left:0,right:0,height:2,background:col.accent,borderRadius:99,zIndex:10}}/>
              )}
              <Card task={t} onEdit={onEdit} onDelete={onDelete} onTogSub={onTogSub}/>
            </div>
          </div>
        ))}
        {tasks.length===0&&<div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",color:"#111d30",fontSize:11,fontStyle:"italic",userSelect:"none"}}>Drop tasks here</div>}
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tasks, setTasks] = useState(TASKS_JSON.tasks);
  const [modal, setModal] = useState(null);
  const [delId, setDelId] = useState(null);
  const [q, setQ] = useState("");
  const [fCat, setFCat] = useState("All");
  const [fPri, setFPri] = useState("All");
  const [fLbl, setFLbl] = useState("All");
  const [fBr, setFBr] = useState("All");
  const [sort, setSort] = useState("none");
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [viewMode, setViewMode] = useState("workflow"); // "workflow" or "category"
  const drag = useRef(null);
  const dragSource = useRef({id:null,column:null,index:null});
  const dragTarget = useRef({column:null,index:null});

  // Load tasks from JSON file on mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const res = await fetch('/api/tasks');
        const data = await res.json();
        if (data.tasks) {
          setTasks(data.tasks);
        }
        setLoaded(true);
      } catch (error) {
        console.error('❌ Failed to load tasks:', error);
        setLoaded(true);
      }
    };
    loadTasks();
  }, []);

  // Auto-save to JSON file whenever tasks change
  useEffect(() => {
    if (!loaded) return; // Don't save on initial load
    
    const saveToFile = async () => {
      setSaving(true);
      try {
        await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tasks })
        });
        console.log('✅ Tasks saved to JSON');
      } catch (error) {
        console.error('❌ Failed to save tasks:', error);
      } finally {
        setTimeout(() => setSaving(false), 500);
      }
    };
    
    // Debounce saves - wait 1 second after last change
    const timer = setTimeout(saveToFile, 1000);
    return () => clearTimeout(timer);
  }, [tasks, loaded]);

  const save = t => { setTasks(ts=>ts.some(x=>x.id===t.id)?ts.map(x=>x.id===t.id?t:x):[...ts,t]); setModal(null); };
  const del = id => { setTasks(ts=>ts.filter(t=>t.id!==id)); setDelId(null); };
  const togSub = (tid,sid) => setTasks(ts=>ts.map(t=>t.id===tid?{...t,subtasks:t.subtasks.map(s=>s.id===sid?{...s,done:!s.done}:s)}:t));

  const handleDragStart = (id,column,index) => {
    dragSource.current = {id,column,index};
    drag.current = id;
  };

  const handleDragOver = (column,index) => {
    dragTarget.current = {column,index};
  };

  const handleDrop = (targetColumn,targetIndex) => {
    const sourceId = dragSource.current.id;
    const sourceColumn = dragSource.current.column;
    const sourceIndex = dragSource.current.index;

    if (!sourceId) return;

    setTasks(ts => {
      const newTasks = [...ts];
      const taskIndex = newTasks.findIndex(t=>t.id===sourceId);
      if (taskIndex === -1) return ts;

      const task = {...newTasks[taskIndex]};
      
      // If dropping in same column, reorder
      if (sourceColumn === targetColumn && targetIndex !== -1) {
        const colTasks = newTasks.filter(t=>t.column===targetColumn);
        const oldIndex = colTasks.findIndex(t=>t.id===sourceId);
        
        if (oldIndex !== -1 && oldIndex !== targetIndex) {
          // Remove from old position
          newTasks.splice(taskIndex, 1);
          
          // Calculate new position in full array
          const beforeTasks = newTasks.filter((t,i)=>t.column===targetColumn && i<targetIndex);
          const insertIndex = newTasks.findIndex(t=>t.column===targetColumn) + targetIndex;
          
          // Insert at new position
          newTasks.splice(insertIndex >= 0 ? insertIndex : newTasks.length, 0, task);
        }
      } else {
        // Moving to different column or to end of same column
        task.column = targetColumn;
        newTasks[taskIndex] = task;
        
        if (targetIndex !== -1 && sourceColumn !== targetColumn) {
          // Reorder in new column
          newTasks.splice(taskIndex, 1);
          const colTasks = newTasks.filter(t=>t.column===targetColumn);
          const insertIndex = newTasks.findIndex(t=>t.column===targetColumn) + targetIndex;
          newTasks.splice(insertIndex >= 0 ? insertIndex : newTasks.length, 0, task);
        }
      }
      
      return newTasks;
    });

    drag.current = null;
    dragSource.current = {id:null,column:null,index:null};
    dragTarget.current = {column:null,index:null};
  };

  const fil = tasks.filter(t=>{
    if(q&&!t.title.toLowerCase().includes(q.toLowerCase())&&!t.desc?.toLowerCase().includes(q.toLowerCase())) return false;
    if(fCat!=="All"&&t.category!==fCat) return false;
    if(fPri!=="All"&&t.priority!==fPri) return false;
    if(fLbl!=="All"&&!t.labels?.includes(fLbl)) return false;
    if(fBr!=="All"&&t.branch!==fBr) return false;
    return true;
  }).sort((a,b)=>sort==="due"?(a.due||"9")<(b.due||"9")?-1:1:sort==="priority"?PRIS.indexOf(a.priority)-PRIS.indexOf(b.priority):0);

  const byCol = id => fil.filter(t=>t.column===id);
  const byCat = cat => fil.filter(t=>t.category===cat);
  const total = tasks.length, done = tasks.filter(t=>t.column==="done").length;
  const tsub = tasks.reduce((a,t)=>a+(t.subtasks?.length||0),0);
  const dsub = tasks.reduce((a,t)=>a+(t.subtasks?.filter(s=>s.done).length||0),0);
  const pct = total ? Math.round(done/total*100) : 0;
  const hasF = q||fCat!=="All"||fPri!=="All"||fLbl!=="All"||fBr!=="All"||sort!=="none";

  const Sel = ({v,onChange,children}) => (
    <select value={v} onChange={e=>onChange(e.target.value)}
      style={{background:"#080d18",border:"1px solid #111d30",borderRadius:7,padding:"6px 10px",color:"#334155",fontSize:11,cursor:"pointer",outline:"none",fontFamily:"inherit"}}>
      {children}
    </select>
  );

  return (
    <div style={{minHeight:"100vh",background:"#050a10",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#e2e8f0"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        *{box-sizing:border-box;} @keyframes spin{to{transform:rotate(360deg);}} ::selection{background:#6366f133;}
        ::-webkit-scrollbar{width:4px;height:4px;} ::-webkit-scrollbar-track{background:#050a10;} ::-webkit-scrollbar-thumb{background:#1e2d40;border-radius:99px;}
        select option{background:#080d18;} input[type=date]::-webkit-calendar-picker-indicator{filter:invert(0.3);}
      `}</style>

      {/* Header */}
      <header style={{height:52,borderBottom:"1px solid #0a1020",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",position:"sticky",top:0,zIndex:200,background:"#050a10cc",backdropFilter:"blur(20px)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:30,height:30,borderRadius:8,overflow:"hidden",flexShrink:0}}>
            <Image src="/simple_logo_255.png" alt="dentdz" width={30} height={30} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
          </div>
          <div style={{lineHeight:1.1}}>
            <div style={{fontFamily:"'Space Mono',monospace",fontWeight:700,fontSize:13,color:"#dde8f5",letterSpacing:"-0.02em"}}>dentdz</div>
            <div style={{fontSize:9,color:"#1e3050",fontWeight:600,letterSpacing:"0.07em",textTransform:"uppercase"}}>project board</div>
          </div>
          <div style={{width:1,height:24,background:"#0e1825",margin:"0 6px"}}/>
          <div style={{display:"flex",gap:14,alignItems:"center"}}>
            <Stat l="Tasks" v={`${done}/${total}`}/>
            <Stat l="Subtasks" v={`${dsub}/${tsub}`}/>
            <div style={{display:"flex",alignItems:"center",gap:6}}>
              <div style={{width:72,height:3,borderRadius:99,background:"#111d30",overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#6366f1,#10b981)",borderRadius:99,transition:"width .4s"}}/>
              </div>
              <span style={{fontSize:10,color:"#1e3050",fontWeight:700}}>{pct}%</span>
            </div>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          {saving && <span style={{fontSize:11,color:"#10b981",display:"flex",alignItems:"center",gap:5}}><span style={{animation:"spin 1s linear infinite",display:"inline-block"}}>⟳</span>Saving...</span>}
          <a href="/stats" style={{...bSec,fontSize:12,padding:"7px 16px",display:"flex",alignItems:"center",gap:6,textDecoration:"none"}}>
            📊 Stats
          </a>
          <button onClick={()=>setModal({mode:"add"})} style={{...bPri,fontSize:12,padding:"7px 16px",display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontSize:16,lineHeight:1}}>+</span>New Task
          </button>
        </div>
      </header>

      {/* Toolbar */}
      <div style={{padding:"10px 20px",borderBottom:"1px solid #080d18",display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{position:"relative",flex:"1 1 180px",minWidth:140,maxWidth:260}}>
          <span style={{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:"#1e3050",fontSize:13,pointerEvents:"none"}}>⌕</span>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tasks..."
            style={{...iStyle,paddingLeft:28,fontSize:11,background:"#080d18",border:"1px solid #111d30"}}/>
        </div>
        <div style={{display:"flex",gap:6,background:"#080d18",border:"1px solid #111d30",borderRadius:7,padding:3}}>
          <button onClick={()=>setViewMode("workflow")} style={{background:viewMode==="workflow"?"#6366f1":"transparent",color:viewMode==="workflow"?"#fff":"#64748b",border:"none",borderRadius:5,padding:"5px 12px",fontSize:11,fontWeight:600,cursor:"pointer",transition:"all .15s"}}>
            📋 Workflow
          </button>
          <button onClick={()=>setViewMode("category")} style={{background:viewMode==="category"?"#6366f1":"transparent",color:viewMode==="category"?"#fff":"#64748b",border:"none",borderRadius:5,padding:"5px 12px",fontSize:11,fontWeight:600,cursor:"pointer",transition:"all .15s"}}>
            🎯 Category
          </button>
          <button onClick={()=>setViewMode("sections")} style={{background:viewMode==="sections"?"#6366f1":"transparent",color:viewMode==="sections"?"#fff":"#64748b",border:"none",borderRadius:5,padding:"5px 12px",fontSize:11,fontWeight:600,cursor:"pointer",transition:"all .15s"}}>
            📑 Sections
          </button>
        </div>
        <Sel v={fCat} onChange={setFCat}><option value="All">All Categories</option>{CATS.map(c=><option key={c}>{c}</option>)}</Sel>
        <Sel v={fPri} onChange={setFPri}><option value="All">All Priorities</option>{PRIS.map(p=><option key={p}>{p}</option>)}</Sel>
        <Sel v={fLbl} onChange={setFLbl}><option value="All">All Labels</option>{ALL_LABELS.map(l=><option key={l}>{l}</option>)}</Sel>
        <Sel v={fBr} onChange={setFBr}><option value="All">All Branches</option>{BRANCHES.map(b=><option key={b}>{b}</option>)}</Sel>
        <Sel v={sort} onChange={setSort}><option value="none">Default</option><option value="due">By Due Date</option><option value="priority">By Priority</option></Sel>
        {hasF && <button onClick={()=>{setQ("");setFCat("All");setFPri("All");setFLbl("All");setFBr("All");setSort("none");}} style={{...bSec,padding:"6px 12px",fontSize:11}}>✕ Clear</button>}
        <span style={{fontSize:10,color:"#1e3050",marginLeft:"auto",fontWeight:600}}>{fil.length} task{fil.length!==1?"s":""}</span>
      </div>

      {/* Board */}
      <div style={{padding:"18px 20px",overflowX:"auto",minHeight:"calc(100vh - 106px)"}}>
        {viewMode === "workflow" ? (
          <div style={{display:"flex",gap:14,minWidth:"fit-content",alignItems:"stretch"}}>
            {COLUMNS.map(col=>(
              <Col key={col.id} col={col} tasks={byCol(col.id)} draggingId={drag.current}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onEdit={t=>setModal({mode:"edit",task:t})}
                onDelete={id=>setDelId(id)}
                onTogSub={togSub}
                onAdd={colId=>setModal({mode:"add",col:colId})}
              />
            ))}
          </div>
        ) : viewMode === "category" ? (
          <div style={{display:"flex",flexDirection:"column",gap:24}}>
            {CATS.map(cat=>{
              const catTasks = byCat(cat);
              if (catTasks.length === 0 && fCat !== "All" && fCat !== cat) return null;
              const colors = CAT_CLR[cat] || CAT_CLR.Dev;
              const catDone = catTasks.filter(t=>t.column==="done").length;
              const catProgress = catTasks.length ? Math.round((catDone/catTasks.length)*100) : 0;
              
              return (
                <div key={cat} style={{background:"#0b1120",border:"1px solid #1e2d40",borderLeft:`4px solid ${colors.ring}`,borderRadius:12,padding:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
                    <div>
                      <h3 style={{margin:0,fontSize:16,fontWeight:800,color:"#c4d3e8",marginBottom:6}}>{cat}</h3>
                      <div style={{fontSize:11,color:"#334155"}}>{catDone} of {catTasks.length} completed • {catProgress}%</div>
                    </div>
                    <button onClick={()=>{const t={title:"",desc:"",category:cat,priority:"Medium",due:"",assignee:"",branch:"feat/appointment-workflow",labels:[],column:"today",subtasks:[]};setModal({mode:"edit",task:t});}} style={{...bPri,fontSize:11,padding:"6px 14px"}}>+ Add Task</button>
                  </div>
                  <div style={{height:4,borderRadius:99,background:"#111d30",overflow:"hidden",marginBottom:20}}>
                    <div style={{height:"100%",width:`${catProgress}%`,background:colors.ring,borderRadius:99,transition:"width .4s"}}/>
                  </div>
                  <div style={{display:"flex",gap:14,overflowX:"auto",paddingBottom:4}}>
                    {COLUMNS.map(col=>{
                      const colTasks = catTasks.filter(t=>t.column===col.id);
                      return (
                        <div key={col.id} style={{flex:"0 0 280px",minWidth:260}}>
                          <div style={{padding:"8px 12px",background:"#080d18",borderRadius:8,marginBottom:8,borderBottom:`2px solid ${col.accent}`}}>
                            <div style={{display:"flex",alignItems:"center",gap:6}}>
                              <div style={{width:6,height:6,borderRadius:"50%",background:col.accent}}/>
                              <span style={{fontSize:10,fontWeight:700,color:"#4a6080",letterSpacing:"0.05em",textTransform:"uppercase"}}>{col.label}</span>
                              <span style={{fontSize:10,fontWeight:700,color:col.accent,marginLeft:"auto"}}>{colTasks.length}</span>
                            </div>
                          </div>
                          <div 
                            onDragOver={e=>{e.preventDefault();}}
                            onDrop={e=>{e.preventDefault();handleDrop(col.id,-1);}}
                            style={{display:"flex",flexDirection:"column",gap:8,minHeight:100,padding:8,borderRadius:8,border:"1px dashed #0e1825"}}>
                            {colTasks.map((t,idx)=>(
                              <div key={t.id}
                                draggable
                                onDragStart={()=>handleDragStart(t.id,col.id,idx)}
                                onDragOver={e=>{e.preventDefault();e.stopPropagation();handleDragOver(col.id,idx);}}
                                onDrop={e=>{e.preventDefault();e.stopPropagation();handleDrop(col.id,idx);}}
                                style={{opacity:drag.current===t.id?0.3:1,cursor:"grab"}}>
                                <Card task={t} onEdit={t=>setModal({mode:"edit",task:t})} onDelete={id=>setDelId(id)} onTogSub={togSub}/>
                              </div>
                            ))}
                            {colTasks.length===0&&<div style={{padding:20,textAlign:"center",color:"#111d30",fontSize:10,fontStyle:"italic"}}>No tasks</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{display:"flex",flexDirection:"column",gap:24}}>
            {CATS.map(cat=>{
              const catTasks = byCat(cat);
              if (catTasks.length === 0 && fCat !== "All" && fCat !== cat) return null;
              const colors = CAT_CLR[cat] || CAT_CLR.Dev;
              
              return (
                <div key={cat} style={{marginBottom:20}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14,paddingLeft:4}}>
                    <div style={{width:4,height:24,borderRadius:99,background:colors.ring}}/>
                    <h3 style={{margin:0,fontSize:18,fontWeight:800,color:"#c4d3e8",letterSpacing:"-0.02em"}}>{cat}</h3>
                    <span style={{fontSize:11,color:"#334155",fontWeight:600}}>({catTasks.length} tasks)</span>
                  </div>
                  <div style={{display:"flex",gap:14,overflowX:"auto",paddingBottom:4}}>
                    {COLUMNS.map(col=>(
                      <Col key={`${cat}-${col.id}`} col={col} tasks={catTasks.filter(t=>t.column===col.id)} draggingId={drag.current}
                        onDragStart={handleDragStart}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onEdit={t=>setModal({mode:"edit",task:t})}
                        onDelete={id=>setDelId(id)}
                        onTogSub={togSub}
                        onAdd={colId=>{const t={title:"",desc:"",category:cat,priority:"Medium",due:"",assignee:"",branch:"feat/appointment-workflow",labels:[],column:colId,subtasks:[]};setModal({mode:"edit",task:t});}}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend */}
      <div style={{padding:"10px 20px 16px",borderTop:"1px solid #080d18",display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
        {CATS.map(c=>{const cc=CAT_CLR[c];return(<div key={c} style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:3,height:12,borderRadius:99,background:cc.ring}}/><span style={{fontSize:9.5,color:"#1e3050",fontWeight:600}}>{c}</span></div>);})}
        <div style={{width:1,height:12,background:"#0e1825",margin:"0 2px"}}/>
        {PRIS.map(p=>{const pc=PRI_CLR[p];return(<div key={p} style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:6,height:6,borderRadius:"50%",background:pc.dot}}/><span style={{fontSize:9.5,color:"#1e3050",fontWeight:600}}>{p}</span></div>);})}
      </div>

      {modal && (
        <Modal
          task={modal.mode==="edit" ? modal.task : (modal.col ? {title:"",desc:"",category:"Dev",priority:"Medium",due:"",assignee:"",branch:"feat/appointment-workflow",labels:[],column:modal.col,subtasks:[]} : undefined)}
          onSave={save} onClose={()=>setModal(null)}
        />
      )}
      {delId && (
        <div onClick={e=>e.target===e.currentTarget&&setDelId(null)}
          style={{position:"fixed",inset:0,zIndex:1001,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.8)",backdropFilter:"blur(4px)"}}>
          <div style={{background:"#0b1120",border:"1px solid #1e2d40",borderRadius:14,padding:28,width:320,boxShadow:"0 30px 80px rgba(0,0,0,0.95)"}}>
            <div style={{fontSize:26,marginBottom:10}}>🗑</div>
            <h3 style={{margin:"0 0 8px",fontSize:15,fontWeight:800,color:"#f1f5f9"}}>Delete this task?</h3>
            <p style={{margin:"0 0 22px",fontSize:12,color:"#334155",lineHeight:1.55}}>This permanently removes the task and all its subtasks. This cannot be undone.</p>
            <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
              <button onClick={()=>setDelId(null)} style={bSec}>Cancel</button>
              <button onClick={()=>del(delId)} style={{...bPri,background:"linear-gradient(135deg,#dc2626,#991b1b)"}}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({l,v}) {
  return (
    <div style={{display:"flex",gap:4,alignItems:"baseline"}}>
      <span style={{fontSize:12,fontWeight:700,color:"#4a6080"}}>{v}</span>
      <span style={{fontSize:9,color:"#1e3050",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em"}}>{l}</span>
    </div>
  );
}