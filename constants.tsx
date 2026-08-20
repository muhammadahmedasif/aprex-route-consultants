import { GraduationCap, Briefcase, Plane, Users, Building2, Globe, FileText, Clock, CreditCard } from 'lucide-react';
import { Service, ProcessStep, Country, NavItem, BlogPost, SuccessStory, Review } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Firm', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Process', path: '/process' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'student-visa',
    title: 'Student Visas',
    shortDescription: 'Guidance for university admissions and student visa applications.',
    fullDescription: 'Our student visa service is comprehensive, covering university selection, application assistance, and visa processing. We help you navigate the complex requirements of educational institutions and immigration authorities to ensure a smooth transition to your studies abroad.',
    eligibility: ['Confirmed enrollment', 'Proof of funds', 'Language proficiency', 'Clean health/criminal record'],
    documents: ['Passport', 'Acceptance Letter (CAS/I-20)', 'Bank Statements', 'Academic Transcripts'],
    icon: GraduationCap,
  },
  {
    id: 'work-permit',
    title: 'Skilled Worker',
    shortDescription: 'Employment-based visa solutions for professionals.',
    fullDescription: 'We assist skilled professionals in securing work permits and employment visas. Whether you have a job offer or are applying through a points-based system, we ensure your qualifications and experience are presented perfectly.',
    eligibility: ['Valid Job Offer (if applicable)', 'Relevant Work Experience', 'Educational Qualifications', 'Language Proficiency'],
    documents: ['Employment Contract', 'CV/Resume', 'Educational Certificates', 'Employer Sponsorship Details'],
    icon: Briefcase,
  },
  {
    id: 'tourist-visa',
    title: 'Visitor Visas',
    shortDescription: 'Short-term travel visas for tourism and family visits.',
    fullDescription: 'Secure your visitor visa with ease. We review your travel itinerary, financial standing, and ties to your home country to build a strong case for temporary entry for tourism, business meetings, or family visits.',
    eligibility: ['Intention to return', 'Sufficient funds for trip', 'Travel itinerary', 'Ties to home country'],
    documents: ['Travel Itinerary', 'Bank Statements', 'Employment Letter', 'Invitation Letter (if applicable)'],
    icon: Plane,
  },
  {
    id: 'family-sponsorship',
    title: 'Family Sponsorship',
    shortDescription: 'Reunite with your loved ones through spousal and family visas.',
    fullDescription: 'Family reunification is a sensitive and priority area. We help citizens and permanent residents sponsor their spouses, children, or parents, ensuring all relationship proofs and financial requirements are meticulously documented.',
    eligibility: ['Sponsor status (Citizen/PR)', 'Proven relationship', 'Financial minimum income', 'Medical clearance'],
    documents: ['Marriage/Birth Certificates', 'Sponsor Financial Proofs', 'Relationship Evidence', 'Identity Documents'],
    icon: Users,
  },
  {
    id: 'business-investor',
    title: 'Business & Investor',
    shortDescription: 'Pathways for entrepreneurs and high-net-worth individuals.',
    fullDescription: 'For investors and entrepreneurs looking to establish or purchase a business abroad. We navigate the complex financial audits and business plan requirements typical of these high-value visa categories.',
    eligibility: ['Minimum investment capital', 'Business plan', 'Net worth verification', 'Management experience'],
    documents: ['Source of Funds', 'Business Plan', 'Net Worth Audit', 'Company Registration'],
    icon: Building2,
  },
  {
    id: 'permanent-residency',
    title: 'Permanent Residency',
    shortDescription: 'Long-term settlement strategies for individuals and families.',
    fullDescription: 'Transition from temporary status to permanent residency. We analyze your profile against points-based systems (like Express Entry) or residency-by-investment programs to find your best route to settlement.',
    eligibility: ['Residency obligation met', 'Clean background', 'Economic contribution', 'Language skills'],
    documents: ['Police Certificates', 'Tax Returns', 'Residency Logs', 'Integration Proofs'],
    icon: Globe,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Initial Assessment',
    description: 'We evaluate your profile against current immigration laws to determine feasibility. This prevents wasted time on ineligible applications.'
  },
  {
    number: '02',
    title: 'Strategy & Retainer',
    description: 'Once eligibility is confirmed, we define the legal strategy and formalize our representation through a clear engagement letter.'
  },
  {
    number: '03',
    title: 'Documentation',
    description: 'Our team collects, audits, and enhances your documents. We ensure every piece of evidence meets the strict standards of the visa office.'
  },
  {
    number: '04',
    title: 'Submission & Monitoring',
    description: 'We submit your application to the relevant authority and handle all correspondence on your behalf.'
  }
];

export const COUNTRIES: Country[] = [
  {
    name: 'United Kingdom',
    code: 'gb',
    heroImage: '/images/uk.webp',
    description: 'The UK offers a points-based immigration system designed to attract skilled talent and students. From the prestigious Tier 4 Student route to the Skilled Worker visa, the UK remains a top global destination.',
    visaCategories: [
      { title: 'Skilled Worker Visa', description: 'For individuals with a job offer from a UK-licensed sponsor.' },
      { title: 'Student Visa', description: 'For students aged 16+ who have been offered a place on a course by a licensed student sponsor.' },
      { title: 'Graduate Route', description: 'Allows international students to stay in the UK for at least 2 years after completing a course.' },
      { title: 'Visitor Visa', description: 'For short stays (up to 6 months) for tourism, business, or study.' }
    ],
    documents: ['Valid Passport', 'CAS Letter (for Students)', 'Certificate of Sponsorship (for Workers)', 'Proof of Funds (Bank Statements)', 'TB Test Results (if applicable)'],
    process: ['Complete online application via GOV.UK', 'Pay Immigration Health Surcharge (IHS)', 'Book Biometrics appointment', 'Attend interview (if required)'],
    fees: '£363 - £1,400+ depending on visa type',
    processingTime: '3 - 8 Weeks'
  },
  {
    name: 'Canada',
    code: 'ca',
    heroImage: '/images/canada.webp',
    description: 'Canada is known for its welcoming immigration policies and high quality of life. The Express Entry system and Provincial Nominee Programs (PNP) offer clear pathways to Permanent Residency.',
    visaCategories: [
      { title: 'Express Entry (PR)', description: 'Fast-track system for skilled workers to settle in Canada permanently.' },
      { title: 'Study Permit', description: 'Allows foreign nationals to study at designated learning institutions (DLI).' },
      { title: 'Work Permit', description: 'Employer-specific or Open work permits for temporary employment.' },
      { title: 'Start-up Visa', description: 'For entrepreneurs with the skills and potential to build businesses in Canada.' }
    ],
    documents: ['Passport', 'Letter of Acceptance (Study)', 'LMIA or Job Offer (Work)', 'Language Test Results (IELTS/CELPIP)', 'Police Certificates'],
    process: ['Create IRCC Secure Account', 'Upload required forms & documents', 'Pay biometric & processing fees', 'Submit passport upon approval'],
    fees: 'CAD $150 - $1,365+',
    processingTime: '4 - 12 Weeks (Varies by stream)'
  },
  {
    name: 'United States',
    code: 'us',
    heroImage: '/images/usa.webp',
    description: 'The US immigration system is complex but rewarding. Whether for higher education (F1), specialty occupations (H1-B), or business expansion (L1/E2), proper legal guidance is essential.',
    visaCategories: [
      { title: 'F-1 Student Visa', description: 'For academic students enrolled in colleges, universities, or language programs.' },
      { title: 'B1/B2 Visitor Visa', description: 'For business (B1) or tourism/medical treatment (B2).' },
      { title: 'H-1B Specialty Occupation', description: 'For professionals in specialty occupations requiring a bachelor\'s degree.' },
      { title: 'L-1 Intracompany Transferee', description: 'For transferring employees from a foreign office to a US office.' }
    ],
    documents: ['Form DS-160 Confirmation', 'Form I-20 (Students)', 'Valid Passport', 'SEVIS Fee Receipt', 'Proof of ties to home country'],
    process: ['Complete DS-160 form', 'Pay visa application fee', 'Schedule embassy appointment', 'Attend consular interview'],
    fees: 'USD $185 (Non-petition based)',
    processingTime: 'Varies significantly by Embassy'
  },
  {
    name: 'Australia',
    code: 'au',
    heroImage: '/images/australia.webp',
    description: 'Australia offers a lifestyle-focused migration program. The General Skilled Migration (GSM) program uses a points test to select immigrants who will contribute to the economy.',
    visaCategories: [
      { title: 'Subclass 500 (Student)', description: 'Allows you to stay in Australia to study full-time.' },
      { title: 'Subclass 189/190 (Skilled)', description: 'Points-tested permanent visas for skilled workers.' },
      { title: 'Subclass 600 (Visitor)', description: 'For tourists, business visitors or to visit family.' },
      { title: 'Working Holiday (417/462)', description: 'For young adults to holiday and work in Australia.' }
    ],
    documents: ['Passport', 'Confirmation of Enrolment (CoE)', 'Genuine Temporary Entrant (GTE) statement', 'Overseas Student Health Cover (OSHC)', 'English Test Results'],
    process: ['Gather documents', 'Create ImmiAccount', 'Submit application & pay fee', 'Biometrics & Health Exam'],
    fees: 'AUD $190 - $4,640',
    processingTime: '4 Weeks - 8 Months'
  },
  {
    name: 'Germany',
    code: 'de',
    heroImage: '/images/germany-home.webp',
    description: 'As Europe\'s economic engine, Germany attracts skilled professionals and students. The new Opportunity Card and streamlined Blue Card rules make it easier for qualified talent to enter.',
    visaCategories: [
      { title: 'Student Visa', description: 'For university studies or preparatory measures (Studienkolleg).' },
      { title: 'EU Blue Card', description: 'For highly qualified academics with a job offer in Germany.' },
      { title: 'Job Seeker Visa', description: 'Allows qualified professionals to come to Germany for 6 months to find work.' },
      { title: 'Schengen Visa', description: 'Short-stay visa allowing travel within the Schengen Area.' }
    ],
    documents: ['Passport', 'Biometric Photo', 'Proof of Health Insurance', 'Blocked Account (Finanzierungsnachweis)', 'University Admission / Job Offer'],
    process: ['Prepare application form (Videx)', 'Book appointment at German Mission', 'Submit documents in person', 'Passport collection'],
    fees: '€75 - €110',
    processingTime: '2 - 12 Weeks'
  },
  {
    name: 'New Zealand',
    code: 'nz',
    heroImage: '/images/new-zeland.webp',
    description: 'New Zealand offers a high quality of life and a welcoming environment. The immigration system favors skilled workers, investors, and those looking to study in world-class institutions.',
    visaCategories: [
      { title: 'Skilled Migrant Category', description: 'Points-based visa for people with skills required in New Zealand.' },
      { title: 'Fee Paying Student Visa', description: 'For studying full-time at a New Zealand education provider.' },
      { title: 'Work to Residence', description: 'For those working for an accredited employer in a Tier 1 Green List role.' },
      { title: 'Visitor Visa', description: 'For holidaying or visiting friends and family.' }
    ],
    documents: ['Passport', 'Medical Certificate', 'Police Certificate', 'Offer of Employment (if applicable)', 'Evidence of Funds'],
    process: ['Submit Expression of Interest (EOI)', 'Receive Invitation to Apply', 'Submit Residence Application', 'Assessment and Decision'],
    fees: 'NZD $211 - $4,890+',
    processingTime: '4 Weeks - 9 Months'
  },
  {
    name: 'France',
    code: 'fr',
    heroImage: '/images/france.webp',
    description: 'France remains one of the most popular destinations for students and professionals. The "Passeport Talent" and student visas offer clear routes for non-EU nationals.',
    visaCategories: [
      { title: 'Long Stay Visitor', description: 'For stays over 90 days without engaging in professional activity.' },
      { title: 'Talent Passport', description: 'Multi-year residence permit for highly skilled workers and investors.' },
      { title: 'Student Visa (VLS-TS)', description: 'Serves as a residence permit for students.' },
      { title: 'Schengen Visa', description: 'For short stays up to 90 days.' }
    ],
    documents: ['Passport', 'Proof of accommodation', 'Proof of financial means', 'Medical insurance', 'Campus France authorization (Students)'],
    process: ['Submit application online (France-Visas)', 'Book appointment with VFS Global', 'Biometrics & Interview', 'Passport collection'],
    fees: '€80 - €99',
    processingTime: '2 - 4 Weeks'
  },
  {
    name: 'Italy',
    code: 'it',
    heroImage: '/images/italy.webp',
    description: 'Italy offers various pathways for residency, including the popular Elective Residence Visa for those with passive income, and student visas for its historic universities.',
    visaCategories: [
      { title: 'Elective Residence', description: 'For individuals with high passive income wishing to reside in Italy.' },
      { title: 'Student Visa', description: 'For attending university or language courses.' },
      { title: 'Self-employment Visa', description: 'For freelancers and entrepreneurs (Quota based).' },
      { title: 'Investor Visa', description: 'For those investing significantly in Italian companies or bonds.' }
    ],
    documents: ['Passport', 'Proof of Accommodation', 'Documented Passive Income (Elective)', 'Health Insurance', 'Nulla Osta (if applicable)'],
    process: ['Obtain Nulla Osta (if required)', 'Apply at Italian Consulate', 'Entry into Italy', 'Apply for Permesso di Soggiorno (Residence Permit)'],
    fees: '€116 (Long Stay)',
    processingTime: '1 - 3 Months'
  },
  {
    name: 'Malaysia',
    code: 'my',
    heroImage: '/images/malaysia.jpg',
    description: 'Malaysia offers a vibrant multicultural environment, excellent educational institutions, and growing opportunities for skilled professionals and investors.',
    visaCategories: [
      { title: 'Student Pass', description: 'For international students enrolling in Malaysian universities or colleges.' },
      { title: 'Employment Pass', description: 'For highly skilled expatriates with a job offer from a Malaysian company.' },
      { title: 'MM2H (Malaysia My Second Home)', description: 'A long-term visa for foreign citizens to retire or live in Malaysia.' },
      { title: 'Professional Visit Pass', description: 'For short-term professional engagements.' }
    ],
    documents: ['Passport', 'Offer Letter', 'Medical Report', 'Proof of Financial Capability', 'Academic Certificates'],
    process: ['Check Eligibility', 'Apply Online via EMGS / ESD', 'Receive Approval Letter', 'Travel and Endorse Visa'],
    fees: 'RM 150 - RM 1,000+',
    processingTime: '2 - 8 Weeks'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'uk-skilled-worker-updates-2024',
    title: 'UK Skilled Worker Visa: 2024 Salary Threshold Changes',
    excerpt: 'An in-depth analysis of the new salary requirements for skilled workers and how they impact sponsorship eligibility.',
    content: `
      <h2>The New Financial Reality</h2>
      <p>The UK Home Office has recently announced significant changes to the Skilled Worker visa route. Key changes include the raising of the general salary threshold to <strong>£38,700</strong> per year. This move is designed to reduce net migration and encourage businesses to invest in the local workforce.</p>
      
      <h2>Impact on Sponsorship</h2>
      <p>For employers, this means the cost of sponsoring overseas talent has increased. The "going rate" for many occupation codes has also been updated based on the latest ASHE data. It is crucial to check if your job offer meets these new requirements before applying.</p>

      <h2>Exceptions and New Entrants</h2>
      <p>There are still provisions for "New Entrants" to the labor market, such as recent graduates and those under 26, who can be paid 70% of the going rate. Additionally, roles on the new <strong>Immigration Salary List</strong> (which replaces the Shortage Occupation List) may benefit from a lower salary threshold.</p>

      <h2>Actionable Advice</h2>
      <ul>
        <li>Review your current salary package against the new occupation codes.</li>
        <li>Ensure your Certificate of Sponsorship (CoS) accurately reflects your hours and role.</li>
        <li>Consult with an immigration expert if your salary falls in the borderline zone.</li>
      </ul>
    `,
    author: 'Victoria Sterling',
    role: 'Senior UK Consultant',
    date: 'March 15, 2024',
    category: 'United Kingdom',
    imageUrl: '/images/uk2.webp',
    readTime: '6 min read',
    tags: ['UK Immigration', 'Work Visa', 'Policy Update']
  },
  {
    id: 'canada-express-entry-trends',
    title: 'Canada Express Entry: Category-Based Selection Explained',
    excerpt: 'Understanding the shift towards category-based draws for French speakers and STEM professionals.',
    content: `
      <h2>The Shift to Category-Based Selection</h2>
      <p>Canada's Express Entry system has evolved. The IRCC now prioritizes candidates with specific attributes that support Canada's economic goals. This is a departure from the purely points-based (CRS) selection of the past.</p>
      
      <h2>Who is Being Prioritized?</h2>
      <p>The current categories receiving targeted invitations include:</p>
      <ul>
        <li><strong>French-language proficiency:</strong> Consistently lower CRS cut-offs.</li>
        <li><strong>Healthcare occupations:</strong> Nurses, doctors, and support staff.</li>
        <li><strong>STEM professions:</strong> Software developers, data scientists, and engineers.</li>
        <li><strong>Trade occupations:</strong> Carpenters, plumbers, and electricians.</li>
        <li><strong>Transport and Agri-food:</strong> Critical supply chain roles.</li>
      </ul>

      <h2>What This Means for You</h2>
      <p>If you fall into one of these categories, your chances of receiving an Invitation to Apply (ITA) are significantly higher, even with a lower CRS score. It is highly recommended to maximize your language scores and ensure your work experience is correctly categorized under the new NOC 2021 system.</p>
    `,
    author: 'Ahmed Al-Sayed',
    role: 'Regulated Canadian Immigration Consultant',
    date: 'March 10, 2024',
    category: 'Canada',
    imageUrl: '/images/canada.webp',
    readTime: '5 min read',
    tags: ['Express Entry', 'Canada PR', 'STEM']
  },
  {
    id: 'usa-h1b-modernization',
    title: 'US H-1B Visa Modernization Rule: A New Era',
    excerpt: 'The Department of Homeland Security has proposed rules to modernize the H-1B specialty occupation worker program.',
    content: `
      <h2>Beneficiary-Centric Selection</h2>
      <p>The most significant change in the H-1B modernization rule is the shift to a "beneficiary-centric" selection process. Previously, the more registrations submitted for an individual, the higher their chance of selection. Now, each individual is counted once, regardless of how many job offers they have. This levels the playing field and combats fraud.</p>
      
      <h2>Redefining "Specialty Occupation"</h2>
      <p>USCIS is clarifying the criteria for specialty occupations. There must be a direct relationship between the required degree field and the duties of the position. A general degree (like Business Administration) without further specialization may no longer suffice.</p>

      <h2>Expanded Cap-Gap Protections</h2>
      <p>The rule proposes extending "Cap-Gap" protections for F-1 students, ensuring they don't lose work authorization between the end of their student status and the start of their H-1B employment.</p>
    `,
    author: 'Robert H. Miller',
    role: 'US Immigration Attorney',
    date: 'February 28, 2024',
    category: 'United States',
    imageUrl: '/images/usa2.webp',
    readTime: '7 min read',
    tags: ['H-1B', 'US Visa', 'Work Permit']
  },
  {
    id: 'australia-migration-strategy',
    title: 'Australia\'s Migration Strategy: The End of the BIIP?',
    excerpt: 'Australia is overhauling its Business Innovation and Investment Program. Here is what investors need to consider.',
    content: `
      <h2>A Shift Away from Investment Visas</h2>
      <p>The Australian government released its Migration Strategy, signaling a shift away from the "Golden Ticket" investor visas (BIIP). Reviews found these visas contributed less to the economy than skilled migration. Consequently, allocations for this stream have been slashed.</p>
      
      <h2>Focus on Skilled Innovation</h2>
      <p>The future lies in the <strong>Global Talent Visa</strong> and the upcoming "National Innovation Visa". These routes target high-performing entrepreneurs and researchers who can commercialize ideas in Australia, rather than passive investors.</p>

      <h2>The New "Skills in Demand" Visa</h2>
      <p>This new temporary skilled visa will replace the Temporary Skill Shortage (TSS) visa. It features three tiers, including a "Specialist Skills" pathway for high earners, offering a fast 7-day processing time. This is excellent news for top-tier professionals.</p>
    `,
    author: 'Liam Crest',
    role: 'MARA Registered Agent',
    date: 'February 15, 2024',
    category: 'Australia',
    imageUrl: '/images/australia2.webp',
    readTime: '4 min read',
    tags: ['Australia', 'Investment Visa', 'Migration Strategy']
  },
  {
    id: 'germany-opportunity-card',
    title: 'Germany\'s Opportunity Card (Chancenkarte) Launched',
    excerpt: 'A points-based system for job seekers to enter Germany. Check your eligibility based on language and qualifications.',
    content: `
      <h2>Entering Germany Without a Job Offer</h2>
      <p>Germany has officially entered the race for global talent with the <strong>Chancenkarte</strong>. This visa allows non-EU citizens to enter Germany to look for work for up to a year, provided they meet specific criteria.</p>
      
      <h2>The Points System</h2>
      <p>To qualify, you need a recognized degree or vocational training and must score 6 points based on:</p>
      <ul>
        <li>Language skills (German or English).</li>
        <li>Professional experience.</li>
        <li>Age (younger applicants score higher).</li>
        <li>Connection to Germany (previous residence).</li>
      </ul>

      <h2>Work Rights</h2>
      <p>Holders can work part-time (up to 20 hours) while looking for a permanent role. This reduces the financial burden of the job search significantly compared to previous visa types.</p>
    `,
    author: 'Friedrich Müller',
    role: 'EU Mobility Expert',
    date: 'March 01, 2024',
    category: 'Germany',
    imageUrl: '/images/germany.webp',
    readTime: '5 min read',
    tags: ['Germany', 'Job Seeker', 'EU Visa']
  },
  {
    id: 'france-talent-passport',
    title: 'France "Passeport Talent": The Tech Visa Route',
    excerpt: 'How French Tech accreditation allows startups to hire non-EU talent with simplified procedures.',
    content: `
      <h2>The French Tech Visa</h2>
      <p>The "Passeport Talent" is one of the most streamlined options in Europe. Specifically, the <strong>French Tech</strong> stream allows recognized startups to hire non-EU engineers and executives without a labor market test.</p>
      
      <h2>Key Benefits</h2>
      <ul>
        <li><strong>4-Year Validity:</strong> Renewable residence permit.</li>
        <li><strong>Family Inclusion:</strong> Spouse receives full work rights automatically.</li>
        <li><strong>No Sponsorship Fee:</strong> Unlike the UK, costs for employers are minimal.</li>
      </ul>

      <h2>Eligibility</h2>
      <p>You need a Master's degree (or 5 years experience) and a contract with an eligible company paying at least twice the minimum wage. It is a fast-track route designed to make France a global tech hub.</p>
    `,
    author: 'Camille Dubois',
    role: 'French Immigration Specialist',
    date: 'February 20, 2024',
    category: 'France',
    imageUrl: '/images/france.webp',
    readTime: '4 min read',
    tags: ['French Tech', 'Talent Passport', 'Expat']
  },
  {
    id: 'italy-digital-nomad',
    title: 'Italy Approves Digital Nomad Visa: Requirements & Process',
    excerpt: 'Remote workers can now legally reside in Italy. We break down the income and insurance requirements.',
    content: `
      <h2>Living La Dolce Vita</h2>
      <p>After much anticipation, the implementing decree for Italy's Digital Nomad visa has been signed. This allows highly skilled non-EU freelancers and remote employees to live in Italy while working for foreign clients.</p>
      
      <h2>Strict Income Requirements</h2>
      <p>Applicants must prove an annual income of roughly <strong>€28,000</strong>. You must also have comprehensive health insurance valid for Italy and proof of accommodation.</p>

      <h2>Tax Implications</h2>
      <p>Becoming a tax resident in Italy is a serious consideration. However, the "Regime Impatriati" (though recently reformed) may still offer tax breaks for new residents who shift their tax domicile to Italy. Consulting a tax advisor is mandatory before applying.</p>
    `,
    author: 'Marco Bianchi',
    role: 'Legal Consultant - Italy',
    date: 'March 18, 2024',
    category: 'Italy',
    imageUrl: '/images/italy2.webp',
    readTime: '5 min read',
    tags: ['Digital Nomad', 'Italy', 'Remote Work']
  },
  {
    id: 'nz-green-list',
    title: 'New Zealand Green List: Tier 1 vs Tier 2 Roles',
    excerpt: 'Understanding the difference between "Straight to Residence" and "Work to Residence" pathways.',
    content: `
      <h2>The Green List Pathways</h2>
      <p>Immigration New Zealand uses the Green List to fast-track roles in high demand. It is divided into two tiers:</p>
      
      <h2>Tier 1: Straight to Residence</h2>
      <p>Roles like doctors, engineers, and IT specialists can apply for residency <strong>immediately</strong> upon arrival. This provides certainty and security for families moving across the world.</p>

      <h2>Tier 2: Work to Residence</h2>
      <p>Roles like teachers and tradespeople must work in New Zealand for <strong>24 months</strong> before applying for residence. While longer, it is a guaranteed pathway if you stay with an accredited employer.</p>

      <h2>Accredited Employer Work Visa (AEWV)</h2>
      <p>Almost all work visas now require the employer to be accredited. Ensure your potential employer has this status before accepting a job offer.</p>
    `,
    author: 'Aroha Nikau',
    role: 'LIA (Licensed Immigration Adviser)',
    date: 'January 25, 2024',
    category: 'New Zealand',
    imageUrl: '/images/new-zeland.webp',
    readTime: '6 min read',
    tags: ['Green List', 'New Zealand', 'Residency']
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'usman-canada-study-permit',
    name: 'Muhammad Usman Khan',
    destination: 'Canada',
    visaType: 'Student Visa (SDS)',
    imageUrl: '/images/profiles/story-1.jpg',
    date: '18 March 2025',
    story: 'After one refusal, his Canadian Study Permit was approved in five weeks through a completely rebuilt file with a revised SOP and clean financial evidence.',
    fullStory: 'Muhammad, a graduate of UET Lahore with a Bachelor\'s in Mechanical Engineering, approached us in October 2024 after his first study permit application was refused under the "purpose of visit" clause. He had been admitted to a two-year Post-Graduate Diploma in Project Management at a college in Toronto, but his SOP focused almost entirely on salary gains rather than genuine academic progression.\n\nWe rebuilt his file from scratch. First, we revised his Statement of Purpose to clearly connect his engineering background to the diploma and his long-term plan of returning to Pakistan to join a multinational EPC firm. We restructured his family ties evidence, added his parents\' property valuation certificates, and organised his father\'s business bank statements into a clean, indexed format.\n\nHis GIC was funded, and we matched it with six months of consistent savings history in the family account. After submission through the SDS channel, the visa office returned a passport request within four weeks. Usman received his approval letter on 18 March 2025 and flew to Toronto in August for the fall intake.',
    process: [
      'Initial profile assessment to identify the reason behind the previous refusal',
      'Shortlisting an affordable, IRCC-recognised college and re-evaluating course fit',
      'Rewriting the Statement of Purpose with a clear academic narrative',
      'Restructuring proof of funds, GIC, and six-month bank history',
      'Submitting the complete SDS application with a valid IELTS result',
      'Biometrics and embassy correspondence handled end-to-end'
    ],
    beforeStatus: '1 Previous Refusal',
    afterStatus: 'Study Permit Approved',
    timeline: 'Approved in 5 weeks'
  },
  {
    id: 'ayesha-uk-visit-visa',
    name: 'Ayesha Tariq',
    destination: 'United Kingdom',
    visaType: 'Standard Visitor Visa',
    imageUrl: '/images/profiles/woman-1.jpg',
    date: '18 April 2025',
    story: 'Approved in under two weeks without an interview, thanks to a strong sponsor declaration and a clearly documented purpose of visit.',
    fullStory: 'Ayesha, a marketing executive in Karachi, wanted to visit her brother who is studying in Manchester. Her challenge was a modest salary and a single bank account that fluctuated every month.\n\nWe prepared a detailed sponsor declaration from her father, who owns a textile unit, and paired it with his audited accounts and FBR returns. We also wrote a clear cover letter explaining the purpose of her visit, her approved leave from work, and her return ties.\n\nHer husband\'s employment letter and the family property documents were attached to show strong ties to Pakistan. The application was lodged online and biometrics were completed at the UKVI Pakistan centre in Lahore on 8 April 2025. Ten working days later, the visa was approved without an interview.',
    process: [
      'Free eligibility check and travel history review',
      'Preparing the sponsor declaration and financial evidence',
      'Drafting a purpose-of-visit cover letter with return ties',
      'Completing the online UKVI application and fee payment',
      'Booking and preparing for the biometric appointment in Lahore',
      'Travelling and courier tracking of the passport'
    ],
    beforeStatus: 'Irregular Bank History',
    afterStatus: 'Visit Visa Approved',
    timeline: 'Approved in 10 working days'
  },
  {
    id: 'bilal-australia-student-visa',
    name: 'Bilal Ahmed',
    destination: 'Australia',
    visaType: 'Student Visa (Subclass 500)',
    imageUrl: '/images/profiles/story-3.jpg',
    date: '29 May 2025',
    story: 'Complex family income evidence was structured properly, and his Australian Student Visa was granted with no further documents requested.',
    fullStory: 'Bilal had already received a Confirmation of Enrolment for a Bachelor of Information Technology at a university in Melbourne, but he was stuck on the financial evidence. His family income came mostly from a real estate rental business that was not documented on paper.\n\nWe helped him structure the proofs: a formal rental agreement, verified tenancy receipts, and a sponsorship declaration from his uncle, a Pakistani national working in the UAE. We drafted a comprehensive GTE statement covering his genuine temporary entrant status, course choice, and employment plans.\n\nHis funds were held in a fixed deposit for three months before submission as required by the Department of Home Affairs. The visa was granted on 29 May 2025 with no further documents requested.',
    process: [
      'Review of the CoE and course selection against career goals',
      'Structuring undocumented family income into acceptable proofs',
      'Preparing the Genuine Temporary Entrant (GTE) statement',
      'Fixing three months of fund deposit as per DHA requirements',
      'Health examinations and police clearance coordination',
      'Online lodgement through ImmiAccount with regular status checks'
    ],
    beforeStatus: 'Undocumented Income',
    afterStatus: 'Student Visa Granted',
    timeline: 'Granted in 7 weeks'
  },
  {
    id: 'hina-malaysia-student-pass',
    name: 'Hina Shaukat',
    destination: 'Malaysia',
    visaType: 'Student Pass (EMGS)',
    imageUrl: '/images/profiles/woman-2.jpg',
    date: '12 June 2025',
    story: 'Admission secured in Kuala Lumpur and Student Pass approved through the correct EMGS route, avoiding the tourist-visa misconception.',
    fullStory: 'Hina, a fresh graduate from Lahore, wanted to pursue an MBA in Malaysia but was overwhelmed by the difference between the Student Pass and a visitor\'s visa for course inquiries.\n\nHer previous consultant had told her she could simply travel on a tourist visa and convert it later, which is not accurate under Malaysian immigration rules. We helped her apply directly to a private university in Kuala Lumpur and obtained her Conditional Offer Letter.\n\nWe guided her through the entire EMGS process. Her Medical Examination Report was arranged at an approved panel clinic, and the eVAL was issued within five weeks. Once she arrived in Malaysia, we coordinated the endorsement of her Student Pass at the immigration office. She joined the June intake with complete peace of mind.',
    process: [
      'University selection and securing a Conditional Offer Letter',
      'Deposit of tuition fees and processing through EMGS',
      'Medical screening at an approved panel clinic',
      'eVAL approval and single entry visa from the embassy',
      'Flight coordination and arrival assistance in Kuala Lumpur',
      'Student Pass endorsement at the Malaysian immigration department'
    ],
    beforeStatus: 'Wrong Visa Advice',
    afterStatus: 'Student Pass Approved',
    timeline: 'eVAL issued in 5 weeks'
  },
  {
    id: 'hamza-usa-b2-visa',
    name: 'Hamza Raza',
    destination: 'United States',
    visaType: 'B1/B2 Visitor Visa',
    imageUrl: '/images/profiles/story-5.jpg',
    date: '22 April 2025',
    story: 'A rebuilt DS-160 and funded itinerary turned a twice-closed application into a five-year B1/B2 visa on interview day.',
    fullStory: 'Hamza runs a small online retail business in Islamabad and had applied for a B1/B2 visa twice before with no interview invitation. Both times the application was closed without an interview, which left him frustrated.\n\nThe problem was a weak profile: a one-year-old business, no proof of family ties, and a travel history limited to Dubai. We restructured his DS-160 to highlight his registered company, NTN registration, and growing order book.\n\nWe added a fully funded itinerary for a two-week stay with relatives, a detailed sponsor letter, and his parents\' property documents. He was called for an interview at the US Embassy on 22 April 2025 and received a five-year B1/B2 visa the same afternoon.',
    process: [
      'Complete review of the two previous application records',
      'Rebuilding the DS-160 with a stronger business profile',
      'Preparing a funded itinerary and sponsor documentation',
      'Mock interview session focused on purpose and return ties',
      'Interview at the US Embassy in Islamabad and instant approval',
      'Visa delivery and travel documentation support'
    ],
    beforeStatus: '2 Applications Closed',
    afterStatus: '5-Year B1/B2 Approved',
    timeline: 'Approved same day as interview'
  },
  {
    id: 'sana-ireland-study-visa',
    name: 'Sana Javed',
    destination: 'Ireland',
    visaType: 'Study Visa (Stamp 2)',
    imageUrl: '/images/profiles/woman-3.jpg',
    date: '05 June 2025',
    story: 'A two-year ACCA study gap was explained properly, and her Irish Study Visa was approved in three weeks.',
    fullStory: 'Sana completed her ACCA and had a two-year study gap working in a local audit firm. She wanted to pursue a Master\'s in Accounting at a university in Dublin but was worried that her gap and one weak module would hurt her chances.\n\nWe prepared a strong SOP explaining her professional growth during the gap and how the master\'s programme fit into her career. We also arranged her IELTS, secured her scholarship confirmation letter, and organised a six-month savings history to cover the tuition deposit and first year\'s living expenses.\n\nHer biometrics were completed at the VFS centre in Lahore, and the visa was approved in just three weeks — well before her September start date.',
    process: [
      'SOP drafted around the study gap and ACCA progression',
      'IELTS scheduling and preparation guidance',
      'Scholarship confirmation and financial proof structuring',
      'Online application and fee payment through the Irish system',
      'Biometrics at the VFS centre in Lahore',
      'Approval and pre-departure briefing'
    ],
    beforeStatus: '2-Year Study Gap',
    afterStatus: 'Study Visa Approved',
    timeline: 'Approved in 3 weeks'
  },
  {
    id: 'adnan-canada-visit-visa',
    name: 'Adnan Ghafoor',
    destination: 'Canada',
    visaType: 'Temporary Resident Visa (TRV)',
    imageUrl: '/images/profiles/story-7.jpg',
    date: '26 June 2025',
    story: 'Irregular bank deposits were replaced with a clean financial picture, and his TRV was approved in 15 days.',
    fullStory: 'Adnan wanted to visit his sister, a Canadian permanent resident in Mississauga, for her wedding. His bank statements showed large, irregular deposits which are a common red flag for visa officers.\n\nWe replaced this with a clean picture: his salary account of three years with a private bank, a credit history report, his travel insurance, and a signed sponsorship from his sister backed by her Notice of Assessment and employment letter.\n\nA detailed family tree and wedding invitation photographs helped establish the genuine purpose of the trip. His TRV application was submitted online on 11 June 2025 and approved within 15 days, well in time for the wedding.',
    process: [
      'Detailed case review to identify red flags in the bank history',
      'Preparing the sponsor\'s NOA and employment documents',
      'Cleaning up the financial narrative with salary slips and tax history',
      'Compiling family ties evidence and wedding invitation documents',
      'Online TRV submission and biometric scheduling',
      'Approval tracking and passport submission guidance'
    ],
    beforeStatus: 'Irregular Deposits',
    afterStatus: 'TRV Approved',
    timeline: 'Approved in 15 days'
  },
  {
    id: 'rabia-germany-study-visa',
    name: 'Rabia Nawaz',
    destination: 'Germany',
    visaType: 'National Visa (Student)',
    imageUrl: '/images/profiles/woman-4.jpg',
    date: '16 July 2025',
    story: 'A carefully planned blocked account and notarised funding strategy led to a German Student Visa in eight weeks.',
    fullStory: 'Rabia received an admission letter for a Bachelor\'s in Data Science at a public university in Berlin. Her parents are government employees with a modest but stable income, so the blocked account requirement of around €11,000 felt out of reach.\n\nWe planned the funding in advance: her father\'s provident fund, a short-term family loan documented through a notarised gift deed, and three months of consistent savings. The money was transferred to a blocked account and the confirmation was submitted with the visa file.\n\nHer interview at the German Embassy in Karachi went smoothly, and her national visa was issued on 16 July 2025 — exactly eight weeks after submission.',
    process: [
      'Course and university verification for the German system',
      'Blocked account planning and funding strategy',
      'Notarised gift deed and savings documentation',
      'Videx form completion and appointment booking',
      'Interview preparation and embassy submission',
      'Visa issuance and blocked account refund guidance'
    ],
    beforeStatus: 'Modest Family Income',
    afterStatus: 'National Visa Approved',
    timeline: 'Approved in 8 weeks'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Syed Ali Raza',
    rating: 5,
    quote: 'I applied for a German Job Seeker visa after being refused once on my own. The team rebuilt my entire profile, corrected my documentation and guided me through the interview. Transparent process, zero hidden charges.',
    date: 'May 2025',
    imageUrl: '/images/profiles/review-1.jpg'
  },
  {
    id: '2',
    name: 'Fatima Ahmed',
    rating: 5,
    quote: 'My husband and I needed UK visit visas for our son\'s graduation in London. Their checklist was so detailed that we were approved in under two weeks without an interview. Truly professional team in Lahore.',
    date: 'April 2025',
    imageUrl: '/images/profiles/woman-5.jpg'
  },
  {
    id: '3',
    name: 'Hassan Mehmood',
    rating: 5,
    quote: 'From university admission to the visa interview, everything was handled step by step. They helped me secure my Australian student visa even though my family\'s income proofs were complicated.',
    date: 'June 2025',
    imageUrl: '/images/profiles/review-3.jpg'
  },
  {
    id: '4',
    name: 'Maryam Iqbal',
    rating: 5,
    quote: 'As a single female applicant I was nervous about my first international trip. They prepared my Ireland study visa with complete honesty about the requirements. Approved in three weeks.',
    date: 'July 2025',
    imageUrl: '/images/profiles/woman-6.jpg'
  },
  {
    id: '5',
    name: 'Usman Khalid',
    rating: 5,
    quote: 'Highly recommended for visit visas. My earlier US application was closed without an interview. Apex Route rebuilt my DS-160 and I received a five-year B1/B2 visa on the same day as my interview.',
    date: 'April 2025',
    imageUrl: '/images/profiles/review-5.jpg'
  },
  {
    id: '6',
    name: 'Zainab Fatima',
    rating: 5,
    quote: 'The consultants explained every single document required for my Malaysia Student Pass. No false promises, just clear guidance. I joined my MBA programme in Kuala Lumpur without any trouble.',
    date: 'August 2025',
    imageUrl: '/images/profiles/woman-7.jpg'
  }
];