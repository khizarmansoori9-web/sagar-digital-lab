import type {
  ServiceItem,
  JobNotification,
  ExamInfo,
  Announcement,
} from './types';

// ============================================================================
// SAMPLE CONTENT — clearly labelled.
// These are placeholders so the site works before the admin dashboard is live.
// Replace via the Admin dashboard once the database is connected.
// Fees, official links and deadlines are intentionally NOT invented — they are
// left as "Confirm at the lab" placeholders the admin must fill in.
// ============================================================================

export const SAMPLE_SERVICES: ServiceItem[] = [
  {
    id: 's1',
    slug: 'birth-certificate',
    title: 'Birth Certificate',
    category: 'certificate',
    short_description: 'Apply for, correct or obtain a certified copy of a birth certificate.',
    description:
      'We help you apply for new birth certificates, request certified copies, and submit corrections through the relevant government portal. Our team ensures your application is complete and tracked until you receive the document.',
    eligibility:
      'Applicable for births registered in Karnataka. For corrections, supporting evidence of the correct details is required.',
    required_documents: [
      'Hospital discharge summary / birth record',
      'Parents’ Aadhaar cards',
      'Parents’ address proof',
      'Vaccination card (for children)',
    ],
    instructions:
      'Bring all original documents and one photocopy set. Both parents’ presence or a signed authorisation letter is preferred for new registrations.',
    icon_key: 'Baby',
    is_active: true,
    display_order: 1,
  },
  {
    id: 's2',
    slug: 'caste-certificate',
    title: 'Caste Certificate',
    category: 'certificate',
    short_description: 'Apply for a new caste certificate or renew an existing one.',
    description:
      'We assist with fresh caste certificate applications and renewals through the Karnataka caste certificate portal, including document verification and submission follow-up.',
    eligibility:
      'Applicant must belong to a category recognised by the Government of Karnataka and be a resident of Karnataka.',
    required_documents: [
      'Applicant’s Aadhaar card',
      'School certificate / transfer certificate showing caste',
      'Parents’ caste certificate (if available)',
      'Ration card',
      'Address proof',
    ],
    instructions:
      'Carry originals and one set of self-attested photocopies. The issuing authority may call for an in-person verification visit.',
    icon_key: 'ScrollText',
    is_active: true,
    display_order: 2,
  },
  {
    id: 's3',
    slug: 'income-certificate',
    title: 'Income Certificate',
    category: 'certificate',
    short_description: 'Obtain an official income certificate for scholarships and schemes.',
    description:
      'We prepare and submit income certificate applications with the revenue department on your behalf, ensuring all supporting documents are correctly attached for faster processing.',
    eligibility: 'Open to residents of Karnataka who need an official record of family income.',
    required_documents: [
      'Aadhaar card',
      'Ration card',
      'Salary slips / income declaration (if employed)',
      'Agricultural land records (if applicable)',
      'Address proof',
    ],
    instructions:
      'Provide an accurate income declaration. Originals must be shown at the time of verification.',
    icon_key: 'Wallet',
    is_active: true,
    display_order: 3,
  },
  {
    id: 's4',
    slug: 'residence-certificate',
    title: 'Residence Certificate',
    category: 'certificate',
    short_description: 'Get proof of residence recognised by government departments.',
    description:
      'We help you apply for a residence certificate confirming your local address, used for admissions, schemes and other official purposes.',
    eligibility: 'Applicant must be a resident of the Tumkur / Karnataka jurisdiction area.',
    required_documents: [
      'Aadhaar card',
      'Voter ID / Driving licence',
      'Electricity / water bill (current address)',
      'Ration card',
    ],
    instructions:
      'Bring one document showing your current address (not older than 3 months) along with originals for verification.',
    icon_key: 'Home',
    is_active: true,
    display_order: 4,
  },
  {
    id: 's5',
    slug: 'certificate-digitisation',
    title: 'Certificate Digitisation',
    category: 'certificate',
    short_description: 'Scan and digitise old certificates for safekeeping.',
    description:
      'Convert your old, worn-out certificates and documents into high-quality digital copies (PDF / image) stored securely so you can access and reprint them anytime.',
    eligibility: 'Open to all — anyone with physical documents they want to preserve.',
    required_documents: ['The original physical certificate(s) to be scanned'],
    instructions:
      'We scan on-site and hand back your originals immediately. You receive digital files via email or WhatsApp.',
    icon_key: 'ScanLine',
    is_active: true,
    display_order: 5,
  },
  {
    id: 's6',
    slug: 'kpsc-recruitment',
    title: 'KPSC Recruitment Applications',
    category: 'recruitment',
    short_description: 'Apply online to Karnataka Public Service Commission posts.',
    description:
      'We assist with online application submission for Karnataka Public Service Commission recruitments — form filling, document upload, fee payment guidance and application printout.',
    eligibility:
      'Varies by post. The official KPSC notification lists eligibility, age limit and qualifications for each role.',
    required_documents: [
      'Aadhaar card',
      'Educational qualification certificates',
      'Caste / income certificate (if claiming reservation)',
      'Passport-size photo and signature',
      'Valid email ID and mobile number',
    ],
    instructions:
      'Bring the official notification details (post name & notification number). Confirm the application fee at the lab — we do not assume government fees.',
    icon_key: 'Briefcase',
    is_active: true,
    display_order: 6,
  },
  {
    id: 's7',
    slug: 'fda-sda-applications',
    title: 'FDA / SDA Applications',
    category: 'recruitment',
    short_description: 'Submit First Division Assistant & Second Division Assistant forms.',
    description:
      'We help you complete and submit FDA and SDA recruitment applications online, including upload of documents and fee payment, with a final printout of the submitted application.',
    eligibility:
      'As per the official recruitment notification — typically a degree qualification with age criteria set by the recruiting body.',
    required_documents: [
      'Degree / SSLC / PUC certificates as required',
      'Aadhaar card',
      'Caste / income certificate (if applicable)',
      'Photo and signature',
    ],
    instructions:
      'Visit us with the active notification reference. We fill the form with you and verify before final submission.',
    icon_key: 'FileText',
    is_active: true,
    display_order: 7,
  },
  {
    id: 's8',
    slug: 'group-c-applications',
    title: 'Group C & Other Recruitment Applications',
    category: 'recruitment',
    short_description: 'Apply to Group C and other state / central recruitment posts.',
    description:
      'From Group C posts to various state and central recruitment drives, we handle the complete online application process on your behalf with accuracy and confirmation before submission.',
    eligibility:
      'Determined by each official recruitment notification — qualification, age and category criteria apply.',
    required_documents: [
      'Educational certificates as specified in the notification',
      'Aadhaar card',
      'Caste / income / residence certificate (as applicable)',
      'Photo and signature files',
    ],
    instructions:
      'Bring the notification you wish to apply for. We review eligibility with you before submitting.',
    icon_key: 'Users',
    is_active: true,
    display_order: 8,
  },
  {
    id: 's9',
    slug: 'government-exam-applications',
    title: 'Government Examination Applications',
    category: 'examination',
    short_description: 'Apply online for government examinations and get confirmation.',
    description:
      'We submit your government examination application forms online, ensure fee payment is completed and provide you with the acknowledgement and hall-ticket instructions.',
    eligibility: 'As per the respective examination notification.',
    required_documents: [
      'Eligibility certificates per the exam notification',
      'Aadhaar card',
      'Photo and signature',
      'Previous exam details (if applicable)',
    ],
    instructions:
      'Bring the exam notification and your documents. We confirm the application reference number after submission.',
    icon_key: 'ClipboardCheck',
    is_active: true,
    display_order: 9,
  },
  {
    id: 's10',
    slug: 'printing-scanning-photocopy',
    title: 'Printing, Scanning & Photocopying',
    category: 'printing',
    short_description: 'High-quality prints, scans and photocopies in all sizes.',
    description:
      'Black & white and colour printing, document scanning to PDF/image, lamination and photocopying — all done on-site with fast turnaround.',
    eligibility: 'Open to all walk-in customers.',
    required_documents: [],
    instructions: 'Walk in with your files (USB, email or WhatsApp) or documents to copy.',
    icon_key: 'Printer',
    is_active: true,
    display_order: 10,
  },
  {
    id: 's11',
    slug: 'online-government-services',
    title: 'Online Government Services',
    category: 'online',
    short_description: 'Bill payments, forms, appointments and more — done for you.',
    description:
      'We handle a range of online government and utility services: bill payments, online form submissions, appointment bookings, pension-related submissions and other digital tasks you’d rather not tackle alone.',
    eligibility: 'Open to all residents of Tumkur and nearby areas.',
    required_documents: ['Service-specific ID and reference numbers (we guide you on the spot)'],
    instructions:
      'Tell us what you need done — we’ll confirm what details to bring and complete it while you wait.',
    icon_key: 'Globe',
    is_active: true,
    display_order: 11,
  },
];

export const SAMPLE_NOTIFICATIONS: JobNotification[] = [
  {
    id: 'n1',
    title: 'Karnataka Revenue Department — Village Accountant Assistant posts',
    organization: 'Revenue Department, Karnataka',
    category: 'Group C',
    posts_count: null,
    last_date: null,
    status: 'active',
    attachment_url: null,
    description:
      'SAMPLE NOTIFICATION — placeholder. The official notification (number of posts, eligibility, fee and last date) must be added by the admin before publishing. Do not rely on this entry.',
    is_published: true,
    published_at: new Date().toISOString(),
  },
];

export const SAMPLE_EXAMS: ExamInfo[] = [
  {
    id: 'e1',
    title: 'KPSC Preliminary Examination — sample entry',
    organization: 'Karnataka Public Service Commission',
    exam_date: null,
    application_window: null,
    description:
      'SAMPLE EXAM — placeholder. Exam date and application window must be confirmed and updated by the admin from the official notification before publishing.',
    attachment_url: null,
    is_published: true,
  },
];

export const SAMPLE_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    message:
      'Welcome to Sagar Digital Lab. Visit us for all your certificate, recruitment and exam application needs in Tumkur.',
    type: 'info',
    is_active: true,
  },
];
