export interface LinkItem {
  label: string;
  href: string;
}

export interface Experience {
  role: string;
  org: string;
  dates: string;
  place: string;
  summary?: string;
  points: string[];
}

export interface WorkItem {
  title: string;
  period: string;
  summary: string;
  tags: string[];
  links: LinkItem[];
}

export const profile = {
  name: 'Mahesh Kumar Prajapat',
  role: 'Lead FDE AI Engineer, Finance Data AI & Analytics',
  org: '',
  location: 'Hyderabad, India',
  email: 'Prajapatmk088@gmail.com',
  phone: '+91 9115512485',
  phoneHref: '+919115512485',
  linkedin: 'https://www.linkedin.com/in/prajapatmk/',
  github: 'https://github.com/prajapatmk',
  lede: 'I work as a forward deployed engineer in AI. I sit with the operation, ship the system, and stay until people use it. That is finance data AI in the current role, after building enterprise AI at Tata Consultancy Services.',
  practices: [
    { index: '01', title: 'Deployed systems', text: 'Put a model into the workflow people already have, then measure whether the queue actually gets shorter.' },
    { index: '02', title: 'Agents and retrieval', text: 'Route a request to the right specialist, and ground the answer in policy documents and operating procedures.' },
    { index: '03', title: 'Forecasting', text: 'Read operational data, name what moves the number, and turn that into a forecast a team can act on.' },
    { index: '04', title: 'Research to production', text: 'The same habit shows up earlier: devices, a robot, a book, and patents filed from university work.' }
  ],
  stack: [
    'Python',
    'Generative AI',
    'Prompt engineering',
    'Azure OpenAI',
    'Vertex AI',
    'RAG',
    'Django',
    'SQL',
    'Docker',
    'Kubernetes',
    'MLOps',
    'Power BI',
    'SAP',
    'neo4j'
  ],
  languages: 'English and Hindi. Working Telugu and Punjabi.',
  education: {
    degree: 'Integrated B.Tech – M.Tech, Computer Engineering',
    school: 'Lovely Professional University',
    dates: '2015 – 2020',
    cgpa: '8.18'
  },
  stats: [
    { value: '600k', label: 'people reached by one enterprise support application' },
    { value: '30k', label: 'support issues resolved each month' },
    { value: '320+', label: 'applications connected through one hub' },
    { value: '4', label: 'patents granted in Australia' }
  ],
  experience: [
    {
      role: 'Lead FDE AI Engineer',
      org: '',
      dates: 'Mar 2026 — Present',
      place: 'Hyderabad',
      summary: 'Finance Data AI & Analytics.',
      points: []
    },
    {
      role: 'Senior AI Engineer',
      org: 'Tata Consultancy Services',
      dates: 'Oct 2022 — Feb 2026',
      place: 'Hyderabad',
      summary: 'Generative AI engineer, AI Center of Excellence.',
      points: [
        'Designed a generative-AI support application for about 600,000 people, with a controller that routes requests to specialist agents.',
        'Combined retrieval-augmented generation with those agents so answers could be drawn from policy documents and standard operating procedures.',
        'Brought issue resolution for 320+ enterprise applications into one hub, handling about 30,000 issues a month.',
        'Used Vertex AI and PaLM 2 for patent summaries, claim drafts, and a point of view built from public news for leadership meetings.',
        'Improved enterprise search for HR and sales with Azure OpenAI, so results were contextual rather than keyword-only.',
        'Automated extraction from documents and media, raising recommendation accuracy by about 15%, and built a knowledge graph of 60,000 employees.',
        'Forecast billing from SAP data across 50 geographies and 15 currencies, covering about $4 billion a month. Analysis improved model performance by about 7%, then a further 3% after a PESTLE review.'
      ]
    },
    {
      role: 'AI Engineer',
      org: 'Tata Consultancy Services',
      dates: 'Jan 2021 — Sep 2022',
      place: 'Hyderabad',
      points: [
        'Won 1 Gold and 5 Silver awards in Tata Ideas eHackathons from 2021 to 2022.',
        'Mentored associates on AI, recognized at the TCS Golden Guru Gala 2021 for sessions delivered to about 1,500 people.'
      ]
    }
  ] as Experience[],
  work: [
    {
      title: 'Generative AI enterprise support',
      period: 'TCS · 2022 — 2026',
      summary: 'A multi-agent support system with retrieval over internal documents. It became the place people went for help across hundreds of enterprise applications.',
      tags: ['Azure OpenAI', 'RAG', 'Agents', 'Azure'],
      links: []
    },
    {
      title: 'Billing forecasting',
      period: 'TCS',
      summary: 'Exploratory analysis and forecasting on SAP billing data for 15 currencies. The work identified what moved the numbers and improved prediction performance.',
      tags: ['Python', 'Machine learning', 'SAP'],
      links: []
    },
    {
      title: 'Enterprise search',
      period: 'TCS',
      summary: 'Contextual search for HR and sales, using Azure OpenAI so people could read company data in context instead of scanning keyword hits.',
      tags: ['Azure OpenAI', 'Search', 'HR', 'Sales'],
      links: []
    },
    {
      title: 'Knowledge extraction',
      period: 'TCS',
      summary: 'Process automation that pulled content from documents and media, lifted recommendation accuracy by about 15%, and mapped 60,000 employees in a knowledge graph. A process patent covers the retrieval method.',
      tags: ['NLP', 'neo4j', 'Python'],
      links: []
    },
    {
      title: 'E-Parirakshak',
      period: '2020',
      summary: 'An AI device for farmers to monitor crop health and improve yield, built with classmates at Lovely Professional University and covered in the Indian press.',
      tags: ['AI', 'Agriculture', 'IoT'],
      links: [
        { label: 'Outlook', href: 'https://www.outlookindia.com/newsscroll/aibased-farming-punjab-students-develop-device-to-increase-agri-produce/1740463' },
        { label: 'India Times', href: 'https://www.indiatimes.com/technology/news/students-have-created-an-iot-device-for-farmers-to-help-monitor-crop-health-improve-yield-506905.html' }
      ]
    },
    {
      title: 'Alithis',
      period: '2019 — 2020',
      summary: 'A multifunctional robot developed with LPU researchers to support mask use and distancing in COVID-19 hotspots.',
      tags: ['Robotics', 'Research'],
      links: [
        { label: 'BW Education', href: 'http://bweducation.businessworld.in/article/LPU-Researchers-Develop-Alithis-A-Multifunctional-Robot-To-Help-Combat-COVID-19-/14-08-2020-308687' },
        { label: 'Edex Live', href: 'https://www.edexlive.com/news/2020/aug/14/lpu-researchers-develop-robot-to-ensure-mask-usage-social-distancing-in-covid-hotspots-13879.html' }
      ]
    }
  ] as WorkItem[],
  credentials: [
    'Microsoft Certified: Azure Fundamentals (AZ-900) · 2022',
    'Microsoft Certified: Azure AI Fundamentals (AI-900) · 2022',
    'Microsoft Certified: Azure Data Fundamentals (DP-900) · 2022',
    'Google Cloud Associate Cloud Engineer · 2023',
    'Microsoft Certified: Power BI Data Analyst Associate · 2023',
    'IBM Applied Data Science',
    'Deep Learning — Coursera'
  ],
  awards: [
    { title: 'Gold and 5 Silver, Tata Ideas', detail: 'eHackathons across Tata companies · 2021–2022' },
    { title: 'IP Creation Award', detail: 'Process patent: contextual retrieval of a knowledge asset · 2022' },
    { title: 'Golden Guru Gala', detail: 'Mentor, for AI sessions delivered to about 1,500 TCS associates · 2021' },
    { title: 'Thought Provoker Award', detail: 'White paper “RATNA — A digital currency” · 2021' },
    { title: 'AIU Anveshan, 2nd runner-up', detail: 'Research convention, for TAALI-DE · 2019–2020' }
  ],
  publications: [
    {
      title: 'Artificial Intelligence in Agriculture',
      detail: 'Book with Dr. Rajesh Singh, Dr. Anita Gehlot, and Bhupendra Singh.',
      href: 'https://www.nipabooks.com/info/9789389547924/artificial-intelligence-in-agriculture'
    },
    {
      title: 'A Survey on Text Extraction from Real Time Images',
      detail: 'With Dr. Ishan Kumar.',
      href: 'https://gujaratresearchsociety.in/index.php/JGRS/article/view/1164'
    }
  ],
  patentNote: 'Filed and published in India’s IPR journal, with 4 patents granted in Australia.',
  patents: [
    'Smart bot for stevia protection from weeds',
    'Smart portable rice grading device',
    'Image-processing controller for e-vehicle speed',
    'Smart forceps for forensic evidence collection',
    'IoT sonic beacons for pest control in storage',
    'Solar-powered study lamp from household materials',
    'Kit to collect and analyze bite marks',
    'Intelligent water purifier',
    'Device to control a vehicle headlight',
    'Smart system for file management',
    'AI-assisted dash cam for driver behavior',
    'Ventilation system for vehicles parked in the sun',
    'Collapsible ultrasonic stick for stray animals',
    'IoT monitor for dandruff level',
    'Smart comb for hair quality',
    'Live reconstruction of a covered face'
  ]
};
