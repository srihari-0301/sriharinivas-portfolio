export interface SkillItem {
  name: string;
  category: 'PROGRAMMING' | 'EMBEDDED SYSTEMS' | 'ELECTRONICS' | 'EMERGING TECHNOLOGIES';
  description: string;
  tag: string;
  accent: 'purple' | 'blue' | 'magenta' | 'cyan';
}

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  role: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  myContribution: string[];
  features: string[];
  technologies: string[];
  architectureBlocks: {
    stage: string;
    detail: string;
  }[];
  accentColor: string;
  category: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  category: 'Academic' | 'Leadership' | 'Innovation' | 'Certification' | 'Community';
  description: string;
  hasCertificate?: boolean;
  certificateTitle?: string;
}

export const PERSONAL_INFO = {
  name: 'SRIHARINIVAS R',
  shortName: 'Sriharinivas R',
  title: 'Electronics & Communication Engineering Student',
  fullTitle:
    'Electronics & Communication Engineering Student | Embedded Systems Developer | Aspiring Semiconductor Entrepreneur',
  tagline:
    'Exploring the intersection of electronics, intelligent systems and future semiconductor technologies.',
  college: 'KPR Institute of Engineering and Technology',
  department: 'Electronics and Communication Engineering',
  academicYear: '2026–2030',
  location: 'Udumalpet, Tamil Nadu, India',
  email: 'rsrihari0301@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sriharinivas-ravichandran-6871a0422/',
  github: 'https://github.com/srihari-0301',
  vision:
    'To establish my own semiconductor technology company and develop innovative hardware solutions that solve real-world problems.',
};

export const ABOUT_STATS = [
  { value: 3, suffix: '+', label: 'Engineering Projects' },
  { value: 5, suffix: '+', label: 'Technical Domains' },
  { value: 3, suffix: '', label: 'Programming Languages' },
  { value: 2026, suffix: '–2030', label: 'Engineering Journey', isYearRange: true },
];

export const TECH_STACK: SkillItem[] = [
  {
    name: 'C',
    category: 'PROGRAMMING',
    description: 'Low-level structured programming for microcontrollers, registers, and embedded firmware.',
    tag: 'SYSTEMS_CORE',
    accent: 'blue',
  },
  {
    name: 'C++',
    category: 'PROGRAMMING',
    description: 'Object-oriented firmware development for Arduino, ESP32, and hardware control loops.',
    tag: 'FIRMWARE_OOP',
    accent: 'purple',
  },
  {
    name: 'Python',
    category: 'PROGRAMMING',
    description: 'Rapid prototyping, automation scripting, AI integration, and data processing.',
    tag: 'AI_AUTOMATION',
    accent: 'cyan',
  },
  {
    name: 'ESP32',
    category: 'EMBEDDED SYSTEMS',
    description: 'Dual-core Wi-Fi/BLE microcontroller development for connected IoT and monitoring nodes.',
    tag: 'IOT_SOC',
    accent: 'cyan',
  },
  {
    name: 'Arduino',
    category: 'EMBEDDED SYSTEMS',
    description: 'Sensor interfacing, actuator control, and rapid embedded hardware proof-of-concepts.',
    tag: 'MCU_PROTOTYPE',
    accent: 'blue',
  },
  {
    name: 'Microcontrollers',
    category: 'EMBEDDED SYSTEMS',
    description: 'GPIO, PWM, ADC, UART/SPI/I2C peripheral integration and real-time hardware interfacing.',
    tag: 'PERIPHERALS',
    accent: 'purple',
  },
  {
    name: 'Circuit Design',
    category: 'ELECTRONICS',
    description: 'Analog and digital schematic planning, power regulation, and signal conditioning.',
    tag: 'SCHEMATICS',
    accent: 'magenta',
  },
  {
    name: 'PCB Design',
    category: 'ELECTRONICS',
    description: 'Component placement, trace routing, and compact board layout for embedded prototypes.',
    tag: 'BOARD_LAYOUT',
    accent: 'purple',
  },
  {
    name: 'Sensors',
    category: 'ELECTRONICS',
    description: 'Integrating RFID, vibration, current, temperature, RPM, and environmental transducers.',
    tag: 'TRANSDUCERS',
    accent: 'blue',
  },
  {
    name: 'Hardware Prototyping',
    category: 'ELECTRONICS',
    description: 'Breadboarding, soldering, enclosure integration, and iterative bench testing.',
    tag: 'LAB_BUILD',
    accent: 'cyan',
  },
  {
    name: 'VLSI',
    category: 'EMERGING TECHNOLOGIES',
    description: 'Exploring transistor-level digital logic, chip architecture, and integrated circuit design.',
    tag: 'SILICON_ARCH',
    accent: 'purple',
  },
  {
    name: 'Semiconductor Technology',
    category: 'EMERGING TECHNOLOGIES',
    description: 'Studying wafer fabrication concepts, IC packaging, and next-generation silicon innovation.',
    tag: 'FAB_VISION',
    accent: 'magenta',
  },
  {
    name: 'IoT',
    category: 'EMERGING TECHNOLOGIES',
    description: 'Connecting physical sensors and actuators to intelligent telemetry and cloud workflows.',
    tag: 'CONNECTED_EDGE',
    accent: 'cyan',
  },
  {
    name: 'Robotics',
    category: 'EMERGING TECHNOLOGIES',
    description: 'Combining servo actuation, sensing, and embedded control for autonomous mechanisms.',
    tag: 'MECHATRONICS',
    accent: 'blue',
  },
  {
    name: 'AI',
    category: 'EMERGING TECHNOLOGIES',
    description: 'Building intelligent assistants and smart anomaly-aware engineering workflows.',
    tag: 'INTELLIGENCE',
    accent: 'magenta',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ecovend',
    code: 'PROJECT 01',
    title: 'ECOVEND',
    subtitle: 'Intelligent Automated Waste Collection & Reward System',
    role: 'Team Leader',
    category: 'Embedded Systems & IoT',
    accentColor: '#38bdf8',
    shortDescription:
      'An ESP32-powered smart waste collection unit with RFID student identification, automated reward points, servo actuation, and LCD user feedback.',
    overview:
      'ECOVEND is an intelligent automated waste collection and reward system built to encourage responsible waste disposal in campus environments by combining embedded hardware with instant student reward tracking.',
    problemStatement:
      'Conventional campus waste bins lack user accountability and active incentives, leading to improper waste disposal and low participation in recycling initiatives.',
    proposedSolution:
      'An automated smart bin powered by an ESP32 controller that authenticates students via RFID cards, actuates a servo-controlled deposit mechanism, updates reward points automatically, and displays real-time status on an LCD interface.',
    features: [
      'ESP32-based controller',
      'RFID student identification',
      'Automated reward points',
      'Smart waste collection',
      'Servo motor integration',
      'LCD interface',
    ],
    technologies: ['ESP32', 'RFID Module', 'Servo Motor', 'LCD Interface', 'Embedded C++'],
    myContribution: [
      'Led the project team from concept definition through hardware integration and testing.',
      'Designed the ESP32 control logic connecting RFID authentication with servo actuation and LCD prompts.',
      'Coordinated system wiring, power distribution, and demonstration readiness.',
    ],
    architectureBlocks: [
      { stage: '01. Identification', detail: 'RFID Reader scans student ID card and sends UID to ESP32.' },
      { stage: '02. Control Core', detail: 'ESP32 validates ID, manages state machine, and logs reward points.' },
      { stage: '03. Actuation', detail: 'Servo motor opens/closes the smart waste collection chute.' },
      { stage: '04. User Display', detail: 'LCD interface shows student welcome, deposit status, and updated points.' },
    ],
  },
  {
    slug: 'wristvolt',
    code: 'PROJECT 02',
    title: 'WRISTVOLT',
    subtitle: 'Wearable Energy Harvesting Concept',
    role: 'Team Leader',
    category: 'Energy Harvesting & Hardware',
    accentColor: '#a855f7',
    shortDescription:
      'A wearable energy harvesting concept designed to explore body heat and motion as alternative energy sources for wearable devices.',
    overview:
      'WRISTVOLT investigates compact, human-powered energy harvesting by capturing thermal gradients from body heat and kinetic energy from everyday wrist motion to supplement low-power wearable electronics.',
    problemStatement:
      'Modern wearable devices depend heavily on frequent battery charging, creating usability friction and limiting continuous operation in portable electronics.',
    proposedSolution:
      'A wrist-worn harvesting architecture exploring thermoelectric and motion-based energy conversion paired with power-conditioning circuitry for wearable electronics.',
    features: [
      'Body heat energy harvesting exploration',
      'Motion-based kinetic energy capture concept',
      'Wearable form-factor architecture',
      'Alternative power source for low-power wearables',
    ],
    technologies: ['Energy Harvesting', 'Thermoelectric Concepts', 'Circuit Design', 'Hardware Prototyping'],
    myContribution: [
      'Led the team in conceptualizing the dual-source wearable energy harvesting model.',
      'Evaluated body heat and motion transduction principles for compact wearable integration.',
      'Structured the hardware concept presentation and technical architecture.',
    ],
    architectureBlocks: [
      { stage: '01. Thermal Source', detail: 'Body heat differential captured at the wrist contact surface.' },
      { stage: '02. Kinetic Source', detail: 'Natural wrist motion harvested via compact mechanical/piezo element.' },
      { stage: '03. Conditioning', detail: 'Voltage regulation & rectification concept for stable micro-power.' },
      { stage: '04. Wearable Load', detail: 'Auxiliary power delivery to ultra-low-power wearable electronics.' },
    ],
  },
  {
    slug: 'aquanodule',
    code: 'PROJECT 03',
    title: 'AQUANODULE',
    subtitle: 'Underwater Mineral & Metal Detection Concept',
    role: 'Team Member',
    category: 'Marine Tech & Embedded Hardware',
    accentColor: '#00d2ff',
    shortDescription:
      'An innovative underwater mineral and metal detection concept built for Smart India Hackathon (SIH) with embedded hardware integration.',
    overview:
      'AQUANODULE is a Smart India Hackathon (SIH) project concept focused on underwater exploration, combining metal detection sensing with embedded hardware to identify submerged metallic and mineral targets.',
    problemStatement:
      'Subsea mineral and metallic object detection typically requires expensive, bulky industrial equipment, limiting accessible exploration and localized underwater surveys.',
    proposedSolution:
      'A modular underwater detection concept integrating metal-sensing hardware with an embedded processing unit designed for real-world ocean technology applications.',
    features: [
      'Underwater exploration concept',
      'Metal detection',
      'Embedded hardware integration',
      'Real-world ocean technology application',
    ],
    technologies: ['Embedded Systems', 'Metal Detection', 'Sensors', 'Hardware Prototyping'],
    myContribution: [
      'Collaborated as an SIH project team member on embedded hardware integration.',
      'Contributed to sensor interfacing concepts and underwater detection system design.',
      'Assisted in translating ocean technology requirements into practical hardware blocks.',
    ],
    architectureBlocks: [
      { stage: '01. Sensing Probe', detail: 'Submersible metal/mineral detection coil & front-end circuit.' },
      { stage: '02. Signal Conditioning', detail: 'Filtering and amplification of target anomaly signals.' },
      { stage: '03. Embedded Core', detail: 'Microcontroller processes detection signatures in real time.' },
      { stage: '04. Telemetry Output', detail: 'Target detection alert & status relayed to operator interface.' },
    ],
  },
  {
    slug: 'smart-motor-guard',
    code: 'PROJECT 04',
    title: 'SMART MOTOR GUARD',
    subtitle: 'Motors Fail Without Warning – Condition Monitoring System',
    role: 'Team Leader',
    category: 'Industrial IoT & Predictive Sensing',
    accentColor: '#ec4899',
    shortDescription:
      'An intelligent ESP32-based motor condition monitoring system tracking vibration, temperature, current, and RPM for early abnormal-condition detection.',
    overview:
      'SMART MOTOR GUARD addresses unexpected industrial and lab motor breakdowns by continuously monitoring critical operating parameters—vibration, temperature, current, and RPM—to detect abnormal conditions early.',
    problemStatement:
      'Electric motors often fail without obvious warning, causing sudden downtime, equipment damage, and costly maintenance delays when operating anomalies go unnoticed.',
    proposedSolution:
      'An ESP32-based multi-sensor condition monitoring node that acquires real-time vibration, thermal, electrical current, and rotational speed data to flag abnormal operating states before catastrophic failure.',
    features: [
      'Vibration monitoring',
      'Temperature monitoring',
      'Current monitoring',
      'RPM monitoring',
      'Early abnormal-condition detection',
      'ESP32-based monitoring',
    ],
    technologies: ['ESP32', 'Vibration Sensor', 'Temperature Sensor', 'Current Sensor', 'RPM Sensor', 'Embedded C++'],
    myContribution: [
      'Led the team as Team Leader, defining the multi-parameter monitoring architecture.',
      'Integrated vibration, temperature, current, and RPM sensing workflows around the ESP32.',
      'Designed the early abnormal-condition detection logic and hardware prototype layout.',
    ],
    architectureBlocks: [
      { stage: '01. Multi-Sensor Array', detail: 'Vibration, Temperature, Current, and RPM sensors mounted on motor.' },
      { stage: '02. Signal Acquisition', detail: 'ESP32 samples analog/digital sensor channels continuously.' },
      { stage: '03. Anomaly Logic', detail: 'Threshold & pattern checks detect abnormal operating conditions early.' },
      { stage: '04. Alert Interface', detail: 'Real-time status readout and warning output for operators.' },
    ],
  },
  {
    slug: 'altos-ai',
    code: 'PROJECT 05',
    title: 'ALTOS-AI PERSONAL ASSISTANT',
    subtitle: 'Intelligent Personal Assistant System',
    role: 'Team Leader',
    category: 'Artificial Intelligence & Software',
    accentColor: '#a855f7',
    shortDescription:
      'An AI-powered personal assistant built to streamline daily workflows, intelligent interaction, and smart task assistance.',
    overview:
      'ALTOS-AI PERSONAL ASSISTANT is an intelligent personal assistant created to provide responsive, AI-driven assistance for productivity, information retrieval, and user-centric automation.',
    problemStatement:
      'Managing daily technical workflows, quick queries, and repetitive digital tasks across fragmented tools reduces focus and efficiency.',
    proposedSolution:
      'A unified AI personal assistant interface designed to understand user requests and assist with smart task execution and interactive responses.',
    features: [
      'Intelligent conversational interaction',
      'Task and workflow assistance',
      'Modular AI-driven architecture',
      'User-focused assistant interface',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Prompt Engineering', 'Automation'],
    myContribution: [
      'Served as Team Leader, guiding the assistant’s architecture, capabilities, and user experience.',
      'Designed the core interaction flow and intelligent task-handling structure.',
      'Coordinated development and testing of assistant responses.',
    ],
    architectureBlocks: [
      { stage: '01. User Input', detail: 'Captures natural language commands and queries from the user.' },
      { stage: '02. Intent Processing', detail: 'AI reasoning layer interprets user intent and context.' },
      { stage: '03. Task Execution', detail: 'Routes requests to assistant utilities and knowledge workflows.' },
      { stage: '04. Response Output', detail: 'Delivers clear, actionable assistance back to the user.' },
    ],
  },
];

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    id: 'ece-student',
    period: '2026 – 2030',
    title: 'First-Year Electronics & Communication Engineering Student',
    organization: 'KPR Institute of Engineering and Technology (KPRIET)',
    category: 'Academic',
    description:
      'Pursuing B.E. in Electronics and Communication Engineering, building a strong foundation in circuits, embedded systems, programming, and semiconductor technology.',
  },
  {
    id: 'ecovend-lead',
    period: 'Project Leadership',
    title: 'ECOVEND – Project Team Leader',
    organization: 'Embedded Systems & IoT Innovation',
    category: 'Leadership',
    description:
      'Led the development of an ESP32-based smart waste collection and RFID reward system featuring servo actuation and LCD user feedback.',
  },
  {
    id: 'wristvolt-lead',
    period: 'Project Leadership',
    title: 'WRISTVOLT – Project Team Leader',
    organization: 'Wearable Energy Harvesting Concept',
    category: 'Innovation',
    description:
      'Directed a team exploring body heat and wrist motion as alternative energy sources for next-generation wearable electronics.',
  },
  {
    id: 'aquanodule-sih',
    period: 'Smart India Hackathon',
    title: 'AQUANODULE – SIH Project Team Member',
    organization: 'Underwater Mineral & Metal Detection',
    category: 'Innovation',
    description:
      'Contributed to embedded hardware integration for an underwater mineral and metal detection ocean technology concept.',
  },
  {
    id: 'ignitrron-26',
    period: '2026',
    title: "IGNITRRON'26 – National-Level 24-Hour Hackathon Volunteer",
    organization: 'National Hackathon Event',
    category: 'Community',
    description:
      'Volunteered in organizing and supporting participants during a high-energy 24-hour national-level innovation hackathon.',
    hasCertificate: true,
    certificateTitle: "IGNITRRON'26 Hackathon Volunteer Certificate",
  },
  {
    id: 'hostel-committee',
    period: 'Campus Leadership',
    title: 'KPRIET Hostel Committee – Event Coordinator',
    organization: 'KPR Institute of Engineering and Technology',
    category: 'Leadership',
    description:
      'Coordinated student events, logistics, and community activities as Event Coordinator for the KPRIET Hostel Committee.',
  },
  {
    id: 'cisco-cyber',
    period: 'Certification',
    title: 'Cisco Introduction to Cybersecurity',
    organization: 'Cisco Networking Academy',
    category: 'Certification',
    description:
      'Completed foundational training in cybersecurity principles, network defense concepts, and digital threat awareness.',
    hasCertificate: true,
    certificateTitle: 'Cisco Introduction to Cybersecurity Certificate',
  },
  {
    id: 'matlab-simulink',
    period: 'Certification',
    title: 'MATLAB Simulink Onramp',
    organization: 'MathWorks',
    category: 'Certification',
    description:
      'Completed hands-on simulation and system modeling fundamentals using MATLAB Simulink for engineering workflows.',
    hasCertificate: true,
    certificateTitle: 'MATLAB Simulink Onramp Certificate',
  },
  {
    id: 'gemini-certified',
    period: 'Certification',
    title: 'Gemini Certified Student',
    organization: 'Google',
    category: 'Certification',
    description:
      'Earned Gemini Certified Student recognition for applying generative AI capabilities effectively in academic and engineering contexts.',
    hasCertificate: true,
    certificateTitle: 'Gemini Certified Student Certificate',
  },
];

export const SILICON_LAYERS = [
  {
    id: 'wafer',
    name: '01 / Silicon Wafer Substrate',
    subtitle: 'Ultra-Pure Monocrystalline Silicon Base',
    description:
      'Every integrated circuit starts with a high-purity silicon wafer—engineered at the atomic lattice level to support billions of nanoscale structures.',
    color: '#38bdf8',
    elevation: 0,
  },
  {
    id: 'transistors',
    name: '02 / Transistor & FinFET Logic Layer',
    subtitle: 'Nanoscale Switching & CMOS Gates',
    description:
      'Doped silicon regions, gate oxides, and FinFET channels form logic gates that switch billions of times per second with minimal leakage.',
    color: '#a855f7',
    elevation: 0.45,
  },
  {
    id: 'interconnect',
    name: '03 / VLSI Metal Interconnects',
    subtitle: 'Multi-Layer Copper Routing & Vias',
    description:
      'Microscopic copper and dielectric layers route clock, power, and high-speed data signals across functional blocks of the VLSI architecture.',
    color: '#ec4899',
    elevation: 0.9,
  },
  {
    id: 'die',
    name: '04 / Integrated Circuit Die & Bond Pads',
    subtitle: 'Core Microprocessor & I/O Ring',
    description:
      'The complete SoC die integrates compute cores, memory arrays, and peripheral controllers connected via precision gold/copper bond pads.',
    color: '#00d2ff',
    elevation: 1.35,
  },
  {
    id: 'package',
    name: '05 / IC Package & Thermal Spreader',
    subtitle: 'Protective Encapsulation & Pin Array',
    description:
      'The silicon die is packaged with a thermal spreader and BGA/QFP pins so it can interface reliably with real-world PCBs and embedded systems.',
    color: '#c084fc',
    elevation: 1.8,
  },
];
