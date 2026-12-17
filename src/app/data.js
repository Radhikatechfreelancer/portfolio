export const EMAIL = "radha94646@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/radhaguptatechfreelancer";
export const RESUME = "/Radha_Gupta_Resume.pdf";
export const CREDLY = "https://www.credly.com/users/radha-gupta.91088043/badges";
export const PMP_BADGE = "https://www.credly.com/badges/5bd8c918-9315-41ac-bc26-f68cf4a36167";
export const AGENTIC_LAB_BADGE = "https://www.credly.com/badges/07f897c4-c9cb-4cf9-bfd5-f405edd13848";

export const NAV = [
  ["Work", "#work"],
  ["AI", "#ai"],
  ["AWS", "#aws"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export const STATS = [
  ["12 years", "in software engineering"],
  ["20 min to 30 sec", "to repost a listing, after automation"],
  ["40% faster", "page loads at Groupe Voyages Québec"],
  ["PMP certified", "Above Target in all 3 domains", PMP_BADGE],
];

export const CAPABILITIES = [
  ["AI agents", "Multi-step workflows with tool calling, hand-offs and escalation, such as answering a lead, qualifying it and booking an appointment."],
  ["LLM integration", "Claude through the Anthropic API and AWS Bedrock, with prompt design and model fallback."],
  ["Human in the loop", "Draft-and-approve modes, pause and take-over controls, so people decide how much the AI does on its own."],
  ["Process automation", "Webhooks, APIs and Chrome extensions that replace repetitive manual work across existing business tools."],
  ["Search and AI visibility", "SEO and Generative Engine Optimization (GEO), so sites can be found in Google and cited by AI assistants."],
  ["AI adoption in teams", "Led the adoption of AI-assisted, spec-driven development at Newfold Digital, with clear review standards."],
];

export const FEATURED = [
  {
    title: "ListToLead",
    kind: "AI lead assistant for real estate",
    image: "/images/projects/13.png",
    url: "https://listtolead.ca/",
    stack: ["Next.js", "Prisma", "AWS Bedrock", "Stripe", "Chrome extension"],
    text: "Enquiries from Meta lead ads, Facebook Marketplace and agents' websites reach one AI assistant that replies, asks qualifying questions and helps book showings. Agents can pause the AI or take over a conversation.",
    result: "Reposting a listing to Marketplace went from about 20 minutes to under 30 seconds.",
  },
  {
    title: "GrabOpportunity",
    kind: "AI job search platform",
    image: "/images/projects/12.png",
    url: "https://grabopportunity.com/",
    stack: ["Next.js", "Prisma", "Claude", "AWS", "Stripe", "Chrome extension"],
    text: "Reads openings from employers' own hiring systems, scores each one against a CV, and writes a tailored résumé and cover letter. A Chrome extension fills in application forms on Greenhouse, Lever and Ashby.",
    result: "Auto-apply is opt-in and limited to matches above the user's own threshold.",
  },
  {
    title: "realtordineshjindal.com",
    kind: "Real estate platform with SEO and GEO",
    image: "/images/projects/3.png",
    url: "https://realtordineshjindal.com/",
    stack: ["Next.js", "Prisma", "AWS"],
    text: "A pre-construction platform with 570+ projects across 101 cities, rebuilt from Laravel, with a social media and Reels studio in the admin.",
    result: "From paying $25 per lead on Meta and Google ads to organic leads with no ad cost, through SEO and GEO.",
    points: [
      ["Speed", "Server-rendered pages with cached, regularly refreshed content."],
      ["Structure", "City, builder, project and guide pages with structured data, FAQs and redirects from old URLs."],
      ["Page loading", "WebP images, long image caching and deferred scripts."],
      ["Tracking", "GA4 lead events, with leads labelled by source, including AI search."],
    ],
  },
];

export const PROJECTS = [
  { title: "SitePlus Web Builder", org: "Newfold Digital", tag: "SaaS", text: "Drag-and-drop site builder with real-time preview, flexible grid and form builder, plus publishing and template services.", stack: ["React", "Redux", "Node.js", "Laravel"] },
  { title: "Group Reservations", org: "Groupe Voyages Québec", tag: "Travel", image: "/images/projects/1.png", url: "https://reservations.gvq.ca/?product_id=P241419-GVA240620066&occupancy_type=Occ.%20Simple", text: "Group booking platform with CRM, Airtable integration, automated invoices and encryption for sensitive data.", stack: ["Next.js", "Laravel", "Airtable", "Zoho CRM"] },
  { title: "NextEngine", org: "Groupe Voyages Québec", tag: "Travel", image: "/images/projects/2.png", text: "Rule engine over Airtable that lets teams query and change data across bases and publish APIs from a code box.", stack: ["Next.js", "Node.js", "Express", "Airtable"] },
  { title: "Direct Travel and Vision Links", org: "Navixel Solutions", tag: "Travel", image: "/images/projects/8.png", url: "https://intel.dt.ca/", text: "Travel agent tools for retrieving and checking PNRs through GDS systems, moved from XML to REST APIs.", stack: ["PHP (Zend)", "Travelport", "Sabre", "REST APIs"] },
  { title: "Vision Events", org: "Navixel Solutions", tag: "Travel", image: "/images/projects/9.png", url: "https://visionevents.visiontravel.ca/admin/signin", text: "Builder for event registration sites with themes, dynamic forms, email and CRM integration.", stack: ["PHP (Zend)", "Laravel", "MySQL"] },
  { title: "Evolution Learning", org: "Client project", tag: "Business", image: "/images/projects/4.png", url: "https://devb2b.openavetmiss.com.au/", text: "File matching and validation for Australian government submissions, with Excel and text export.", stack: ["Laravel", "JavaScript", "MySQL"] },
  { title: "Hanbay Electric Actuators", org: "Client project", tag: "Business", image: "/images/projects/6.png", text: "Content and product management that replaced direct database edits, with per-category scripting.", stack: ["Laravel", "jQuery", "MySQL"] },
  { title: "Eviva", org: "Client project", tag: "Business", image: "/images/projects/7.png", url: "https://evivaservices.com/users/login", text: "Contract and job management with roles, time logging, expense reports and profit calculation.", stack: ["CakePHP", "JavaScript", "MySQL"] },
  { title: "BeIntent", org: "Client project", tag: "Mobile", image: "/images/projects/5.png", text: "Architecture, database design and encryption for a mobile app.", stack: ["Laravel", "MySQL"] },
  { title: "Weather App", org: "Personal project", tag: "Personal", image: "/images/projects/11.png", url: "https://weather-app-pi-three-80.vercel.app/", text: "Current temperature for any city.", stack: ["React", "Tailwind CSS"] },
];

export const AWS = [
  ["Bedrock", "LLM calls for AI features"],
  ["EC2", "Application servers"],
  ["S3", "Storage and bucket policies"],
  ["IAM", "Roles and instance profiles"],
  ["Route 53", "Domains and DNS"],
  ["CloudFormation", "Infrastructure as code"],
];
export const AWS_ALSO = "RDS, Lambda, ECS and Systems Manager";

export const EXPERIENCE = [
  ["Lead Full-Stack & AI Engineer", "TechPile Solutions (ListToLead)", "May 2026 – Present", ["Built ListToLead from requirements through launch, on Next.js and Prisma, deployed on AWS.", "Designed AI workflows that run from first enquiry to booked appointment."]],
  ["Software Engineering, Associate Manager", "Newfold Digital", "Oct 2024 – May 2026", ["Technical lead for web-builder products: web.com, SitePlus and NetworkSolutions.com.", "Led adoption of AI-assisted, spec-driven work with Claude, Cursor and ChatGPT."]],
  ["Full Stack Developer & Technical Lead", "Groupe Voyages Québec", "Jun 2021 – May 2024", ["Delivered booking platforms that handle availability, itineraries and payments.", "Cut page load times by 40% and set up CI/CD with Jest and Cypress."]],
  ["Technical Lead", "Navixel Solutions", "Mar 2016 – May 2021", ["Led travel platforms integrating Travelport and Apollo, taking processing from 2–3 days to minutes."]],
  ["Senior Software Engineer", "Dikonia", "Jul 2015 – Mar 2016", ["Web and mobile applications, code reviews and database design."]],
  ["Software Engineer", "Webner Solutions", "May 2014 – Jul 2015", ["REST API integrations and databases."]],
];

export const SKILLS = [
  ["AI and automation", "AI agents, agent orchestration, tool calling, LLM integration, prompt design, human-in-the-loop review, Claude, ChatGPT, Cursor"],
  ["Development", "Next.js, React, TypeScript, JavaScript, Node.js, PHP (Laravel), Vue.js, Tailwind CSS"],
  ["Browser extensions", "Chrome Manifest V3, form autofill, Chrome Web Store publishing"],
  ["Data", "Prisma, PostgreSQL, MySQL, MongoDB, GraphQL, data modelling"],
  ["Cloud and DevOps", "AWS, Docker, Azure DevOps, CI/CD, GitHub, GitLab"],
  ["Integrations", "Stripe, Twilio, Facebook Lead Ads, Zoho CRM, Airtable, Sabre, Travelport, Amadeus"],
  ["Quality and privacy", "Jest, Cypress, code reviews, NextAuth, privacy-aware design"],
  ["Delivery", "PMP, Agile and Scrum, requirements to backlog, mentoring"],
];

export const CERTS = [["Project Management Professional (PMP), PMI, 2026", PMP_BADGE], ["PMI Essentials: Agentic AI Build Lab for Project Managers, PMI, 2026", AGENTIC_LAB_BADGE], ["PMI Foundations: Agentic AI for Project Managers, PMI, 2026", "https://www.credly.com/badges/34e03888-8b9f-4612-9b22-f54804d17967"], ["Practical Application of Gen AI for Project Managers, PMI, 2026", "https://www.credly.com/badges/98529488-f6cb-4094-9457-4bb570e47cba"], ["Talking to AI: Prompt Engineering for Project Managers, PMI, 2026", "https://www.credly.com/badges/d205e9b8-87ad-485c-b0c0-242c3c2df460"], ["Generative AI Overview for Project Managers, PMI, 2026", "https://www.credly.com/badges/a32612ef-46c3-443c-bbc4-f156cdb14a0f"], ["PMI Essentials M.O.R.E. Maximizing Project Success, PMI, 2026", "https://www.credly.com/badges/7abeba5f-a894-4fd5-a9e1-7d384faa4ea4"], "AWS Essential Certification", "Docker for Developers", "Integrating Azure DevOps with GitHub", "React.js Essential Certification", "The Ultimate Redux Certification", "Project Management Foundation", "Building RESTful APIs with Node.js and Express"];
export const EDUCATION = ["Master of Computer Applications, Punjab Agriculture University (Merit Certificate)", "Bachelor of Computer Applications, Punjab Technical University"];
export const AWARDS = ["Circle of Excellence, Navixel Solutions, 2017–2018", "Award of Excellence, Navixel Solutions, 2016–2017", "Solving Complex Software Problems, Webner Solutions, 2014–2015"];
