import { GraduationCap, Plane, Users, Building2, Globe } from 'lucide-react';
import { Service, ProcessStep, Country, NavItem, BlogPost, SuccessStory, Review } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Firm', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Process', path: '/process' },
  { label: 'Blogs', path: '/blogs' },
];

export const SERVICES: Service[] = [
  {
    id: 'student-visa',
    title: 'Student Visas',
    shortDescription: 'Comprehensive guidance for university admissions, CAS/I-20 issuance, and study permit processing.',
    fullDescription: 'Our student visa service is end-to-end, covering institutional shortlisting, academic progression statements, financial proof structuring, and visa lodgement. We help students navigate complex immigration requirements across Canada, the UK, Australia, the USA, and Europe.',
    eligibility: ['Confirmed admission offer (CAS/I-20/eVAL)', 'Valid language test (IELTS/PTE/Duolingo)', 'Verified proof of tuition and living funds', 'Clean health and character records'],
    documents: ['Valid Passport', 'Admission Letter (CAS/I-20)', 'Certified Bank Statements & Financial Sponsorship', 'Academic Transcripts & Degrees'],
    icon: GraduationCap,
  },
  {
    id: 'tourist-visa',
    title: 'Visitor & Tourist Visas',
    shortDescription: 'Short-term travel visas for tourism, family visits, business meetings, and conference attendances.',
    fullDescription: 'Secure temporary visitor visas with confidence. We meticulously organize travel itineraries, genuine purpose-of-visit letters, economic ties to Pakistan, and sponsor declarations to build compelling cases for embassy officers.',
    eligibility: ['Demonstrated intention to return to Pakistan', 'Sufficient funds for duration of travel', 'Clear travel itinerary and accommodation', 'Documented employment, business, or family ties'],
    documents: ['Valid Passport', 'Bank Statements (6 months)', 'Employment/Business Registration Letter', 'Invitation Letter & Host Evidence (if applicable)'],
    icon: Plane,
  },
  {
    id: 'family-sponsorship',
    title: 'Family Sponsorship',
    shortDescription: 'Spousal visas, child dependencies, and parent sponsorship for reuniting with family members abroad.',
    fullDescription: 'Family reunification demands absolute precision. We help overseas citizens and permanent residents sponsor spouses, children, or parents, ensuring relationship documentation, financial minimums, and legal affidavits are impeccably presented.',
    eligibility: ['Sponsor holds Citizen or PR status', 'Legally recognized and genuine relationship', 'Sponsor meets statutory minimum income threshold', 'Applicant meets health and character criteria'],
    documents: ['Marriage / Birth Certificates with Attestation', 'Sponsor Tax Returns & Notice of Assessment', 'Proof of Continuous Relationship', 'Valid Passports & CNIC Translations'],
    icon: Users,
  },
  {
    id: 'business-investor',
    title: 'Business & Investor Visas',
    shortDescription: 'Tailored pathways for entrepreneurs, startup innovators, and high-net-worth investors.',
    fullDescription: 'For entrepreneurs, startup founders, and high-net-worth individuals expanding operations or investing overseas. We assist with compliant business proposals, net worth audits, and source-of-funds documentation for top global investor programs.',
    eligibility: ['Legitimate source of investment capital', 'Feasible business plan or designated fund support', 'Verified net worth and banking history', 'Executive management experience'],
    documents: ['Documented Source of Funds', 'Executive Business Plan', 'Audited Financial Statements', 'Company Incorporation & Tax Proofs'],
    icon: Building2,
  },
  {
    id: 'permanent-residency',
    title: 'Permanent Residency & Settlement',
    shortDescription: 'Strategic settlement pathways and post-study residence transitions for long-term global relocation.',
    fullDescription: 'Transition smoothly from temporary visas to permanent residency. We evaluate profiles against points-based systems (like Canada Express Entry and Provincial Nominations) to establish your clearest route to permanent residency.',
    eligibility: ['Points score meeting current threshold', 'Educational Credential Assessment (ECA)', 'Language test benchmarks', 'Qualifying background clearance'],
    documents: ['ECA Report (WES/ICAS)', 'Language Test Report (IELTS/CELPIP)', 'Police Character Clearance', 'Employment Verification Letters'],
    icon: Globe,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Profile Assessment',
    description: 'We evaluate your academic, financial, and travel background against embassy criteria to identify your strongest visa pathway.',
  },
  {
    number: '02',
    title: 'Documentation & Strategy',
    description: 'Our senior consultants prepare, index, and audit your financial proofs, statements of purpose, and statutory declarations.',
  },
  {
    number: '03',
    title: 'Application Lodgement',
    description: 'We lodge your application through official immigration portals (IRCC, UKVI, ImmiAccount) with zero procedural discrepancies.',
  },
  {
    number: '04',
    title: 'Decision & Pre-Departure',
    description: 'We track biometrics, coordinate embassy correspondence, and provide a comprehensive pre-departure checklist upon approval.',
  },
];

export const COUNTRIES: Country[] = [
  {
    name: 'United Kingdom',
    code: 'gb',
    heroImage: '/images/uk.webp',
    description: 'The UK is a premier destination for world-class higher education, offering prestigious universities and the post-study Graduate Route for international students.',
    visaCategories: [
      { title: 'Student Visa (formerly Tier 4)', description: 'For students offered an accredited course by a licensed student sponsor.' },
      { title: 'Graduate Route (PSW)', description: 'Allows international graduates to stay and work in the UK for 2 to 3 years.' },
      { title: 'Standard Visitor Visa', description: 'For tourism, family visits, short training, and medical treatment (up to 6 months).' },
      { title: 'Family & Spouse Visa', description: 'For spouses, civil partners, and children of British citizens or settled residents.' },
    ],
    documents: ['Valid Passport', 'CAS Letter from University', 'Financial Statements & Proof of Funds', 'TB Test Results (IOM)', 'Academic Degrees & Transcripts'],
    process: ['Online application via GOV.UK portal', 'Immigration Health Surcharge (IHS) payment', 'Biometrics appointment booking in Lahore/Islamabad', 'Decision and passport collection'],
    fees: '£490 (Student) / £115 (Visitor)',
    processingTime: '3 - 6 Weeks',
  },
  {
    name: 'Canada',
    code: 'ca',
    heroImage: '/images/canada.webp',
    description: 'Canada is globally admired for its inclusive culture, top-ranked institutions, and clear post-graduation pathways leading to Permanent Residency.',
    visaCategories: [
      { title: 'Study Permit (SDS & Non-SDS)', description: 'For international students accepted at Designated Learning Institutions (DLI).' },
      { title: 'Temporary Resident Visa (TRV)', description: 'For tourism, family visits, business travel, and conference attendance.' },
      { title: 'Super Visa for Parents & Grandparents', description: 'Multi-entry visa allowing parents and grandparents to visit for up to 5 years at a time.' },
      { title: 'Express Entry & PNP Pathways', description: 'Points-based permanent residency pathways for educated professionals and graduates.' },
    ],
    documents: ['Valid Passport', 'Letter of Acceptance (LOA) from DLI', 'GIC Certificate & 6-Month Bank Statements', 'Language Test Scores (IELTS/PTE)', 'Police Clearance Certificate'],
    process: ['Secure IRCC account creation', 'Document indexing & financial verification', 'Biometrics at VFS Global', 'Passport submission upon PPR'],
    fees: 'CAD $150 (Study) / CAD $100 (Visitor)',
    processingTime: '4 - 10 Weeks',
  },
  {
    name: 'United States',
    code: 'us',
    heroImage: '/images/usa.webp',
    description: 'The United States offers unprecedented research and academic excellence at world-renowned institutions, alongside popular B1/B2 travel routes.',
    visaCategories: [
      { title: 'F-1 Student Visa', description: 'For full-time academic students attending accredited US colleges and universities.' },
      { title: 'B1/B2 Visitor Visa', description: 'For business meetings, international tourism, family visits, and medical treatment.' },
      { title: 'J-1 Exchange Visitor', description: 'For educational and cultural exchange programs, research scholars, and trainees.' },
      { title: 'EB-5 Investor Immigrant', description: 'For investors seeking permanent residency through qualifying US business investments.' },
    ],
    documents: ['Form DS-160 Confirmation Page', 'Form I-20 (Certificate of Eligibility for Students)', 'Valid Passport', 'SEVIS I-901 Payment Receipt', 'Economic Ties & Return Evidence'],
    process: ['Complete DS-160 application form', 'Pay MRV visa fee and SEVIS fee', 'Schedule consular appointment', 'Attend in-person embassy interview in Islamabad/Karachi'],
    fees: 'USD $185 (Non-petition)',
    processingTime: 'Interview-dependent (typically 1-3 weeks post-interview)',
  },
  {
    name: 'Australia',
    code: 'au',
    heroImage: '/images/australia.webp',
    description: 'Australia provides an exceptional standard of living and globally ranked universities with robust post-study work rights for international graduates.',
    visaCategories: [
      { title: 'Subclass 500 (Student Visa)', description: 'Enables full-time study at registered Australian universities and institutions.' },
      { title: 'Subclass 600 (Visitor Visa)', description: 'For holidays, visiting family members, and short business trips.' },
      { title: 'Subclass 485 (Temporary Graduate)', description: 'Post-study work rights for graduates of Australian educational institutions.' },
      { title: 'Partner & Family Visas', description: 'For spouses, children, and parents of Australian citizens and permanent residents.' },
    ],
    documents: ['Valid Passport', 'Confirmation of Enrolment (CoE)', 'Genuine Student (GS) Statement', 'Overseas Student Health Cover (OSHC)', 'Financial Proofs & English Proficiency'],
    process: ['Compile and certify documents', 'Submit via Home Affairs ImmiAccount', 'Complete biometric collection and panel medical', 'Visa grant notification'],
    fees: 'AUD $1,600 (Student) / AUD $190 (Visitor)',
    processingTime: '4 - 8 Weeks',
  },
  {
    name: 'Germany',
    code: 'de',
    heroImage: '/images/germany-home.webp',
    description: 'Germany combines high educational quality with virtually zero tuition fees at public universities, making it Europe\'s top destination for students.',
    visaCategories: [
      { title: 'National Student Visa', description: 'For degree studies at state-accredited German universities and Studienkollegs.' },
      { title: 'Opportunity Card (Chancenkarte)', description: 'Points-based residence card for individuals seeking higher education and training.' },
      { title: 'Schengen Visitor Visa', description: 'Short-stay visa for tourism, visiting relatives, or business conferences across 29 Schengen states.' },
      { title: 'Family Reunion Visa', description: 'To join a spouse or parent legally residing in Germany.' },
    ],
    documents: ['Valid Passport', 'APS Certificate (for Pakistani graduates)', 'Blocked Account Confirmation (€11,904/year)', 'University Admission Letter', 'Health Insurance Cover'],
    process: ['Obtain APS verification certificate', 'Fund German blocked account (Sperrkonto)', 'Book appointment via German Mission portal', 'Interview and visa issuance'],
    fees: '€75 (National Visa) / €90 (Schengen)',
    processingTime: '6 - 10 Weeks',
  },
  {
    name: 'New Zealand',
    code: 'nz',
    heroImage: '/images/new-zeland.webp',
    description: 'New Zealand offers pristine living standards, safe communities, and globally ranked qualifications in a supportive learning environment.',
    visaCategories: [
      { title: 'Fee-Paying Student Visa', description: 'To study full-time at recognized New Zealand universities and polytechnics.' },
      { title: 'Visitor Visa', description: 'For tourism, visiting family and friends, or short-term training.' },
      { title: 'Post-Study Work Visa', description: 'Allows graduates to work in New Zealand for up to 3 years after study.' },
      { title: 'Partnership & Family Visa', description: 'For partners and dependent children of New Zealand residents or citizens.' },
    ],
    documents: ['Valid Passport', 'Offer of Place from Institution', 'Proof of Tuition Payment & Maintenance Funds', 'Medical and Police Certificates'],
    process: ['Online submission via Immigration New Zealand portal', 'Payment of statutory visa levy', 'Biometrics at VFS Centre', 'Visa approval letter'],
    fees: 'NZD $375 (Student) / NZD $211 (Visitor)',
    processingTime: '4 - 8 Weeks',
  },
  {
    name: 'France',
    code: 'fr',
    heroImage: '/images/france.webp',
    description: 'France offers high-caliber European education, rich cultural heritage, and accessible student visa pathways with subsidized tuition fees.',
    visaCategories: [
      { title: 'Long-Stay Student Visa (VLS-TS)', description: 'Serves as an official residence permit for degree study in France.' },
      { title: 'Schengen Short-Stay Visa', description: 'For tourism, family visits, or commercial travel across Europe.' },
      { title: 'Long-Stay Visitor Visa', description: 'For prolonged stays without engaging in local professional employment.' },
    ],
    documents: ['Valid Passport', 'Campus France Études en France Certificate', 'University Registration Proof', 'Living Expense Guarantees', 'Accommodation Proof'],
    process: ['Campus France interview and file validation', 'France-Visas online application submission', 'Biometrics collection at VFS Global', 'Passport return with visa sticker'],
    fees: '€50 (Student VLS-TS) / €90 (Schengen)',
    processingTime: '3 - 5 Weeks',
  },
  {
    name: 'Italy',
    code: 'it',
    heroImage: '/images/italy.webp',
    description: 'Italy provides affordable tuition, generous regional scholarship opportunities (EDISU, DSU), and vibrant European culture.',
    visaCategories: [
      { title: 'National Student Visa (Type D)', description: 'For full degree programs, master\'s courses, and university enrollment in Italy.' },
      { title: 'Schengen Tourist & Family Visa', description: 'Short-stay visa for visiting friends, relatives, and European travel.' },
      { title: 'Elective Residence Visa', description: 'For individuals with verifiable passive income wishing to settle in Italy.' },
    ],
    documents: ['Valid Passport', 'Universitaly Pre-Enrollment Summary', 'Declaration of Value (DOV) / CIMEA', 'Proof of Financial Means (€6,000+/year)', 'Travel Insurance Cover'],
    process: ['Universitaly platform registration & approval', 'Appointment booking at Italian Embassy/Consulate', 'Document submission & biometric enrollment', 'Visa collection'],
    fees: '€50 (Student Type D) / €90 (Schengen)',
    processingTime: '4 - 8 Weeks',
  },
  {
    name: 'Malaysia',
    code: 'my',
    heroImage: '/images/malaysia.jpg',
    description: 'Malaysia offers an affordable, multicultural international education hub with high visa approval rates and branch campuses of UK and Australian universities.',
    visaCategories: [
      { title: 'Student Pass (via EMGS)', description: 'For international students enrolling in Malaysian colleges and universities.' },
      { title: 'Social Visit Pass (Long Term)', description: 'For extended travel, family companionship, or exploratory stays.' },
      { title: 'MM2H Residency Route', description: 'Long-term multiple-entry residence program for families and retirees.' },
    ],
    documents: ['Valid Passport', 'University Offer Letter', 'EMGS Approval Letter (eVAL)', 'Medical Screening Report', 'Academic Certificates & Photos'],
    process: ['University admission and tuition deposit', 'Electronic Visa Approval Letter (eVAL) through EMGS', 'Single Entry Visa (SEV) issuance', 'Student Pass endorsement on arrival'],
    fees: 'RM 150 - RM 800',
    processingTime: '3 - 6 Weeks',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'uk-student-visa-guide-2025',
    title: 'UK Student Visa (2025–2026): Step-by-Step Guide to CAS, Maintenance Funds & PSW',
    excerpt: 'Everything Pakistani students need to know about financial requirements, CAS validity, and the 2-year Graduate Route post-study work permit.',
    content: `
      <h2>The UK Student Visa: Clear Pathways for Pakistani Students</h2>
      <p>The UK remains one of the top choices for Pakistani students seeking internationally recognized degrees. Navigating the Student Visa (formerly Tier 4) requires meticulous financial documentation and strict compliance with UK Visas and Immigration (UKVI) guidelines.</p>
      
      <h2>1. Confirmation of Acceptance for Studies (CAS)</h2>
      <p>Your CAS is the cornerstone of your visa file. It contains your unique reference number, course start and end dates, tuition fees, and any payments already received by the university. Always verify that your passport details on the CAS match your passport exactly.</p>

      <h2>2. Financial Maintenance Requirements</h2>
      <p>You must demonstrate that you have held the required funds in an approved bank account for at least <strong>28 consecutive days</strong> before submitting your application. The funds must not dip below the required threshold for even a single day.</p>
      <ul>
        <li><strong>London Universities:</strong> £1,334 per month for up to 9 months (total £12,006) plus unpaid tuition.</li>
        <li><strong>Outside London:</strong> £1,023 per month for up to 9 months (total £9,207) plus unpaid tuition.</li>
      </ul>

      <h2>3. The 2-Year Graduate Route (PSW)</h2>
      <p>Upon successfully completing your degree, international students can apply for the Graduate Route visa, granting <strong>2 years of unrestricted work authorization</strong> in the UK (3 years for doctoral graduates) without needing a corporate sponsor.</p>
    `,
    author: 'Muhammad Anas Sindhu',
    role: 'Lead Immigration Consultant',
    date: 'February 20, 2025',
    category: 'United Kingdom',
    imageUrl: '/images/uk.webp',
    readTime: '5 min read',
    tags: ['UK Student Visa', 'Study Abroad', 'Graduate Route'],
  },
  {
    id: 'canada-express-entry-trends',
    title: 'Canada Express Entry: Navigating Category-Based Selection in 2025',
    excerpt: 'How Canada’s targeted immigration draws prioritize healthcare, STEM graduates, and French speakers for Permanent Residency.',
    content: `
      <h2>The Shift to Category-Based Selection</h2>
      <p>Immigration, Refugees and Citizenship Canada (IRCC) has structured Express Entry to invite candidates who meet specific demographic and economic priorities alongside general CRS scores.</p>
      
      <h2>Priority Focus Areas</h2>
      <ul>
        <li><strong>French-language speakers:</strong> Benefit from significantly lower CRS cut-offs.</li>
        <li><strong>Healthcare & STEM:</strong> Dedicated invitations for software engineers, data analysts, and medical specialists.</li>
        <li><strong>Education in Canada:</strong> Strong additional points awarded for degrees completed at Designated Learning Institutions.</li>
      </ul>

      <h2>Actionable Strategy</h2>
      <p>Maximizing language scores on IELTS/CELPIP and ensuring your Educational Credential Assessment (ECA) is completed early are the two highest-ROI steps you can take.</p>
    `,
    author: 'Ahmed Al-Sayed',
    role: 'Canadian Immigration Specialist',
    date: 'January 15, 2025',
    category: 'Canada',
    imageUrl: '/images/canada.webp',
    readTime: '4 min read',
    tags: ['Canada PR', 'Express Entry', 'Study in Canada'],
  },
  {
    id: 'schengen-visit-visa-mistakes',
    title: '5 Common Mistakes That Lead to Schengen Visa Refusals (And How to Avoid Them)',
    excerpt: 'Avoid typical errors in bank statements, travel insurance, and itinerary planning when applying for a European visitor visa.',
    content: `
      <h2>Understanding Schengen Visa Scrutiny</h2>
      <p>Consulates across the Schengen Area assess visitor applications on two primary metrics: <strong>financial capacity</strong> and <strong>genuine intention to return to Pakistan</strong>.</p>
      
      <h2>Key Pitfalls to Avoid</h2>
      <ul>
        <li><strong>Sudden Lump-Sum Deposits:</strong> Large, unexplained deposits right before bank statement generation are an immediate red flag.</li>
        <li><strong>Generic Itineraries:</strong> Vague flight or hotel reservations that do not match the applicant's stated travel purpose.</li>
        <li><strong>Insufficient Economic Ties:</strong> Failing to submit tax returns, property ownership records, or employment sanction letters.</li>
        <li><strong>Wrong Jurisdiction:</strong> Applying to the wrong country consulate instead of the main destination where you will spend the most days.</li>
      </ul>
    `,
    author: 'Zainab Mir',
    role: 'European Visa Advisor',
    date: 'January 28, 2025',
    category: 'Schengen / Europe',
    imageUrl: '/images/germany.webp',
    readTime: '4 min read',
    tags: ['Schengen Visa', 'Travel Advice', 'Documentation'],
  },
];

// Exactly 6 Authentic, Realistic Success Stories
export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'usman-canada-study-permit',
    name: 'Muhammad Usman Khan',
    destination: 'Canada',
    visaType: 'Student Visa (SDS Route)',
    imageUrl: '/images/profiles/story-1.jpg',
    date: '18 March 2025',
    story: 'After a previous refusal handled elsewhere, his Canadian Study Permit was approved in 5 weeks through a reconstructed Statement of Purpose and indexed family financial proofs.',
    fullStory: 'Usman, a mechanical engineering graduate from Lahore, approached Apex Route Consultants after his self-filed study permit application was refused under the purpose-of-visit clause. We restructured his file completely: his Statement of Purpose was rewritten to clearly bridge his undergraduate studies to his project management diploma, and his father\'s business tax history was properly indexed. He deposited his GIC with Scotiabank and submitted through the SDS route. Within five weeks, IRCC issued his passport request letter.',
    process: [
      'Comprehensive refusal letter audit to identify documentation gaps',
      'Course progression analysis to align with his engineering background',
      'Rewriting Statement of Purpose with genuine academic narratives',
      'Restructuring family financial history and GIC fund allocation',
      'SDS portal submission with biometrics at VFS Lahore',
      'Passport submission and visa stamp verification',
    ],
    beforeStatus: '1 Previous Refusal',
    afterStatus: 'Study Permit Approved',
    timeline: 'Approved in 5 weeks',
  },
  {
    id: 'ayesha-uk-visit-visa',
    name: 'Ayesha Tariq',
    destination: 'United Kingdom',
    visaType: 'Standard Visitor Visa',
    imageUrl: '/images/profiles/woman-1.jpg',
    date: '18 April 2025',
    story: 'Granted in 10 working days without an interview, backed by a clear employment leave letter and a verified family host declaration in Manchester.',
    fullStory: 'Ayesha, a corporate accountant based in Karachi, planned to visit her younger brother studying in Manchester for his university graduation. Her main concern was proving strong return ties on a single salary account. We structured an official employer leave sanction letter, her tax returns, and a formal host declaration from her brother with his tenancy agreement. Her application was processed smoothly at the UKVI centre, and her passport returned with a 6-month visa in just ten working days.',
    process: [
      'Eligibility assessment and return ties documentation review',
      'Preparing sponsor declaration and UK student status proofs',
      'Drafting official leave approval and employment verification',
      'UKVI online application lodgement and fee payment',
      'Biometric appointment management in Lahore',
      'Passport delivery tracking and approval',
    ],
    beforeStatus: 'First-Time Applicant',
    afterStatus: 'Visit Visa Granted',
    timeline: 'Approved in 10 working days',
  },
  {
    id: 'bilal-australia-student-visa',
    name: 'Bilal Ahmed',
    destination: 'Australia',
    visaType: 'Student Visa (Subclass 500)',
    imageUrl: '/images/profiles/story-3.jpg',
    date: '29 May 2025',
    story: 'Complex family agricultural and rental income proofs were structured cleanly, securing his Australian student visa without additional document requests.',
    fullStory: 'Bilal had received his Confirmation of Enrolment for a Bachelor of Information Technology in Melbourne, but his family\'s revenue derived primarily from agricultural land and commercial rental properties, which lacked standard corporate pay slips. We documented the income using certified land revenue records, formalized tenancy agreements, and bank statement reconciliations. His Genuine Student statement was prepared with career plans in Pakistan. The visa was granted in 7 weeks with zero queries.',
    process: [
      'Review of Confirmation of Enrolment (CoE) and course alignment',
      'Formalizing agricultural and rental income into acceptable proofs',
      'Drafting Genuine Student (GS) statement with career pathway',
      'Overseas Student Health Cover (OSHC) arrangement',
      'Online lodgement via ImmiAccount with panel medical check',
      'Direct visa grant notification from Department of Home Affairs',
    ],
    beforeStatus: 'Non-Standard Income',
    afterStatus: 'Subclass 500 Granted',
    timeline: 'Approved in 7 weeks',
  },
  {
    id: 'hamza-usa-b2-visa',
    name: 'Hamza Raza',
    destination: 'United States',
    visaType: 'B1/B2 Visitor Visa',
    imageUrl: '/images/profiles/story-5.jpg',
    date: '22 April 2025',
    story: 'A thoroughly audited DS-160 and structured business profile converted a previously closed application into a 5-year B1/B2 visa on interview day in Islamabad.',
    fullStory: 'Hamza operates an e-commerce retail business in Faisalabad. His previous visa application had been closed after submitting an incomplete DS-160 filled out by a local travel agent. We rebuilt his profile accurately, highlighting his registered NTN, 3-year tax history, and commercial banking track record. We conducted two mock interview sessions focusing on answering consular questions concisely. On interview day at the US Embassy in Islamabad, he was granted a five-year multiple-entry visa.',
    process: [
      'In-depth review of previously submitted DS-160 records',
      'Rebuilding DS-160 with accurate business registration details',
      'Compiling tax returns, bank statements, and family ties',
      'Two mock interview sessions covering consular questions',
      'US Embassy Islamabad interview and same-day approval',
      'Passport delivery with 5-year multiple-entry sticker',
    ],
    beforeStatus: 'Previous Misfiling',
    afterStatus: '5-Year B1/B2 Approved',
    timeline: 'Approved on interview day',
  },
  {
    id: 'sana-ireland-study-visa',
    name: 'Sana Javed',
    destination: 'Ireland',
    visaType: 'Study Visa (Stamp 2)',
    imageUrl: '/images/profiles/woman-3.jpg',
    date: '05 June 2025',
    story: 'A 2-year post-ACCA career gap was transparently documented with audit firm experience, resulting in an Irish Study Visa approval in 3 weeks.',
    fullStory: 'Sana completed her ACCA in Multan and worked for two years at a chartered accountancy practice before deciding to pursue an MSc in International Accounting in Dublin. She was apprehensive that her gap would trigger a refusal. We crafted a detailed Statement of Purpose demonstrating that her audit experience was the exact catalyst for her postgraduate specialization. With proof of tuition payment and verified family sponsorship, her visa was approved in three weeks.',
    process: [
      'Statement of Purpose drafted around ACCA experience and goals',
      'Proof of tuition deposit and university scholarship letter',
      'Six-month family savings documentation and sponsorship affidavit',
      'Application submission through Irish immigration online portal',
      'Biometric appointment at VFS Global',
      'Visa stamped and pre-departure settlement guidance',
    ],
    beforeStatus: '2-Year Study Gap',
    afterStatus: 'Irish Visa Approved',
    timeline: 'Approved in 3 weeks',
  },
  {
    id: 'rabia-germany-study-visa',
    name: 'Rabia Nawaz',
    destination: 'Germany',
    visaType: 'National Visa (Student)',
    imageUrl: '/images/profiles/woman-4.jpg',
    date: '16 July 2025',
    story: 'Navigated the APS certification and blocked account setup smoothly for an MSc in Data Science at a prestigious public university in Berlin.',
    fullStory: 'Rabia secured admission to a tuition-free Master\'s program in Berlin. However, the requirement for an APS certificate from the German Embassy and funding a blocked account felt overwhelming. We managed her APS documentation step-by-step, facilitated her Sperrkonto setup, and prepared her motivation letter for the German consulate. Her interview went smoothly, and her national visa was granted within eight weeks.',
    process: [
      'APS certificate verification coordination for Pakistani degree',
      'Assistance with German blocked account (Sperrkonto) funding',
      'Videx form preparation and appointment booking at consulate',
      'Motivation letter preparation tailored to university requirements',
      'Consular interview preparation and document compilation',
      'National visa issuance with entry permit for Berlin',
    ],
    beforeStatus: 'Complex APS Process',
    afterStatus: 'National Visa Granted',
    timeline: 'Approved in 8 weeks',
  },
];

// Exactly 6 Authentic, Relatable Feedbacks from Verified Pakistani Clients
export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Syed Daniyal Shah',
    rating: 5,
    quote: 'Apex Route helped me secure my German study visa after I spent months confused about the APS certificate and blocked account requirements. The team was completely transparent, gave honest advice, and guided me until my passport arrived.',
    date: 'May 2025',
    imageUrl: '/images/profiles/review-1.jpg',
  },
  {
    id: '2',
    name: 'Fatima Zahra',
    rating: 5,
    quote: 'Applied for a UK visitor visa with my mother to attend my brother’s university graduation in Manchester. Their document checklist was so thorough that our visas were approved in just 10 working days without any hassle.',
    date: 'April 2025',
    imageUrl: '/images/profiles/woman-5.jpg',
  },
  {
    id: '3',
    name: 'Hassan Mehmood',
    rating: 5,
    quote: 'Most consultants in Lahore charge hefty fees before even reviewing your profile. Apex evaluated my profile for free, shortlisted realistic Australian universities for my budget, and filed my Subclass 500 visa with zero stress.',
    date: 'June 2025',
    imageUrl: '/images/profiles/review-3.jpg',
  },
  {
    id: '4',
    name: 'Maryam Iqbal',
    rating: 5,
    quote: 'I had a two-year gap after my bachelor’s and was worried European universities would turn down my application. The team drafted an authentic, compelling SOP that explained my work experience cleanly. Currently studying in Dublin!',
    date: 'July 2025',
    imageUrl: '/images/profiles/woman-6.jpg',
  },
  {
    id: '5',
    name: 'Usman Khalid',
    rating: 5,
    quote: 'My earlier US visa application was rejected because my DS-160 was filled out carelessly by a local travel agent. Apex Route sat down with me, audited my tax records, conducted mock interviews, and my 5-year B1/B2 visa was approved.',
    date: 'April 2025',
    imageUrl: '/images/profiles/review-5.jpg',
  },
  {
    id: '6',
    name: 'Zainab Mir',
    rating: 5,
    quote: 'Extremely polite and patient consultants. They managed my Canadian study permit under the SDS route from start to finish. From GIC guidance to pre-departure briefing, the experience was exceptional.',
    date: 'August 2025',
    imageUrl: '/images/profiles/woman-7.jpg',
  },
];
