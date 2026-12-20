export type ProjectCategory =
  | 'Web Development'
  | 'AI / ML'
  | 'Cybersecurity'
  | 'Computer Vision';

export type ProjectArtworkKind =
  | 'campus'
  | 'knowledge'
  | 'security'
  | 'recommendation'
  | 'forecast'
  | 'vision';

export interface PortfolioProject {
  id: string;
  title: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  description: string;
  technologies: string[];
  repository: string;
  artwork: ProjectArtworkKind;
  detail?: string; cover?: string; alt?: string;
}

export const PROJECT_FILTERS: ProjectCategory[] = [
  'Web Development',
  'AI / ML',
  'Cybersecurity',
  'Computer Vision',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {id:'inspect',title:'InspectAI',categoryLabel:'Visual inspection',categories:['Computer Vision','AI / ML'],description:'Compare two defect detectors on the same surface and see the patches behind each decision.',technologies:['PyTorch','DINOv2','Flask'],repository:'https://github.com/RaoUmair55/InspectAI',artwork:'vision',cover:'/inspect.jpg',alt:'Carpet defect and orange patch heatmap',detail:'DINOv2 reduced false rejections from 15 to zero on 117 carpet tests. It made three errors on 54 additional wood, tile and grid samples.'},
  {id:'lcd',title:'Stable Diffusion',categoryLabel:'Generative AI · Research',categories:['AI / ML'],description:'Can four generation steps replace fifty? A team study of training strategies for faster image generation.',technologies:['PyTorch','LCM-LoRA','CUDA'],repository:'https://github.com/RaoUmair55/beyond-uniform-lcd-sd15',artwork:'vision',cover:'/diffusion.webp',alt:'Illustration of a wave emerging from noise',detail:'We compared five weighting strategies on 1,000 COCO prompts. Our four-step validation-gradient method ran 14.7 times faster than the 50-step reference on a Tesla T4.'},
  {id:'spai',title:'Synthetic image detection',categoryLabel:'Computer vision',categories:['Computer Vision','AI / ML'],description:'Testing how image compression and the choice of generator affect a detector’s accuracy.',technologies:['SPAI','PyTorch','Kaggle'],repository:'https://github.com/RaoUmair55/spai-course-project',artwork:'vision',cover:'/spai.webp',alt:'Illustrated pixel grid and scanning line',detail:'On a subset of 800 native images the released detector scored 99.25% accuracy for SD1.4 versus real images and 87.5% for DALL-E 3 versus real images.'},
  {
    id: 'campusbuzz',
    detail: 'The React client connects to an Express API backed by MongoDB. JWTs identify signed-in users when they publish posts.',
    title: 'CampusBuzz',
    categoryLabel: 'Full Stack Development',
    categories: ['Web Development'],
    description:
      'A university community platform that allows students to connect, share posts and interact with their campus community.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    repository: 'https://github.com/RaoUmair55/Campusbuzz',
    artwork: 'campus',
  },
  {
    id: 'cyber-rag',
    detail: 'The search pipeline retrieves records from a ChromaDB index of about 14,100 documents and shows the sources used to answer a question.',
    title: 'Cyber-RAG',
    categoryLabel: 'AI + Cybersecurity',
    categories: ['AI / ML', 'Cybersecurity'],
    description:
      'A retrieval-augmented cybersecurity assistant that searches attack datasets and personal security knowledge to provide context-based answers.',
    technologies: ['Python', 'FastAPI', 'ChromaDB', 'Groq', 'React', 'RAG'],
    repository: 'https://github.com/RaoUmair55/Cyber-RAG',
    artwork: 'knowledge',
  },
  {
    id: 'soc-pentest-lab',
    detail: 'I collected endpoint logs with Wazuh agents and tested custom detection rules against simulated events in a lab.',
    title: 'SOC & Penetration Testing Lab',
    categoryLabel: 'Cybersecurity',
    categories: ['Cybersecurity'],
    description:
      'A practical security lab showcasing SIEM deployment, security monitoring, custom detection rules and penetration testing exercises.',
    technologies: ['Wazuh', 'Linux', 'Nmap', 'SIEM', 'Log Analysis'],
    repository: 'https://github.com/RaoUmair55/SOC-Pentest-Cyber-Security-',
    artwork: 'security',
  },
  {
    id: 'movie-recommender',
    detail: 'The hybrid approach uses both similarity between films and viewing preferences to produce recommendations.',
    title: 'Hybrid Movie Recommendation System',
    categoryLabel: 'Machine Learning',
    categories: ['AI / ML'],
    description:
      'A hybrid recommendation engine combining collaborative filtering and content-based filtering with an interactive dashboard.',
    technologies: ['Python', 'Streamlit', 'TF-IDF', 'Machine Learning'],
    repository: 'https://github.com/RaoUmair55/Movie_RecommenderDS_Project',
    artwork: 'recommendation',
  },
  {
    id: 'stock-forecasting',
    detail: 'I compared seven-day forecasts for five stocks against a moving average to test whether the LSTM added value.',
    title: 'Stock Price Forecasting',
    categoryLabel: 'AI / Machine Learning',
    categories: ['AI / ML'],
    description:
      'An LSTM-based stock forecasting application with technical indicators, historical analysis and model comparison.',
    technologies: ['Python', 'TensorFlow', 'LSTM', 'Streamlit'],
    repository: 'https://github.com/RaoUmair55/stock-forecasting',
    artwork: 'forecast',
  },
  {
    id: 'object-detection',
    detail: 'YOLOv8 predicts bounding boxes and class labels. The boxes locate objects without tracing their exact boundaries.',
    title: 'YOLOv8 Object Detection',
    categoryLabel: 'Computer Vision',
    categories: ['Computer Vision'],
    description:
      'An object detection implementation using YOLOv8 for identifying objects in images and displaying bounding boxes and confidence scores.',
    technologies: ['Python', 'YOLOv8', 'OpenCV'],
    repository: 'https://github.com/RaoUmair55/Object-Detection',
    artwork: 'vision',
  },
];

export const PROFILE = {
  name: 'Rao Umair Ahmed',
  shortName: 'Rao Umair',
  positioning:
    'Computer Science Student | Full Stack Developer | AI/ML Enthusiast | Cybersecurity & Blue Team Learner',
  email: 'raoumair554@gmail.com',
  github: 'https://github.com/RaoUmair55',
  linkedin: 'https://www.linkedin.com/in/rao-umair-ahmed/',
  resume: '/Rao-Umair-Ahmed-Resume.pdf',
  location: 'Rawalpindi, Pakistan',
  degree: 'BS Computer Science',
  university: 'Air University, Islamabad',
  expectedGraduation: '2027',
  cgpa: '3.09',
  cgpaScale: '4.00',
  tagline: 'Building with curiosity. Learning with purpose.',
};

export const SKILL_GROUPS = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Building interfaces and full-stack applications.',
    technologies: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Django'],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    description: 'Exploring models, language, and computer vision.',
    technologies: ['Python', 'PyTorch', 'Transformers', 'Computer Vision', 'Deep Learning', 'NLP'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'Learning blue-team practice and security analysis.',
    technologies: ['Kali Linux', 'Nmap', 'Burp Suite', 'Metasploit', 'Wazuh', 'SIEM', 'Log Analysis'],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Working across languages, systems, and data.',
    technologies: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'x86 Assembly'],
  },
];

export const ROADMAP_PROJECTS = [
  {
    title: 'FashionDiff',
    description:
      'AI-powered fashion image generation exploring domain-specific deep learning, VAE, and diffusion models.',
    status: 'Planned',
  },
  {
    title: 'Intelligent Exam Integrity System',
    description:
      'An online examination platform concept with AI-assisted proctoring, suspicious activity detection, examination analytics, and teacher dashboards.',
    status: 'Planned',
  },
  {
    title: 'Network Threat Detection Platform',
    description:
      'A cybersecurity platform concept focused on network traffic analysis, anomaly detection, threat alerts, and security investigation.',
    status: 'Planned',
  },
];

export const RESEARCH_INTERESTS = [
  'Deep Learning',
  'Multi-Agent Reinforcement Learning',
  'Video Anomaly Detection',
  'Computer Vision',
  'Cybersecurity',
  'Intelligent Threat Detection',
];

export const RESEARCH_TRACKS = [
  { title: 'Diffusion distillation', status: 'Ongoing' },
  { title: 'SPAI evaluation', status: 'Completed' },
  { title: 'Few-shot inspection', status: 'Implemented' },
];

export const RESEARCH_STATUS_LABELS = ['Exploring', 'Implementing', 'Published'];

export const CERTIFICATIONS = [
  {title:'Google AI Professional Certificate',issuer:'Google / Coursera',href:'https://coursera.org/verify/professional-cert/NAFVHOLQ85W3',accent:'green'},
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google / Coursera',
    href: '/certificates/Main/Google%20Cybersecurity%20Professional%20Certificate(v.2).pdf',
    accent: 'blue',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'NAVTTC · PM Youth Development Program',
    href: '/certificates/Main/Full%20Stack%20Development(NAVTTC).jpeg',
    accent: 'green',
  },
  {
    title: 'IT Specialist JavaScript Certification',
    issuer: 'Pearson VUE / Certiport',
    href: '/certificates/Main/IT%20Specialist%20-%20JavaScript.pdf',
    accent: 'violet',
  },
];
