export const firm = {
  name: 'Ashworth & Vale',
  tagline: 'Corporate Legal Counsel',
  phone: '+91 98765 43210',
  email: 'counsel@ashworthvale.com',
  whatsapp: '919876543210',
  linkedin: 'https://www.linkedin.com',
  address: {
    line1: '42 Marina Boulevard, Level 18',
    line2: 'Financial District',
    city: 'Singapore 018982',
  },
  hours: {
    weekdays: 'Mon – Fri: 9:00 AM – 6:30 PM',
    saturday: 'Sat: 10:00 AM – 2:00 PM',
    sunday: 'Sun: Closed',
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

export const stats = [
  { value: 20, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Businesses Represented' },
  { value: 1500, suffix: '+', label: 'Successful Cases' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
] as const

export const about = {
  name: 'Jonathan Ashworth',
  title: 'Managing Partner & Corporate Legal Consultant',
  portrait:
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
  biography:
    'Jonathan Ashworth is a distinguished corporate counsel with over two decades of experience advising boards, founders, and institutional investors across Asia, Europe, and North America. Known for strategic clarity and uncompromising discretion, he has guided landmark transactions and high-stakes commercial disputes.',
  journey:
    'Beginning his career at a premier international firm in London, Jonathan progressed through increasingly senior roles before founding Ashworth & Vale. His practice blends rigorous legal analysis with commercial pragmatism — ensuring every recommendation advances both legal protection and business objectives.',
  education: [
    'LL.B. (Hons), University of Cambridge',
    'LL.M. Corporate Law, Columbia Law School',
    'Diploma in International Arbitration, CIArb',
  ],
  certifications: [
    'Certified Corporate Governance Professional',
    'Accredited Mediator — Singapore Mediation Centre',
    'Fellow, Chartered Institute of Arbitrators',
  ],
  barMemberships: [
    'Singapore Bar',
    'England & Wales (Solicitor)',
    'New York State Bar',
  ],
  values: [
    { title: 'Integrity', description: 'Unwavering ethical standards in every engagement.' },
    { title: 'Excellence', description: 'Meticulous preparation and world-class counsel.' },
    { title: 'Confidentiality', description: 'Absolute discretion as a non-negotiable principle.' },
    { title: 'Partnership', description: 'Long-term counsel aligned with your business goals.' },
  ],
}

export const practiceAreas = [
  {
    id: 'corporate',
    title: 'Corporate Law',
    description:
      'End-to-end counsel on governance, restructuring, shareholder agreements, and board advisory.',
    icon: 'Building2',
  },
  {
    id: 'formation',
    title: 'Business Formation',
    description:
      'Strategic entity structuring, incorporation, and foundational agreements for growing enterprises.',
    icon: 'Briefcase',
  },
  {
    id: 'ma',
    title: 'Mergers & Acquisitions',
    description:
      'Full-cycle M&A support — due diligence, negotiation, documentation, and post-deal integration.',
    icon: 'GitMerge',
  },
  {
    id: 'contracts',
    title: 'Contract Drafting',
    description:
      'Precision commercial contracts that protect your interests and anticipate future disputes.',
    icon: 'FileText',
  },
  {
    id: 'litigation',
    title: 'Commercial Litigation',
    description:
      'Strategic dispute resolution and courtroom advocacy in complex commercial matters.',
    icon: 'Scale',
  },
  {
    id: 'compliance',
    title: 'Compliance & Regulatory',
    description:
      'Proactive regulatory frameworks that reduce risk and sustain operational integrity.',
    icon: 'ShieldCheck',
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    description:
      'Protection and commercialisation of trademarks, patents, trade secrets, and brand assets.',
    icon: 'Lightbulb',
  },
  {
    id: 'employment',
    title: 'Employment Law',
    description:
      'Executive contracts, workplace policies, and dispute counsel for employers and leadership.',
    icon: 'Users',
  },
  {
    id: 'tax',
    title: 'Tax Advisory',
    description:
      'Structuring advice and cross-border tax counsel coordinated with specialist advisors.',
    icon: 'Calculator',
  },
] as const

export const careerTimeline = [
  {
    year: '2003',
    title: 'Associate Lawyer',
    description: 'Joined a Magic Circle firm in London, focusing on corporate transactions.',
  },
  {
    year: '2008',
    title: 'Senior Associate',
    description: 'Led cross-border deal teams across Europe and Asia-Pacific markets.',
  },
  {
    year: '2013',
    title: 'Partner',
    description: 'Elevated to Partner, expanding the firm’s regional M&A practice.',
  },
  {
    year: '2018',
    title: 'Managing Partner',
    description: 'Assumed leadership of the corporate and commercial practice group.',
  },
  {
    year: '2025',
    title: 'Corporate Legal Consultant',
    description: 'Founded Ashworth & Vale to deliver boutique, high-touch counsel.',
  },
] as const

export const whyChooseUs = [
  {
    title: 'Strategic Business Advice',
    description:
      'Legal solutions designed around commercial outcomes — not just technical compliance.',
    icon: 'Target',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear timelines, candid assessments, and no surprises throughout your engagement.',
    icon: 'MessageSquare',
  },
  {
    title: 'Confidential Legal Support',
    description:
      'Bank-grade discretion and secure processes for your most sensitive matters.',
    icon: 'Lock',
  },
  {
    title: 'Proven Track Record',
    description:
      'A documented history of favourable outcomes across transactions and disputes.',
    icon: 'Trophy',
  },
] as const

export const caseResults = [
  {
    title: 'Litigation Cost Recovery',
    result: 'Saved client ₹50M in litigation',
    description:
      'Negotiated a favourable settlement that eliminated protracted court exposure and preserved commercial relationships.',
  },
  {
    title: 'Landmark Acquisition',
    result: 'Managed ₹500Cr acquisition',
    description:
      'Led end-to-end counsel on a multi-jurisdictional acquisition spanning diligence, SPA negotiation, and closing.',
  },
  {
    title: 'Cross-Border Dispute',
    result: 'Resolved international commercial dispute',
    description:
      'Secured an arbitration award and enforceable settlement across three jurisdictions within 14 months.',
  },
  {
    title: 'Compliance Transformation',
    result: 'Reduced compliance risks by 80%',
    description:
      'Redesigned regulatory frameworks for a fintech group, materially lowering exposure and audit findings.',
  },
] as const

export const testimonials = [
  {
    name: 'Priya Mehta',
    role: 'CEO, Meridian Capital',
    quote:
      'Ashworth & Vale brought clarity to a complex acquisition. Their counsel was precise, commercially astute, and utterly discreet.',
    rating: 5,
    company: 'Meridian',
  },
  {
    name: 'James Thornton',
    role: 'General Counsel, Apex Holdings',
    quote:
      'In twenty years of working with external counsel, few have matched their combination of legal depth and boardroom presence.',
    rating: 5,
    company: 'Apex',
  },
  {
    name: 'Wei Lin Chen',
    role: 'Founder, Horizon Tech',
    quote:
      'From incorporation to Series B, they have been our trusted legal partner. Responsive, strategic, and always ahead of risk.',
    rating: 5,
    company: 'Horizon',
  },
  {
    name: 'Olivia Bennett',
    role: 'Managing Director, Sterling Ventures',
    quote:
      'Their litigation strategy saved us millions and preserved a critical partnership. Exceptional judgment under pressure.',
    rating: 5,
    company: 'Sterling',
  },
] as const

export const faqs = [
  {
    question: 'How do I book a consultation?',
    answer:
      'Use the appointment form on this website, or contact us via phone, email, or WhatsApp. Our team will confirm a suitable slot within one business day.',
  },
  {
    question: 'What industries do you serve?',
    answer:
      'We advise clients across technology, financial services, manufacturing, real estate, healthcare, and professional services — with particular strength in cross-border corporate matters.',
  },
  {
    question: 'Do you offer online consultation?',
    answer:
      'Yes. Secure video consultations are available for clients worldwide, alongside in-person meetings at our Singapore office.',
  },
  {
    question: 'How are consultation fees charged?',
    answer:
      'Initial consultations are offered at a fixed fee. Ongoing matters may be structured as hourly, capped, or project-based arrangements — always agreed in writing before work begins.',
  },
  {
    question: 'Is my information kept confidential?',
    answer:
      'Absolutely. Client confidentiality is foundational to our practice. All communications and documents are handled under strict professional privilege and secure protocols.',
  },
] as const

export const businessTypes = [
  'Startup / Scale-up',
  'SME',
  'Private Limited',
  'Public Company',
  'Investment Firm',
  'Multinational',
  'Other',
] as const

export const legalRequirements = [
  'Corporate Advisory',
  'Mergers & Acquisitions',
  'Contract Review',
  'Litigation / Dispute',
  'Compliance',
  'Employment Matter',
  'IP Protection',
  'Other',
] as const

export const timeSlots = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
] as const
