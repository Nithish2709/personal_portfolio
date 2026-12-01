/**
 * Waypoint data for Treasure Island 3D Portfolio
 */
export const WAYPOINTS = [
  {
    id: 1,
    key: 'shipwreck-shores',
    name: 'Shipwreck Shores',
    subtitle: 'About & Journey',
    position: [-62, 2.5, -12],
    cameraOffset: [-85, 12, 10],
    lookAt: [-62, 2.5, -12],
    description: 'A weathered galleon broken upon the jagged western reef — where my adventure began.',
    details: 'B.Tech AI & Data Science scholar turning raw, chaotic data into intelligent decisions and real-world tools.',
    stats: '8.02 CGPA · Sri Eshwar College of Eng.'
  },
  {
    id: 2,
    key: 'parrot-point',
    name: 'Parrot Point',
    subtitle: 'Technical Skills',
    position: [-8, 29, -42],
    cameraOffset: [-25, 36, -20],
    lookAt: [-8, 27, -42],
    description: 'The highest volcanic summit where the colorful macaw scans the horizon.',
    details: 'Equipped with Python, PyTorch, YOLOv8, LangChain, RAG architectures, React, and modern full-stack workflows.',
    stats: '15+ Specialized Frameworks & Tools'
  },
  {
    id: 3,
    key: 'jungle-pass',
    name: 'Jungle Pass',
    subtitle: 'AI Project: SchemeOrchestra',
    position: [24, 15, -22],
    cameraOffset: [8, 22, -2],
    lookAt: [24, 14, -22],
    description: 'A winding suspension trail cutting through thick jungle canopies and deep ravines.',
    details: 'Intelligent multi-modal Telegram Bot leveraging Google Gemini, ChromaDB RAG, and Whisper voice intelligence.',
    stats: 'NLP · Gemini · Voice AI · ChromaDB'
  },
  {
    id: 4,
    key: 'hidden-waterfall',
    name: 'Hidden Waterfall',
    subtitle: 'Internship: XYlofy AI',
    position: [-4, 6, 2],
    cameraOffset: [-4, 14, 25],
    lookAt: [-4, 8, 2],
    description: 'A secret cataract plunging from the highlands into a mist-shrouded turquoise lagoon.',
    details: 'Built interactive 4-page Streamlit analytics dashboard for enterprise sales forecasts, anomaly detection, and demand.',
    stats: 'Streamlit · Plotly · Forecasting'
  },
  {
    id: 5,
    key: 'skull-rock',
    name: 'Skull Rock',
    subtitle: 'Coding Achievements',
    position: [64, 10, 6],
    cameraOffset: [90, 18, 26],
    lookAt: [64, 9, 6],
    description: 'A menacing ancient skull carved by tides into the eastern sea cliffs, with glowing mystical eyes.',
    details: 'Ranked 2nd in class with 700+ LeetCode challenges solved, 1100+ Skillrack problems, and competitive coding ratings.',
    stats: '700+ LeetCode · 1100+ Skillrack · Rank #2'
  },
  {
    id: 6,
    key: 'pirates-lookout',
    name: "Pirate's Lookout",
    subtitle: 'Education Timeline',
    position: [-54, 14, 34],
    cameraOffset: [-75, 22, 55],
    lookAt: [-54, 13, 34],
    description: 'A sturdy timber watchtower standing guard above the south-western cliff bluff with a waving flag.',
    details: 'Tracking academic milestones from School Honors (HSC 83.17%, SSLC 78.8%) to Engineering Excellence.',
    stats: 'B.Tech AI & DS (2024–2028)'
  },
  {
    id: 7,
    key: 'cave-of-whispers',
    name: 'Cave of Whispers',
    subtitle: 'Certifications',
    position: [-8, 5, 46],
    cameraOffset: [-8, 11, 68],
    lookAt: [-8, 4.5, 44],
    description: 'A shadowy sea cavern echoing with ancient sailor legends, stalactites, and flickering torchlight.',
    details: 'Certified in Generative AI (IBM), NPTEL Design Thinking, Java Programming, and Advanced Data Structures.',
    stats: '6+ Industry Recognized Credentials'
  },
  {
    id: 8,
    key: 'treasure-cove',
    name: 'Treasure Cove',
    subtitle: 'Contact & Resume',
    position: [48, 3, 44],
    cameraOffset: [68, 12, 65],
    lookAt: [48, 2.5, 44],
    description: 'A sheltered crescent beach where an iron-bound chest overflows with gold and X marks the spot.',
    details: 'Ready to embark on new expeditions, software development roles, AI engineering, and research collaborations.',
    stats: 'Resume Download · Interactive Contact Form'
  }
];

export const PROJECTS_DATA = [
  {
    id: 'schemeorchestra',
    name: 'SchemeOrchestra',
    tagline: 'Voice & RAG Government Scheme Telegram Assistant',
    description: 'Built a conversational assistant integrating Google Gemini, ChromaDB vector retrieval, Whisper speech-to-text, and gTTS for accessibility.',
    tags: ['Python', 'Gemini RAG', 'ChromaDB', 'Whisper', 'Telegram API'],
    link: 'https://github.com/nithish'
  },
  {
    id: 'medical-anomaly',
    name: 'Medical Image Anomaly Detector',
    tagline: 'Computer Vision Diagnosis across X-ray, MRI, & CT',
    description: 'Engineered a YOLOv8 PyTorch model achieving 91%+ held-out accuracy for medical scan anomaly classification, wrapped in a real-time Flask UI.',
    tags: ['PyTorch', 'YOLOv8', 'OpenCV', 'Flask', 'Computer Vision'],
    link: 'https://github.com/nithish'
  },
  {
    id: 'data-agent',
    name: 'Autonomous Data Analysis Agent',
    tagline: 'Multi-Agent Automated Data Validation Pipeline',
    description: 'Created a multi-agent system using Google ADK and Model Context Protocol (MCP) to automate tabular data validation and statistical report generation.',
    tags: ['Google ADK', 'MCP', 'Pandas', 'Automated Analytics'],
    link: 'https://github.com/nithish'
  },
  {
    id: 'sales-dashboard',
    name: 'Sales Analytics & Forecasting Suite',
    tagline: 'Enterprise Streamlit Intelligence Platform',
    description: 'Developed an end-to-end interactive 4-page Streamlit dashboard featuring time-series forecasting, anomaly detection, and customer segmentation.',
    tags: ['Streamlit', 'Plotly', 'Time Series', 'Pandas'],
    link: 'https://nithish-sales-dashboard.streamlit.app'
  }
];
