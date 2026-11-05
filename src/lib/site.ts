export const COMPANY = {
  name: "Tommy Zai Permit Solutions",
  tagline: "Engineering & Permit Support Across the United States.",
  email: "engineeringtommy71@gmail.com",
  address1: "1640 Texas 121 Business",
  address2: "Lewisville, TX 75067",
  country: "United States",
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  groups: { title: string; items: string[] }[];
  note?: string;
};

export const SERVICES: Service[] = [
  {
    slug: "architectural-engineering",
    title: "Architectural Engineering",
    short: "Plans, elevations, sections and construction drawing coordination.",
    intro:
      "We coordinate architectural documentation for residential and commercial projects — from early layouts and floor plans to complete drawing sets prepared for review.",
    groups: [
      { title: "Planning & Layout", items: ["Architectural planning", "Building layouts", "Floor plans", "Elevations", "Building sections"] },
      { title: "Documentation", items: ["Residential drawings", "Commercial building documentation", "Renovations and additions", "Construction drawing coordination", "Accessibility and building-code coordination where applicable"] },
    ],
  },
  {
    slug: "civil-engineering",
    title: "Civil Engineering",
    short: "Site plans, grading, drainage, utilities and land development.",
    intro:
      "Civil coordination shapes how a project meets the ground. We help organize site development documentation so your project fits its property, utilities and local requirements.",
    groups: [
      { title: "Site Development", items: ["Site development", "Site plans", "Grading plans", "Paving plans", "Land development coordination"] },
      { title: "Water & Infrastructure", items: ["Drainage plans", "Stormwater coordination", "Utility layouts", "Infrastructure documentation"] },
    ],
  },
  {
    slug: "structural-engineering",
    title: "Structural Engineering",
    short: "Foundations, framing, steel, concrete and wood structures.",
    intro:
      "We coordinate structural documentation for new construction and renovations — foundations, framing systems and the calculations that support them.",
    groups: [
      { title: "Systems", items: ["Foundation plans", "Structural framing", "Steel structures", "Concrete structures", "Wood framing"] },
      { title: "Design Support", items: ["Structural design coordination", "Structural calculations", "Structural drawings", "Building renovations", "New construction support"] },
    ],
  },
  {
    slug: "mep-engineering",
    title: "MEP Engineering",
    short: "Mechanical, electrical and plumbing system documentation.",
    intro:
      "Mechanical, electrical and plumbing systems keep a building working. We coordinate MEP documentation so each system is clearly shown and fits with the architecture and structure.",
    groups: [
      { title: "Mechanical", items: ["HVAC systems", "Ventilation", "Mechanical layouts", "Equipment coordination"] },
      { title: "Electrical", items: ["Electrical plans", "Lighting layouts", "Power distribution", "Electrical documentation"] },
      { title: "Plumbing", items: ["Water supply", "Drainage systems", "Plumbing layouts", "Plumbing documentation"] },
    ],
  },
  {
    slug: "building-permit-consulting",
    title: "Building Permit Consulting",
    short: "Permit research, documentation and city coordination.",
    intro:
      "Permitting can be the slowest part of a project. We research local requirements, prepare organized documentation and coordinate with building departments on your behalf when authorized.",
    groups: [
      { title: "Research & Preparation", items: ["Building permit application assistance", "Permit documentation preparation", "Municipal permit research", "Document organization"] },
      { title: "Coordination", items: ["City building department coordination", "Plan review coordination", "Reviewer comments coordination", "Permit status tracking"] },
    ],
    note: "Final permit decisions are made by the applicable government authorities. We do not guarantee permit approval.",
  },
  {
    slug: "permit-application-plan-submittal",
    title: "Permit Application & Plan Submittal",
    short: "Online portal submissions, corrections and resubmittals.",
    intro:
      "We assist with assembling and submitting drawing sets through city and county portals, then track correction notices and support resubmissions until review is complete.",
    groups: [
      { title: "Submittal", items: ["Construction drawing submission", "Online permit portal assistance", "Permit application checklists", "Document organization"] },
      { title: "Follow-Through", items: ["Correction notice tracking", "Reviewer comments coordination", "Permit resubmission assistance", "Permit status tracking"] },
    ],
    note: "Submissions are made only when authorized by the client. Final permit decisions are made by the applicable government authorities.",
  },
  {
    slug: "project-management",
    title: "Project Management",
    short: "Schedules, milestones and team coordination.",
    intro:
      "A single point of coordination keeps every discipline moving together. We manage schedules, track milestones and keep clients, designers and contractors aligned.",
    groups: [
      { title: "Planning", items: ["Project schedules", "Deadlines and milestones", "Scope and document tracking"] },
      { title: "Coordination", items: ["Engineering department coordination", "Client and contractor communication", "Progress monitoring and reporting"] },
    ],
  },
  {
    slug: "construction-coordination",
    title: "Construction Coordination",
    short: "Connecting drawings, trades and the job site.",
    intro:
      "Once documents are approved, we help coordinate the transition to construction — keeping drawings, trade contractors and site activities connected.",
    groups: [
      { title: "Pre-Construction", items: ["Construction planning support", "Drawing set distribution", "Subcontractor coordination"] },
      { title: "During Construction", items: ["Construction progress tracking", "Field questions and drawing clarifications", "Inspection scheduling coordination"] },
    ],
  },
];

export const ROLES = [
  { title: "Project Manager", items: ["Oversees project coordination", "Manages project schedules", "Tracks deadlines and milestones", "Coordinates engineering departments", "Communicates with clients and contractors", "Monitors project progress"] },
  { title: "Construction Manager", items: ["Coordinates construction activities", "Oversees construction planning", "Coordinates subcontractors", "Tracks construction progress"] },
  { title: "General Contractor", items: ["Manages construction execution", "Coordinates trade contractors", "Oversees site activities"] },
  { title: "Permit Coordinator", items: ["Prepares permit application checklists", "Organizes engineering documents", "Coordinates online permit submissions when authorized", "Tracks permit application status", "Communicates reviewer comments"] },
  { title: "Architect", items: ["Architectural planning and design", "Building layouts", "Construction documentation"] },
  { title: "Civil Engineer", items: ["Site development", "Drainage and grading", "Utility coordination"] },
  { title: "Structural Engineer", items: ["Structural analysis", "Structural calculations", "Foundation and framing design"] },
  { title: "MEP Engineer", items: ["Mechanical systems", "Electrical systems", "Plumbing systems"] },
  { title: "Subcontractors & Specialty Contractors", items: ["Electrical contractors", "Plumbing contractors", "HVAC contractors", "Concrete contractors", "Framing contractors", "Roofing contractors", "Other construction trades"] },
  { title: "Property Owners & Developers", items: ["Project planning", "Property information", "Project approvals", "Development decisions"] },
];

export const PROCESS = [
  { title: "Initial Consultation", text: "We learn about your property, goals, timeline and what the city will require." },
  { title: "Project Information Collection", text: "We gather surveys, existing drawings, photos and property records." },
  { title: "Engineering & Documentation Coordination", text: "Architectural, civil, structural and MEP work is coordinated across disciplines." },
  { title: "Drawing Review & Preparation", text: "Drawing sets are checked for completeness and organized for submittal." },
  { title: "Permit Application & Submission Support", text: "Applications are prepared and submitted through the correct portal when authorized." },
  { title: "Review Comments & Resubmission", text: "We track reviewer comments, coordinate corrections and support resubmission." },
];

export const INDUSTRIES = [
  "Residential construction", "Commercial construction", "Multifamily developments", "Retail buildings",
  "Office buildings", "Industrial facilities", "Property renovations", "Building additions",
  "Tenant improvements", "Real estate development", "Site development",
];

export const TESTIMONIALS = [
  { quote: "They took a messy set of drawings and turned it into a clean, organized permit package. Communication was clear at every step.", name: "Homeowner", place: "Residential addition, Texas" },
  { quote: "Tracking reviewer comments used to eat up our week. Having one team coordinate corrections and resubmittals kept our schedule on track.", name: "General Contractor", place: "Commercial build-out" },
  { quote: "Responsive, detail-oriented and easy to work with. They understood exactly what the city needed from our site plan.", name: "Property Developer", place: "Site development" },
  { quote: "Great coordination between the structural and MEP sides. Fewer surprises, fewer revisions.", name: "Project Manager", place: "Tenant improvement" },
  { quote: "Professional from first call to final submittal. I always knew where my application stood.", name: "Property Owner", place: "Detached garage" },
];

export const FAQS = [
  { q: "Do you guarantee permit approval?", a: "No. Final permit decisions are made by the applicable government authorities. We help prepare complete, organized submittals and coordinate review comments to give your application the best chance of a smooth review." },
  { q: "Are you a licensed engineering or architecture firm?", a: "Where professional design, signatures or seals are legally required, that work is performed by appropriately licensed professionals in the applicable jurisdiction. Our permit coordination and consulting services are distinct from regulated professional engineering and architectural services." },
  { q: "Which areas do you serve?", a: "We are based in Lewisville, Texas and support projects across the United States. Requirements vary by city and county, and we research each jurisdiction individually." },
  { q: "What do I need to get started?", a: "Any information you have helps: property address, existing drawings or surveys, photos and a description of what you want to build. We'll tell you what else is needed." },
  { q: "Can you submit through my city's online portal?", a: "Yes, when you authorize us to do so. We can also prepare everything so you or your contractor can submit directly." },
  { q: "How long does the permit process take?", a: "It depends on the jurisdiction, project type and review workload. We'll share what we know about your local timeline during consultation." },
  { q: "Do you work with contractors and developers?", a: "Yes. We work with homeowners, general contractors, subcontractors, architects, engineers, property managers and real estate developers." },
];

export const PROFESSIONAL_ROLES = [
  "Homeowner", "Property Owner", "General Contractor", "Subcontractor", "Architect", "Civil Engineer",
  "Structural Engineer", "MEP Engineer", "Project Manager", "Construction Manager", "Property Manager",
  "Real Estate Developer", "Other",
];
