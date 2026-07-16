import db from './db';

const seedJobs = [
  {
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    description: `We are looking for a Senior Frontend Developer to join our growing team. You will be responsible for building and maintaining our web applications using modern technologies.

Responsibilities:
• Develop new user-facing features using React.js
• Build reusable components and front-end libraries
• Optimize components for maximum performance across devices
• Collaborate with designers and backend developers
• Mentor junior developers`,
    requirements: `Requirements:
• 5+ years of experience with JavaScript/TypeScript
• Strong experience with React.js and Next.js
• Proficiency with CSS frameworks like Tailwind CSS
• Experience with REST APIs and GraphQL
• Excellent problem-solving skills
• Strong communication skills`,
    company_logo: null,
  },
  {
    title: 'Backend Engineer',
    company: 'DataFlow Systems',
    location: 'Remote',
    type: 'Remote',
    salary: '$100,000 - $140,000',
    description: `Join our remote team as a Backend Engineer. You'll design and build scalable APIs and microservices that power our data processing platform.

Responsibilities:
• Design and implement RESTful APIs
• Build scalable microservices architecture
• Optimize database queries and performance
• Implement security best practices
• Write comprehensive documentation`,
    requirements: `Requirements:
• 3+ years of backend development experience
• Proficiency in Node.js, Python, or Go
• Experience with PostgreSQL or MongoDB
• Knowledge of Docker and Kubernetes
• Understanding of cloud services (AWS/GCP)
• Self-motivated and able to work independently`,
    company_logo: null,
  },
  {
    title: 'UI/UX Designer',
    company: 'Creative Studios',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90,000 - $120,000',
    description: `We're seeking a talented UI/UX Designer to create beautiful and intuitive user experiences. You'll work closely with product and engineering teams.

Responsibilities:
• Create wireframes, prototypes, and high-fidelity designs
• Conduct user research and usability testing
• Develop design systems and style guides
• Collaborate with developers for implementation
• Stay updated with design trends`,
    requirements: `Requirements:
• 3+ years of UI/UX design experience
• Proficiency in Figma, Sketch, or Adobe XD
• Strong portfolio showcasing design skills
• Understanding of HTML/CSS basics
• Excellent attention to detail
• Ability to receive and incorporate feedback`,
    company_logo: null,
  },
  {
    title: 'DevOps Engineer',
    company: 'CloudNine Infrastructure',
    location: 'Austin, TX',
    type: 'Contract',
    salary: '$130,000 - $170,000',
    description: `Looking for an experienced DevOps Engineer to help us build and maintain our cloud infrastructure. This is a 12-month contract with potential for permanent role.

Responsibilities:
• Manage and optimize AWS/GCP infrastructure
• Implement CI/CD pipelines
• Monitor system performance and reliability
• Automate deployment processes
• Ensure security and compliance`,
    requirements: `Requirements:
• 4+ years of DevOps experience
• Strong experience with AWS or GCP
• Proficiency with Terraform or CloudFormation
• Experience with Kubernetes and Docker
• Knowledge of monitoring tools (Datadog, Grafana)
• On-call availability for incidents`,
    company_logo: null,
  },
  {
    title: 'Product Manager',
    company: 'InnovateTech',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$110,000 - $150,000',
    description: `We're looking for a Product Manager to lead our flagship product. You'll define product strategy, prioritize features, and work with cross-functional teams.

Responsibilities:
• Define product vision and strategy
• Gather and prioritize product requirements
• Work closely with engineering and design teams
• Analyze market trends and competition
• Track product metrics and KPIs`,
    requirements: `Requirements:
• 4+ years of product management experience
• Technical background preferred
• Excellent analytical and problem-solving skills
• Strong communication and leadership abilities
• Experience with agile methodologies
• Data-driven decision making`,
    company_logo: null,
  },
  {
    title: 'Junior React Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'Part-time',
    salary: '$40,000 - $60,000',
    description: `Great opportunity for junior developers! Join our small but mighty team and grow your skills while building exciting products.

Responsibilities:
• Build features using React and TypeScript
• Write clean, maintainable code
• Participate in code reviews
• Learn from senior developers
• Contribute to team discussions`,
    requirements: `Requirements:
• Basic knowledge of React and JavaScript
• Familiarity with HTML/CSS
• Eager to learn and grow
• Good communication skills
• Portfolio or personal projects preferred
• Available 20-30 hours per week`,
    company_logo: null,
  },
];

export function seedDatabase() {
  const existingJobs = db.prepare('SELECT COUNT(*) as count FROM jobs').get() as { count: number };

  if (existingJobs.count === 0) {
    const stmt = db.prepare(`
      INSERT INTO jobs (title, company, location, type, salary, description, requirements, company_logo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertMany = db.transaction((jobs: typeof seedJobs) => {
      for (const job of jobs) {
        stmt.run(job.title, job.company, job.location, job.type, job.salary, job.description, job.requirements, job.company_logo);
      }
    });

    insertMany(seedJobs);
    console.log('Database seeded with sample jobs!');
  }
}

seedDatabase();
