// Public editorial content; keep employer implementation details out of this file.
export const profile = {
  name: 'Hashir Nihal',
  fullName: 'Muhammed Hashir Nihal',
  role: 'Software Engineer',
  organization: 'ABB',
  headline: 'I build design-system tools that help developers ship consistent UI.',
  summary: 'Frontend engineer working with Angular, React, and AI-assisted developer tools at ABB.',
  bio: 'Muhammed Hashir Nihal is a Software Engineer at ABB in Bengaluru, working on Angular, React, design systems, and AI-assisted developer tools.',
  about: [
    'I build enterprise interfaces and the shared tools behind them. My work connects frontend engineering, reusable components, and AI-assisted development.',
    'At ABB, I work with Arcadia, our shared design system, and Model Context Protocol (MCP), a way to give AI assistants access to useful tools and context.'
  ],
  location: 'Bengaluru, India',
  hometown: 'Kozhikode, Kerala',
  availability: 'Open to conversations about frontend engineering, design systems, and AI developer tools.',
  email: 'muhammedhashirnihal@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammed-hashir-nihal/',
  github: 'https://github.com/Hashirnihal',
  url: 'https://muhammed-hashir-nihal-portfolio.netlify.app',
  resume: '/assets/Hashir-Nihal-Resume.pdf',
  disclaimer: 'Personal portfolio, not an official ABB website. Enterprise work is summarized without confidential code, interfaces, configuration, or customer information.'
};

export const categories = [
  { id: 'all', label: 'All work' },
  { id: 'enterprise', label: 'Enterprise interfaces' },
  { id: 'innovation', label: 'AI developer tools' },
  { id: 'systems', label: 'Design systems' },
  { id: 'ux', label: 'UX engineering' },
  { id: 'quality', label: 'Engineering quality' },
  { id: 'research', label: 'Research' }
];

const sources = {
  pinnacle: 'https://www.linkedin.com/posts/muhammed-hashir-nihal_abb-pinnacleinnovationaward-innovation-share-7515407165872979968-OLKa/',
  risingStar: 'https://www.linkedin.com/posts/muhammed-hashir-nihal_abb-risingstar-recognition-ugcPost-7384934979635462146-esJJ/',
  accelerator: 'https://www.linkedin.com/posts/muhammed-hashir-nihal_certificate-ugcPost-7481216199004004352-5yya/',
  appreciation: 'https://www.linkedin.com/posts/muhammed-hashir-nihal_workappreciation-professionalgrowth-genix-share-7460681575706316800-tkZW/',
  research: 'https://www.linkedin.com/posts/muhammed-hashir-nihal_ieee-research-yolo-share-7374630074454765568-2Qcq/',
  paper: 'https://doi.org/10.1109/ASSIC64892.2025.11158650'
};

export const selectedProjects = [
  {
    id: 'arcadia-mcp', title: 'Arcadia MCP Server', category: 'innovation', label: 'AI developer tools', period: '',
    featured: true, icon: 'spark', tone: 'violet',
    summary: 'Design-system knowledge inside the coding workflow: component APIs, design tokens, and implementation guidance for AI assistants.',
    role: 'MCP development and developer enablement', tags: ['MCP', 'Angular + React', 'GitHub Copilot'],
    challenge: 'An AI assistant can generate plausible UI without knowing which components, APIs, or design rules a team actually uses.',
    contributions: ['Built MCP-based access to component discovery, documentation, and implementation guidance.', 'Created developer documentation and Angular and React adoption material.', 'Ran workshops, demonstrations, and individual developer sessions.'],
    approach: [
      { title: 'Structured context over guesswork', text: 'Expose component contracts and design-system guidance through MCP tools and prompts, so the assistant can consult relevant information in the development workflow.' },
      { title: 'Keep developers in control', text: 'Pair generated implementation with developer review and reusable standards. Documentation and demonstrations are part of adoption, not a separate afterthought.' }
    ],
    outcome: 'Delivered tooling, documentation, and enablement sessions. A team appreciation for my Arcadia MCP presentation specifically recognized the clarity of the walkthrough and explanation.',
    diagram: ['Component knowledge', 'MCP tools', 'Coding assistant', 'Developer review'],
    discussion: 'How much context does an assistant need to choose the right component without overwhelming the developer?',
    evidence: 'Public team appreciation and presentation background.',
    links: [{ label: 'Read the team appreciation', url: sources.appreciation }]
  },
  {
    id: 'design2code', title: 'Design2Code MCP', category: 'innovation', label: 'ABB Accelerator', period: 'June 2026',
    featured: true, icon: 'layers', tone: 'mint',
    summary: 'Connecting design intent to reusable frontend implementation through Figma inputs, design-system context, and AI-assisted workflows.',
    role: 'Development, maintenance, and team presentation', tags: ['Design-to-code', 'MCP', 'Figma'],
    challenge: 'A design handoff requires more than a visual match: the implementation also needs the right components and engineering standards.',
    contributions: ['Developed and maintained MCP tooling for design-to-development workflows.', 'Presented the Arcadia Design2Code MCP use case with my team at ABB Accelerator, AIC Bangalore, 22-26 June 2026.', 'Combined design inputs, component knowledge, and implementation guidance in an AI-assisted workflow.'],
    approach: [
      { title: 'Reuse the system, not just the pixels', text: 'Use Figma designs or screenshots alongside component libraries and Storybook guidance to connect visual intent with the design system.' },
      { title: 'Review the translation', text: 'Treat AI-assisted implementation as part of the engineering workflow, with developers reviewing the generated result.' }
    ],
    outcome: 'Selected among the first 15 Accelerator initiatives and presented during the June programme. The participation certificate and original announcement are available below.',
    diagram: ['Design input', 'Component context', 'AI-assisted code', 'Engineering review'],
    discussion: 'Which parts of a design handoff should be automated, and which require a designer or developer to make the final call?',
    evidence: 'ABB Accelerator participation certificate and original announcement.',
    links: [{ label: 'View the Accelerator announcement', url: sources.accelerator }]
  },
  {
    id: 'arcadia-design-system', title: 'Shared design-system engineering', category: 'systems', label: 'Reusable UI', period: '',
    featured: true, icon: 'layers', tone: 'violet',
    summary: 'Reusable components, Storybook documentation, and Figma Code Connect work for a shared design-system foundation.',
    role: 'Component development and design-engineering collaboration', tags: ['Storybook', 'Web Components', 'Design tokens'],
    challenge: 'A component library needs usable APIs, examples, and design guidance if teams are to implement consistent interfaces.',
    contributions: ['Developed reusable UI components and worked with Web Components.', 'Improved Storybook and component documentation.', 'Worked on Figma Code Connect, theme support, and designer-reviewed interface implementation.'],
    approach: [
      { title: 'Reusable contracts, flexible composition', text: 'Connect components to design references and examples while keeping product-specific composition outside the shared foundation.' },
      { title: 'Review the actual interface', text: 'Review implemented screens with designers, incorporate their feedback, and demonstrate the work in UX sprint reviews.' }
    ],
    outcome: 'Improved shared components, documentation, and design-to-code alignment. The separate public pattern lab below demonstrates my approach to responsive states and accessible interaction.',
    diagram: ['Design reference', 'Component API', 'Storybook example', 'Product composition'],
    discussion: 'What should belong in a reusable component API, and what should remain a product-level decision?',
    evidence: 'The pattern lab is an original public demonstration using fictional data, separate from ABB products.',
    links: [{ label: 'Try the public UI pattern lab', url: `${profile.url}/demo/` }]
  },
  {
    id: 'gcp100', title: 'Enterprise dashboard engineering', category: 'enterprise', label: 'Application delivery', period: '',
    featured: true, icon: 'grid', tone: 'blue',
    summary: 'Dashboard development, micro frontend integration, API-connected screens, and dark-theme support.',
    role: 'Frontend implementation and testing', tags: ['Micro frontends', 'API integration', 'Dark theme'],
    challenge: 'Add interface capabilities to an established application while keeping behavior and visual patterns consistent.',
    contributions: ['Built a dashboard and worked on micro frontend integration.', 'Implemented two API integrations for an activity-log screen.', 'Implemented dark-theme support, wrote tests, fixed defects, and incorporated review feedback.'],
    approach: [
      { title: 'Consistent UI across boundaries', text: 'Combine shared interface patterns with the application boundaries introduced by micro frontends and API integration.' },
      { title: 'Test states, not just screens', text: 'Include theme behavior, integration work, defect fixes, and maintainability checks in the implementation cycle.' }
    ],
    outcome: 'Implemented dashboard and activity-log capabilities alongside theme support and test coverage.',
    diagram: ['Shared UI', 'Frontend modules', 'API integration', 'Tested screen states'],
    discussion: 'How do micro frontend boundaries affect shared components and integration testing?',
    evidence: '', links: []
  },
  {
    id: 'glo', title: 'Angular application modernization', category: 'quality', label: 'Maintainable frontend', period: '',
    featured: true, icon: 'code', tone: 'blue',
    summary: 'Staged framework upgrades, dependency compatibility, license review, and charting-library evaluation.',
    role: 'Frontend modernization and dependency review', tags: ['Angular', 'Compatibility', 'Library evaluation'],
    challenge: 'Modernize an established application without losing sight of compatibility, maintenance, and dependency obligations.',
    contributions: ['Worked on a major Angular migration and a subsequent upgrade stage.', 'Updated dependencies and addressed compatibility issues.', 'Reviewed dependency licensing and documented a comparison of charting-library alternatives.'],
    approach: [
      { title: 'Separate upgrade stages', text: 'Treat the major migration and the later upgrade as distinct stages, with compatibility work associated with each.' },
      { title: 'Evaluate beyond features', text: 'Consider licensing and ongoing maintenance alongside charting functionality when comparing libraries.' }
    ],
    outcome: 'Modernization work paired with dependency review and documented charting-library alternatives.',
    diagram: ['Existing application', 'Upgrade stage', 'Compatibility checks', 'Dependency review'],
    discussion: 'How would you weigh migration risk, maintenance cost, and charting-library capabilities?',
    evidence: '', links: []
  },
  {
    id: 'tree-cutting-detection', title: 'Real-time tree-cutting detection', category: 'research', label: 'Published research', period: 'ASSIC 2025',
    featured: true, icon: 'activity', tone: 'mint',
    summary: 'First-author research on YOLO-based detection of tree-cutting activity for surveillance and environmental protection.',
    role: 'Research and paper co-authorship', tags: ['YOLO', 'Computer vision', 'IEEE Xplore'],
    challenge: 'Explore computer vision for identifying tree-cutting activity in a surveillance setting.',
    contributions: ['Researched YOLO-based detection of tree-cutting activity.', 'Co-authored the paper with Sanjay S. Bankapur at NIT Puducherry.', 'Published in the 2025 International Conference on Advancements in Smart, Secure and Intelligent Computing (ASSIC).'],
    approach: [
      { title: 'Detection for a specific activity', text: 'Apply YOLO-based deep learning to a focused surveillance problem: recognizing tree-cutting activity rather than only general objects.' },
      { title: 'Make the research inspectable', text: 'The publication provides the source for the research methodology and findings; the DOI below resolves to the paper.' }
    ],
    outcome: 'Published in ASSIC 2025 and available through IEEE Xplore. Publication metadata lists Muhammed Hashir Nihal as first author and Sanjay S. Bankapur as co-author.',
    diagram: ['Surveillance imagery', 'YOLO-based detection', 'Activity identification', 'Research evaluation'],
    discussion: 'How should a surveillance system balance missed activity, false alarms, and processing speed?',
    evidence: 'Publication title, authors, and DOI verified against Crossref metadata.',
    links: [{ label: 'Read the published paper', url: sources.paper }, { label: 'Read the research announcement', url: sources.research }]
  }
];

const additionalProjects = [
  ['aad', 'Event timeline and empty states', 'Compared table-presentation approaches and refined timeline, navigation, and empty-state experiences.', 'ux'],
  ['datalyzer', 'Industrial analytics interfaces', 'Developed application screens, dashboard features, tests, and maintainability improvements.', 'enterprise'],
  ['model-fabric', 'Design-system screen migration', 'Migrated three screens to an updated shared component foundation.', 'systems'],
  ['mma-copilot', 'Assistant-facing frontend', 'Implemented frontend enhancements, interface improvements, and defect fixes.', 'enterprise'],
  ['emission-vision', 'Environmental monitoring UI', 'Worked on frontend development and interface improvements.', 'enterprise'],
  ['checklist-manager', 'Operational checklist workflows', 'Developed features and UI refinements alongside parallel delivery work.', 'enterprise'],
  ['resource-hub', 'Resource management interfaces', 'Worked on frontend development and UI enhancements.', 'enterprise'],
  ['gld', 'Additional application delivery', 'Implemented UI changes with an enterprise product team.', 'enterprise'],
  ['certificate-management', 'Dynamic administration forms', 'Built typed interface handling for dynamic fields and administration workflows.', 'enterprise'],
  ['additional-contributions', 'Cross-team engineering', 'Worked across parallel product initiatives and learned new application contexts.', 'enterprise'],
  ['ux-collaboration', 'Design-engineering collaboration', 'Reviewed implementations with designers and incorporated feedback through sprint demonstrations.', 'ux'],
  ['engineering-excellence', 'Engineering quality', 'Wrote tests, resolved maintainability findings, and reviewed dependencies and code changes.', 'quality'],
  ['cctv-anomaly-detection', 'CCTV anomaly detection', 'Explored YOLOv8 object detection for CCTV imagery and real-time video during academic research.', 'research'],
  ['m3fend', 'Multi-domain fake-news detection', 'Explored memory-guided detection and robustness across topic domains in an M.Tech project.', 'research'],
  ['job-fraud-detection', 'Fraudulent job-post detection', 'Compared eight classifiers and built a Python and Streamlit application for job-ad analysis.', 'research'],
  ['stego-medic', 'Stego Medic', 'Built an academic web application combining encryption and image steganography.', 'research']
].map(([id, title, summary, category]) => ({
  id, title, summary, category, label: category === 'research' ? 'Academic project' : 'Additional experience',
  period: '', role: category === 'research' ? 'Academic project contributor' : 'Frontend engineer',
  featured: false, highlighted: ['aad', 'datalyzer', 'model-fabric', 'certificate-management', 'job-fraud-detection'].includes(id),
  icon: 'grid', tone: 'blue', tags: [], links: []
}));

export const projects = [...selectedProjects, ...additionalProjects];

export const timeline = [
  { id: '2026', title: '2026', subtitle: 'Tooling & leadership', role: 'Software Engineer, ABB', period: '2026', body: 'Frontend delivery, shared design systems, AI developer tooling, and knowledge sharing.', bullets: ['Presented at ABB Accelerator in June.', 'Received the Pinnacle Innovation Award in October.', 'Took on Scrum Master responsibilities from 7 September to 17 November.'], link: 'arcadia-mcp' },
  { id: '2025', title: '2025', subtitle: 'Industry & publication', role: 'Software Engineer, ABB', period: 'July 2025 - present', body: 'Moved from an internship into a full-time engineering role.', bullets: ['Received the Rising Star award in October 2025.', 'Published computer-vision research in ASSIC 2025.'], link: 'tree-cutting-detection' },
  { id: '2024', title: '2024', subtitle: 'Engineering internship', role: 'Software Developer Intern, ABB', period: 'July 2024 - June 2025', body: 'Hands-on frontend development alongside postgraduate study.', bullets: ['Built interfaces using Angular and Angular Material.', 'Developed a foundation in enterprise engineering and collaborative delivery.'] },
  { id: 'foundations', title: 'Earlier', subtitle: 'Learning & community', role: 'Education and early experience', period: '2019 - 2025', body: 'Computer science, research, and community involvement.', bullets: ['M.Tech at NIT Puducherry and B.Tech at MEA Engineering College.', 'Earlier experience at Mark4Bi and Steyp; community involvement in IEEE, MEAFOSS, and NSS.'] }
];

export const skills = [
  { id: 'frontend', title: 'Frontend', icon: 'code', heading: 'Interfaces that hold together.', description: 'Component-based implementation and responsive enterprise interfaces.', items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Angular Material'], project: 'gcp100' },
  { id: 'architecture', title: 'Architecture', icon: 'grid', heading: 'Clear application boundaries.', description: 'Reusable UI, frontend modules, and connected application areas.', items: ['Micro frontends', 'Component APIs', 'API integrations'], project: 'gcp100' },
  { id: 'design', title: 'Design systems', icon: 'layers', heading: 'A shared language for design and code.', description: 'Components, examples, and implementation guidance.', items: ['Storybook', 'Web Components', 'Figma Code Connect', 'Design tokens'], project: 'arcadia-design-system' },
  { id: 'ai', title: 'AI tooling', icon: 'spark', heading: 'Useful context for coding assistants.', description: 'Connecting design knowledge to developer workflows.', items: ['Model Context Protocol', 'GitHub Copilot', 'Design-to-code'], project: 'arcadia-mcp' },
  { id: 'quality', title: 'Quality', icon: 'shield', heading: 'Quality alongside delivery.', description: 'Testing, review, accessibility considerations, and maintenance.', items: ['Testing', 'Code reviews', 'SonarQube', 'Dependency review', 'Keyboard interaction'], project: 'glo' },
  { id: 'tools', title: 'Tools', icon: 'terminal', heading: 'A practical engineering toolkit.', description: 'Development, version control, and work planning.', items: ['VS Code', 'Git', 'GitHub', 'npm', 'Azure Boards'], project: 'glo' }
];

export const awards = [
  { id: 'pinnacle', title: 'Pinnacle Innovation Award', category: 'professional', label: 'October 2026', icon: 'trophy', tone: 'amber', description: 'Recognized for innovative competencies and driving innovation at ABB Automation Digital.', detail: 'Individual award dated 12 October 2026. The certificate recognizes remarkable innovative competencies and being a pioneer in driving innovation.', photo: '/assets/pinnacle-recognition.webp', photoAlt: 'Pinnacle Innovation Award certificate presented to Muhammed Hashir Nihal, dated 12 October 2026.', caption: 'Original certificate shared in my LinkedIn announcement.', source: sources.pinnacle, resumeLabel: 'Pinnacle Innovation Award, ABB Automation Digital - October 2026.' },
  { id: 'rising-star', title: 'Rising Star', category: 'professional', label: 'October 2025', icon: 'spark', tone: 'mint', description: 'Recognized for excellence in performance within a short span of time.', detail: 'Individual Rising Star award from ABB Process Automation Digital, October 2025.', photo: '/assets/rising-star-recognition.webp', photoAlt: 'ABB Rising Star certificate awarded to Muhammed Hashir Nihal in October 2025.', caption: 'Original Rising Star certificate shared on LinkedIn.', source: sources.risingStar, resumeLabel: 'Rising Star, ABB Process Automation Digital - October 2025.' },
  { id: 'accelerator', title: 'ABB Accelerator 2026', category: 'professional', label: 'June 2026', icon: 'layers', tone: 'violet', description: 'Presented the Design2Code MCP use case with my team at AIC Bangalore.', detail: 'Participated in the Accelerator programme from 22 to 26 June 2026. The certificate recognizes participation in the Use Case Competition and contributions to modernization.', photo: '/assets/accelerator-recognition.webp', photoAlt: 'ABB Accelerator Use Case Competition certificate of participation presented to Muhammed Hashir Nihal, Bangalore, June 2026.', caption: 'Certificate of participation, June 2026.', source: sources.accelerator, resumeLabel: 'ABB Accelerator 2026 - Design2Code MCP team presentation, June 2026.' },
  { id: 'team-appreciation', title: 'Team appreciation', category: 'professional', label: 'Knowledge sharing', icon: 'people', tone: 'blue', description: 'Recognition for a clear, practical Arcadia MCP presentation and walkthrough.', detail: 'Team appreciation for the effort and clarity of my presentation in an Arcadia MCP knowledge-sharing session.', photo: '/assets/buzz-recognition.webp', photoAlt: 'Team praise addressed to Muhammed Hashir Nihal for a clear Arcadia MCP presentation and walkthrough.', caption: 'Team appreciation shared in my LinkedIn post.', source: sources.appreciation, resumeLabel: 'Team appreciation for an Arcadia MCP knowledge-sharing presentation.' },
  { id: 'volleyball', title: 'ABB Volleyball Championship', category: 'community', label: 'Teamwork & sport', icon: 'trophy', tone: 'mint', description: 'Winner, team captain, and Player of the Series.', detail: 'Team success alongside personal recognition as Player of the Series and leadership as team captain.', photo: null, resumeLabel: 'ABB Volleyball Championship: winner, team captain, Player of the Series.' },
  { id: 'advocacy', title: 'Employee Advocacy Ambassador', category: 'community', label: 'September - November 2026', icon: 'people', tone: 'blue', description: 'Ambassador of the Month in three consecutive months.', detail: 'Employee Advocacy Ambassador of the Month in September, October, and November 2026.', photo: null, resumeLabel: 'Employee Advocacy Ambassador of the Month: September to November 2026.' }
];

export const principles = [
  { title: 'Review with the people who use it', text: 'Work with designers, act on feedback, and demonstrate the actual interface.' },
  { title: 'Make good patterns reusable', text: 'Invest in components, documentation, and tools that help the next developer.' },
  { title: 'Share what makes the work easier', text: 'Teach through practical examples, workshops, and constructive code reviews.' }
];

export const foundations = [
  { title: 'M.Tech, Computer Science & Engineering', place: 'NIT Puducherry', date: 'Aug 2023 - Jun 2025' },
  { title: 'B.Tech, Information Technology', place: 'MEA Engineering College', date: '2019 - 2023' }
];

export const resume = {
  summary: 'Software Engineer at ABB working with Angular, React, and TypeScript. Experience in enterprise interfaces, shared design systems, AI-assisted developer tooling, and developer enablement.',
  highlights: [
    'Built MCP-based component and documentation discovery workflows and created developer documentation, demonstrations, and workshops.',
    'Developed and maintained design-to-code MCP tooling; presented with the team at ABB Accelerator in June 2026.',
    'Built dashboard features, micro frontend integrations, API-connected screens, and dark-theme support.',
    'Migrated three screens to an updated shared design system.',
    'Worked on staged Angular modernization, dependency compatibility, and charting-library evaluation.',
    'Developed reusable components, improved Storybook documentation, and collaborated with designers on interface reviews.'
  ],
  leadership: [
    'Ran developer workshops and GitHub Copilot training for UX designers.',
    'Participated in intern code reviews and shared frontend development practices.',
    'Took on Scrum Master responsibilities from 7 September to 17 November 2026.'
  ],
  publication: 'First author: Real-Time Tree Cutting Detection for Surveillance Using YOLO. With Sanjay S. Bankapur, ASSIC 2025. DOI: 10.1109/ASSIC64892.2025.11158650.'
};

export const profileAnswers = [
  {
    id: 'identity', question: 'Who is Muhammed Hashir Nihal?',
    answer: `${profile.bio} He also uses the name Hashir Nihal.`,
    links: [{ label: 'LinkedIn profile', url: profile.linkedin }, { label: 'GitHub profile', url: profile.github }]
  },
  {
    id: 'specialization', question: 'What does he specialize in?',
    answer: 'His work spans frontend development with Angular, React, and TypeScript; reusable design-system components; and Model Context Protocol (MCP) tooling for AI-assisted developer workflows.',
    links: [{ label: 'Selected engineering work', url: `${profile.url}/#work` }]
  },
  {
    id: 'mcp', question: 'What is his work on Arcadia MCP and Design2Code?',
    answer: 'Arcadia is ABB\'s shared design system. His Arcadia MCP work connects component knowledge and implementation guidance to coding assistants. He also developed and maintained design-to-code MCP tooling and presented the team\'s Design2Code use case at ABB Accelerator in June 2026.',
    links: [{ label: 'Arcadia MCP case study', url: `${profile.url}/projects/arcadia-mcp/` }, { label: 'Accelerator announcement and certificate', url: sources.accelerator }]
  },
  {
    id: 'recognition', question: 'Which ABB awards has he received?',
    answer: 'He received the Rising Star award from ABB Process Automation Digital in October 2025 and the Pinnacle Innovation Award from ABB Automation Digital on 12 October 2026.',
    links: [{ label: 'Rising Star announcement', url: sources.risingStar }, { label: 'Pinnacle Innovation announcement', url: sources.pinnacle }, { label: 'Original recognition images', url: `${profile.url}/recognition/` }]
  },
  {
    id: 'research', question: 'Has he published research?',
    answer: resume.publication,
    links: [{ label: 'Published paper and DOI', url: sources.paper }, { label: 'Research announcement', url: sources.research }]
  },
  {
    id: 'education', question: 'What is his educational background?',
    answer: 'He completed an M.Tech in Computer Science and Engineering at NIT Puducherry (2023-2025) and a B.Tech in Information Technology at MEA Engineering College (2019-2023).',
    links: [{ label: 'Education and career summary', url: `${profile.url}/resume/` }]
  },
  {
    id: 'location-contact', question: 'Where is he based, and how can he be contacted?',
    answer: `He is based in Bengaluru, India, and is from Kozhikode, Kerala. Contact him at ${profile.email} or through LinkedIn about frontend engineering, design systems, and AI developer tools.`,
    links: [{ label: 'Contact details', url: `${profile.url}/#contact` }, { label: 'LinkedIn profile', url: profile.linkedin }]
  }
];
