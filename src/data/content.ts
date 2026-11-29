import {
  PathwayInfo,
  ServiceItemInfo,
  StepperStep,
  WhyChooseUsItem,
  TestimonialScreenshot,
  FAQItem,
} from "@/types";

export const SITE_METADATA = {
  brandName: "Aspiring Mariners",
  tagline: "Navigate Your Future. Build Your Career at Sea.",
  eyebrow: "Merchant Navy Career Guidance",
  targetRegions: "Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana",
  officialEmailPlaceholder: "[PLACEHOLDER: official email]",
  officialWhatsAppPlaceholder: "[PLACEHOLDER: official WhatsApp number]",
  officialOfficeLocationPlaceholder: "[PLACEHOLDER: South India Guidance Desk - Official address to be confirmed]",
  officialSocials: {
    linkedin: "https://www.linkedin.com/company/aspiringmariners-placeholder",
    instagram: "https://www.instagram.com/aspiringmariners_placeholder",
    facebook: "https://www.facebook.com/aspiringmariners.placeholder",
    linktree: "https://linktr.ee/aspiringmariners_placeholder",
  },
};

export const ABOUT_US_DATA = {
  sectionTitle: "About Aspiring Mariners",
  sectionSubtitle: "Empowering aspiring seafarers and their families with transparent, realistic maritime guidance.",
  approvedAboutTextPlaceholder: "[PLACEHOLDER: Approved About Us text]",
  introText:
    "Aspiring Mariners was established to provide aspiring students and their families across South India—Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, and Telangana—with honest, structured, and realistic career guidance for the Merchant Navy. Navigating maritime admissions requires accurate understanding of entrance examinations, Directorate General of Shipping (DG Shipping) medical guidelines, and company sponsorship frameworks. Our advisory bridge connects aspiring mariners with legitimate educational pathways.",
  visionTitle: "Our Vision",
  visionText:
    "[PLACEHOLDER: Approved Vision statement - To establish an ethical, highly trusted standard in maritime career guidance across India, ensuring every student makes an informed, transparent choice before stepping aboard.]",
  missionTitle: "Our Mission",
  missionText:
    "[PLACEHOLDER: Approved Mission statement - To demystify Merchant Navy entrance and sponsorship pathways through personalised one-to-one mentorship, rigorous eligibility verification, and structured application assistance.]",
};

/**
 * Launch Pathways: Exactly three routes as mandated by brief.
 * No ETO, GME, GP Rating, or other pathways.
 */
export const CAREER_PATHWAYS_DATA: PathwayInfo[] = [
  {
    id: "dns",
    code: "DNS",
    title: "Diploma in Nautical Science (DNS)",
    shortOverview:
      "A 1-year residential pre-sea diploma followed by 18 months of mandatory onboard structured training (cadetship), leading to Second Mate Foreign Going Certificate of Competency.",
    routeDescription:
      "Direct deck officer route. Most premier shipping companies recruit students for DNS via pre-admission sponsorship. Upon completing 1-year academy training and mandatory sea-time cadetship, cadets appear for DG Shipping examination to become licensed Third Officers.",
    eligibilityNote: "Eligibility depends on your profile and current official requirements",
    sourceLastUpdated: "[PLACEHOLDER: Source and last updated date - DG Shipping / IMU Guidelines 2024-2025]",
    ctaText: "Enquire about DNS",
    pathwayValue: "DNS",
  },
  {
    id: "bsc-ns",
    code: "B.Sc. Nautical Science",
    title: "B.Sc. Nautical Science",
    shortOverview:
      "A 3-year residential university degree program covering celestial navigation, cargo handling, maritime commerce, and naval architecture, followed by 12 months onboard cadetship.",
    routeDescription:
      "Comprehensive academic and nautical degree route. Graduating cadets complete reduced sea-time cadetship to qualify for Second Mate examinations. Equips candidates with a full collegiate bachelor's degree offering long-term maritime and shore-based career versatility.",
    eligibilityNote: "Eligibility depends on your profile and current official requirements",
    sourceLastUpdated: "[PLACEHOLDER: Source and last updated date - DG Shipping / IMU Guidelines 2024-2025]",
    ctaText: "Enquire about B.Sc. Nautical Science",
    pathwayValue: "B.Sc. Nautical Science",
  },
  {
    id: "btech-me",
    code: "B.Tech Marine Engineering",
    title: "B.Tech Marine Engineering",
    shortOverview:
      "A 4-year professional engineering degree focused on marine propulsion plants, electrical systems, automation, fluid mechanics, and shipboard auxiliary machinery, followed by 6 months onboard training.",
    routeDescription:
      "Shipboard engineering leadership route. Prepares technical candidates to take charge of complex engine rooms, automated power generators, and mechanical systems. Graduates start as Junior Marine Engineers and progress through Class IV to Chief Engineer certification.",
    eligibilityNote: "Eligibility depends on your profile and current official requirements",
    sourceLastUpdated: "[PLACEHOLDER: Source and last updated date - DG Shipping / IMU Guidelines 2024-2025]",
    ctaText: "Enquire about B.Tech Marine Engineering",
    pathwayValue: "B.Tech Marine Engineering",
  },
];

/**
 * Our Services: Exactly 11 items as mandated by brief.
 * IMU-CET expanded on first use.
 */
export const SERVICES_DATA: ServiceItemInfo[] = [
  {
    number: "01",
    title: "Career counselling and pathway selection",
    description: "Structured evaluation of academic strengths, aptitude, and preference between deck operations and engine room technical commands.",
  },
  {
    number: "02",
    title: "Eligibility and student profile assessment",
    description: "Rigorous verification of 10+2 marks (Physics, Chemistry, Mathematics, and English), candidate age limits, and DG Shipping medical standards.",
  },
  {
    number: "03",
    title: "DNS sponsorship guidance",
    description: "Step-by-step guidance on shipping company sponsorship schedules, application windows, and pre-sea preparation prerequisites.",
  },
  {
    number: "04",
    title: "B.Sc. Nautical Science sponsorship guidance",
    description: "Strategic advisory on premier shipping liners and maritime institutes offering sponsored university degree courses.",
  },
  {
    number: "05",
    title: "B.Tech Marine Engineering admission guidance",
    description: "Guidance on application processes, entrance protocols, and eligibility criteria for four-year accredited maritime engineering colleges.",
  },
  {
    number: "06",
    title: "Shipping company application assistance",
    description: "Careful guidance through company portals, document formatting, personal statement reviews, and application deadline tracking.",
  },
  {
    number: "07",
    title: "Sponsorship interview preparation",
    description: "Realistic technical fundamentals review, maritime situation-handling briefing, and communication etiquette coaching.",
  },
  {
    number: "08",
    title: "College / institute selection guidance",
    description: "Unbiased insights into DG Shipping-approved institutes, campus training infrastructure, maritime workshops, and placement histories.",
  },
  {
    number: "09",
    title: "Admission and documentation assistance",
    description: "End-to-end checklist support for academic certificates, medical examination protocols, passport requisites, and INDoS issuance.",
  },
  {
    number: "10",
    title: "Personalised one-to-one student support",
    description: "Dedicated mentor access answering questions directly for both candidates and parents at every phase of the admission cycle.",
  },
  {
    number: "11",
    title: "IMU-CET preparation and guidance",
    description: "Syllabus mapping, study schedules, and mock assessment advice for the Indian Maritime University Common Entrance Test (IMU-CET).",
  },
];

export const SPONSORSHIP_GUIDANCE_DATA = {
  sectionTitle: "Sponsorship Guidance",
  sectionSubtitle: "Understanding the maritime sponsorship model and securing your training pathway responsibly.",
  introParagraph:
    "In the Merchant Navy, a 'sponsorship' is a pre-admission employment agreement issued by a certified shipping company or ship management liner. When a student secures sponsorship, the shipping company commits to providing the mandatory onboard training (sea-time cadetship) upon successful completion of pre-sea academic training. This removes the uncertainty of seeking onboard training berths after graduation.",
  preparationDetails: [
    {
      title: "How Candidates Prepare",
      description:
        "Shipping companies evaluate candidates through written entrance assessments covering mathematics, physics, English, and psychometric aptitude, followed by a personal interview and strict DG Shipping-certified medical and eyesight fitness examinations.",
    },
    {
      title: "Our Guidance Role",
      description:
        "Aspiring Mariners helps students understand company selection calendars, build targeted study routines, refine interview communication, and ensure error-free documentation prior to formal submissions.",
    },
  ],
  mandatoryCallout:
    "Aspiring Mariners provides guidance and application assistance. Sponsorship, selection, admission and employment decisions are made by shipping companies, colleges and maritime authorities. We do not promise or guarantee any outcome.",
};

export const HOW_IT_WORKS_DATA: StepperStep[] = [
  {
    stepNumber: "01",
    title: "Submit an enquiry",
    description: "Share your contact details and academic background through our brief online enquiry form.",
  },
  {
    stepNumber: "02",
    title: "Initial discussion",
    description: "Speak directly with an advisor to discuss your career aspirations, queries, and current timeline.",
  },
  {
    stepNumber: "03",
    title: "Profile and eligibility guidance",
    description: "Receive a thorough evaluation of your marks, medical eligibility criteria, and suitable pathways.",
  },
  {
    stepNumber: "04",
    title: "Suitable next steps",
    description: "Get a clear roadmap covering entrance exams, sponsorship company tests, and application schedules.",
  },
  {
    stepNumber: "05",
    title: "Follow-up support",
    description: "Receive continuous guidance through application filing, interview preparation, and admission milestones.",
  },
];

export const WHY_CHOOSE_US_DATA: WhyChooseUsItem[] = [
  {
    title: "Personalised one-to-one support",
    description: "Every student and parent receives dedicated, individual attention suited to their specific academic profile and location.",
  },
  {
    title: "Transparent guidance",
    description: "Honest clarity regarding realistic costs, DG Shipping medical standards, and competitive selection criteria.",
  },
  {
    title: "Clear explanation of the process",
    description: "We demystify the multi-stage journey of entrance exams, sponsorship tests, and maritime institute requirements.",
  },
  {
    title: "Pathway-focused advice",
    description: "Unbiased recommendations strictly focused on legitimate, recognized Merchant Navy pathways for your future.",
  },
];

/**
 * Student Testimonials: The only image section on the website.
 * Reads genuine WhatsApp screenshots from config array.
 * Note: Screenshots require permission and must have phone numbers, profile photos,
 * and personal names blurred or cropped unless explicit written permission covers them.
 */
export const TESTIMONIALS_CONFIG: TestimonialScreenshot[] = [
  {
    id: "whatsapp-1",
    src: "/assets/testimonials/testimonial-placeholder-1.svg",
    alt: "WhatsApp feedback screenshot from candidate discussing DNS sponsorship guidance and exam timeline",
    label: "Student Feedback",
    isPlaceholder: true,
  },
  {
    id: "whatsapp-2",
    src: "/assets/testimonials/testimonial-placeholder-2.svg",
    alt: "WhatsApp feedback screenshot from a parent expressing appreciation for transparent admission advice",
    label: "Parent Feedback",
    isPlaceholder: true,
  },
  {
    id: "whatsapp-3",
    src: "/assets/testimonials/testimonial-placeholder-3.svg",
    alt: "WhatsApp feedback screenshot from candidate regarding IMU-CET study direction and mock tests",
    label: "Student Feedback",
    isPlaceholder: true,
  },
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-eligibility",
    topic: "Eligibility",
    question: "What are the fundamental eligibility requirements for entering the Merchant Navy?",
    answer:
      "[PLACEHOLDER: verified answer needed - Candidate must have passed 10+2 with Physics, Chemistry, and Mathematics (PCM) with minimum 60% aggregate marks, and at least 50% marks in English at either 10th or 12th standard. Strict DG Shipping medical and eyesight guidelines (including 6/6 vision without color blindness) apply.]",
  },
  {
    id: "faq-pathways",
    topic: "DNS vs B.Sc. Nautical Science vs B.Tech Marine Engineering",
    question: "How do DNS, B.Sc. Nautical Science, and B.Tech Marine Engineering compare?",
    answer:
      "[PLACEHOLDER: verified answer needed - DNS is a 1-year diploma followed by 18 months sea cadetship leading to a navigation license. B.Sc. Nautical Science is a 3-year residential university degree with 12 months sea cadetship. B.Tech Marine Engineering is a 4-year engineering degree preparing candidates to manage and maintain ship propulsion systems and machinery.]",
  },
  {
    id: "faq-sponsorship",
    topic: "Sponsorship Basics",
    question: "What is a shipping company sponsorship, and why is it essential?",
    answer:
      "[PLACEHOLDER: verified answer needed - Sponsorship means a DG Shipping-recognized shipping liner guarantees your onboard sea-time cadetship training before you enter maritime college. This ensures that you have a committed training berth immediately after completing your pre-sea training.]",
  },
  {
    id: "faq-admissions",
    topic: "Admissions and Documents",
    question: "What documents and medical certificates are needed during the admission process?",
    answer:
      "[PLACEHOLDER: verified answer needed - Essential documents include Class 10 & 12 mark sheets, birth certificate/proof of age, valid passport, Aadhaar card, IMU-CET rank card, and a medical fitness certificate issued strictly by a DG Shipping-approved medical practitioner.]",
  },
  {
    id: "faq-imucet",
    topic: "IMU-CET",
    question: "What is IMU-CET, and when is it conducted?",
    answer:
      "[PLACEHOLDER: verified answer needed - The Indian Maritime University Common Entrance Test (IMU-CET) is the national computer-based entrance examination required for admission to IMU campuses and affiliated maritime training institutes across India, typically held annually between May and June.]",
  },
  {
    id: "faq-process",
    topic: "How the Enquiry Process Works",
    question: "What happens after I submit the enquiry form on this website?",
    answer:
      "[PLACEHOLDER: verified answer needed - Our guidance desk reviews your academic details and contacts you within 1-2 business days to understand your background, check your initial eligibility, answer your questions, and explain appropriate next steps.]",
  },
];
