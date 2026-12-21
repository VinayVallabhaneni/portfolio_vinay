// ✏️  Edit this file to update the whole portfolio — no component changes needed.

export const profile = {
  name: 'Vinay Vallabhaneni',
  role: 'Java Full Stack Developer',
  roles: [
    'Java Full Stack Developer',
    'Spring Boot Microservices Engineer',
    'React.js Frontend Builder',
    'Cloud-Native on AWS',
  ],
  tagline:
    'I design and ship enterprise-grade backends with Core Java, Spring Boot and Microservices — and pair them with clean React frontends.',
  location: 'Hyderabad, India',
  email: 'vinaybobby1122@gmail.com',
  // Replace with your real links:
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
  resumeUrl: './Vinay_Java_Full_Stack_Developer_Resume.pdf', // copy your PDF into /public
}

export const summary = [
  'Java Full Stack Developer with 3+ years of experience delivering enterprise-grade backend applications using Core Java, Spring Boot and Microservices Architecture — applying SOLID, DRY and design patterns for maintainable, scalable code.',
  'Skilled in RESTful API design, centralized exception handling and Spring AOP for cross-cutting concerns like logging, security and transaction management. Comfortable across the full SDLC: requirements, development, debugging, root-cause analysis and performance tuning.',
  'Hands-on with AWS, Docker, Kubernetes, CI/CD and event-driven systems on Apache Kafka, working in Agile Scrum teams.',
]

export const stats = [
  { to: 3, suffix: '+', label: 'Years experience' },
  { to: 8, suffix: '+', label: 'Microservices shipped' },
  { to: 2, suffix: '', label: 'Live products' },
  { to: 8, suffix: '', label: 'HackerRank certificates' },
]

// type: 'skill' (green) or 'role' (blue). Leave url '' if you don't have the link yet.
export const certificates = [
  { title: 'SQL (Basic)', type: 'skill', url: '' },
  { title: 'SQL (Intermediate)', type: 'skill', url: '' },
  { title: 'SQL (Advanced)', type: 'skill', url: 'https://www.hackerrank.com/certificates/a4f67b5c4d51' },
  { title: 'Frontend Developer (React)', type: 'role', url: 'https://www.hackerrank.com/certificates/f8273bb58d59' },
  { title: 'Java (Basic)', type: 'skill', url: 'https://www.hackerrank.com/certificates/9dcabd7aa910' },
  { title: 'REST API (Intermediate)', type: 'skill', url: 'https://www.hackerrank.com/certificates/12556b807b5b' },
  { title: 'Software Engineer Intern', type: 'role', url: 'https://www.hackerrank.com/certificates/e1563284ebb0' },
  { title: 'Software Engineer', type: 'role', url: 'https://www.hackerrank.com/certificates/9d277d939a0d' },
]

export const skills = [
  {
    title: 'Backend & Core Java',
    items: ['Java 8/17', 'OOP', 'SOLID & DRY', 'Design Patterns', 'Collections', 'Multithreading', 'Data Structures', 'Exception Handling'],
  },
  {
    title: 'Frameworks',
    items: ['Spring Boot', 'Spring MVC', 'Spring AOP', 'Hibernate / JPA', 'React.js', 'Node.js', 'Tailwind CSS'],
  },
  {
    title: 'Architecture & APIs',
    items: ['Microservices', 'RESTful APIs', 'Centralized Exception Handling', 'Event-Driven Design', 'Apache Kafka'],
  },
  {
    title: 'Cloud & DevOps',
    items: ['AWS (EC2, EKS, S3)', 'Docker', 'Kubernetes', 'CI/CD Pipelines'],
  },
  {
    title: 'Data & Testing',
    items: ['MySQL', 'MongoDB', 'JUnit 5', 'Mockito', 'SLF4J', 'Log4j'],
  },
  {
    title: 'Tools & Process',
    items: ['Git', 'Postman', 'IntelliJ', 'VS Code', 'Agile', 'Scrum'],
  },
]

export const experience = [
  {
    role: 'Java Full Stack Developer',
    company: 'Young Minds Technology Solutions Pvt. Ltd.',
    place: 'Tirupati',
    period: 'Aug 2023 – Jun 2026',
    points: [
      'Designed and built 8+ Spring Boot microservices in Core Java using SOLID, DRY and patterns (Singleton, Factory, Builder, Strategy) for maintainable, testable code.',
      'Standardized error responses across services with centralized exception handling (@ControllerAdvice, @ExceptionHandler), improving fault tolerance.',
      'Used Spring AOP for logging, transaction management and security checks — cutting duplicated code across service layers.',
      'Built reusable REST APIs consumed by React.js frontends and optimized backend services for better response times.',
      'Integrated Apache Kafka for asynchronous, event-driven communication; containerized services with Docker and Kubernetes on AWS.',
      'Built and maintained CI/CD pipelines automating build, test and deployment.',
      'Wrote unit and integration tests with JUnit 5 and Mockito; performed root-cause analysis to resolve production issues within SLA.',
      'Worked in Agile Scrum: sprint planning, estimation, stand-ups, retrospectives and code reviews.',
    ],
    tags: ['Spring Boot', 'Kafka', 'Docker', 'Kubernetes', 'AWS', 'CI/CD'],
  },
  {
    role: 'Software Trainee',
    company: 'Adept Consultants',
    place: 'Vijayawada',
    period: 'Nov 2021 – Sep 2022',
    points: [
      'Hands-on training in Core Java, OOP, JDBC and database connectivity.',
      'Built RESTful web services and backend applications with Spring Boot.',
      'Worked with MySQL (SQL queries, CRUD) and learned Hibernate/JPA ORM concepts.',
      'Assisted in developing, debugging and testing Java application modules.',
    ],
    tags: ['Core Java', 'JDBC', 'MySQL', 'Hibernate'],
  },
]

export const projects = [
  {
    title: 'Pathology Lab Management System & CRM',
    domain: 'Healthcare · Laboratory Management',
    role: 'Java Full Stack Developer · Solo project',
    blurb:
      'A desktop lab-management system integrated with a cloud CRM — patients, test reports, billing, software licensing and Annual Maintenance Contracts in one scalable platform.',
    points: [
      'JavaFX + Spring Boot desktop app with modular, SOLID-based components.',
      'REST APIs for patient management, billing, report generation and license activation.',
      'Dynamic reports with SAP Crystal Reports; Barcode/QR identification of reports.',
      'WhatsApp, SMS and Email notifications for registration and report sharing.',
      'React.js CRM portal for onboarding, licensing and AMC, with Super Admin license control.',
      'Deployed on AWS; optimized SQL and APIs for faster response times.',
    ],
    tech: ['Core Java', 'Spring Boot', 'JavaFX', 'React.js', 'MySQL', 'AWS', 'REST APIs'],
    live: 'https://pathosoftware.in',
    accent: 'from-cyan-400 to-blue-500',
  },
  {
    title: 'Learning Management System with AI Proctoring',
    domain: 'EdTech · Artificial Intelligence',
    role: 'Full Stack Developer · Team of 2',
    blurb:
      'A MERN-based LMS with AI-powered exam monitoring that protects assessment integrity through automated, real-time behavior analysis.',
    points: [
      'Course management, enrolment, assessments and result tracking with secure REST APIs.',
      'AI proctoring with OpenCV, CNN and TensorFlow: facial recognition, eye-movement tracking, mobile-phone detection.',
      'Responsive React + Tailwind CSS UI; Dockerized with CI/CD-ready architecture.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'OpenCV', 'TensorFlow', 'Docker', 'Tailwind CSS'],
    live: 'https://lmstk.ymtsindia.net',
    accent: 'from-violet-400 to-fuchsia-500',
  },
]

export const education = {
  degree: 'B.Tech in Electronics & Communication Engineering',
  school: 'JNTU Kakinada',
  year: '2021',
}
