// Internship data for various sectors in India
export interface Internship {
    id: string;
    title: string;
    company: string;
    companyLogo?: string;
    location: string;
    type: 'Remote' | 'On-site' | 'Hybrid';
    duration: string;
    stipend: string;
    skills: string[];
    category: string;
    description: string;
    responsibilities: string[];
    requirements: string[];
    applyUrl: string;
    deadline?: string;
    postedDate: string;
    featured?: boolean;
}

export const internshipsData: Internship[] = [
    {
        id: '1',
        title: 'Software Development Intern',
        company: 'Google India',
        location: 'Bangalore',
        type: 'On-site',
        duration: '3 months',
        stipend: '₹80,000/month',
        skills: ['Python', 'JavaScript', 'Data Structures', 'Problem Solving'],
        category: 'Technology',
        description: 'Work with Google engineers on real products used by millions of users worldwide.',
        responsibilities: [
            'Write clean, maintainable code',
            'Collaborate with cross-functional teams',
            'Participate in code reviews',
            'Debug and troubleshoot issues'
        ],
        requirements: [
            'B.Tech/BE in CS or related field',
            'Strong coding skills',
            'Good communication',
            'Currently in 3rd or 4th year'
        ],
        applyUrl: 'https://careers.google.com',
        postedDate: '2025-01-15',
        featured: true
    },
    {
        id: '2',
        title: 'Data Science Intern',
        company: 'Amazon',
        location: 'Hyderabad',
        type: 'On-site',
        duration: '6 months',
        stipend: '₹70,000/month',
        skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
        category: 'Data Science',
        description: 'Build ML models to solve complex business problems at scale.',
        responsibilities: [
            'Analyze large datasets',
            'Build predictive models',
            'Create visualizations and reports',
            'Present findings to stakeholders'
        ],
        requirements: [
            'Strong mathematics background',
            'Experience with ML libraries',
            'Knowledge of statistics',
            'B.Tech/M.Tech in relevant field'
        ],
        applyUrl: 'https://amazon.jobs',
        postedDate: '2025-01-20',
        featured: true
    },
    {
        id: '3',
        title: 'Product Management Intern',
        company: 'Flipkart',
        location: 'Bangalore',
        type: 'Hybrid',
        duration: '2 months',
        stipend: '₹50,000/month',
        skills: ['Product Strategy', 'User Research', 'Data Analysis', 'Communication'],
        category: 'Product',
        description: 'Own a product feature from ideation to launch.',
        responsibilities: [
            'Define product requirements',
            'Conduct user research',
            'Work with engineering teams',
            'Track product metrics'
        ],
        requirements: [
            'MBA or B.Tech student',
            'Structured thinking',
            'Interest in e-commerce',
            'Strong analytical skills'
        ],
        applyUrl: 'https://flipkart.com/careers',
        postedDate: '2025-01-18'
    },
    {
        id: '4',
        title: 'UI/UX Design Intern',
        company: 'Swiggy',
        location: 'Remote',
        type: 'Remote',
        duration: '3 months',
        stipend: '₹25,000/month',
        skills: ['Figma', 'User Research', 'Prototyping', 'Design Thinking'],
        category: 'Design',
        description: 'Design intuitive user experiences for millions of users.',
        responsibilities: [
            'Create wireframes and prototypes',
            'Conduct user testing',
            'Design UI components',
            'Collaborate with developers'
        ],
        requirements: [
            'Portfolio of design work',
            'Proficiency in Figma',
            'Understanding of UX principles',
            'Design degree preferred'
        ],
        applyUrl: 'https://swiggy.com/careers',
        postedDate: '2025-01-22'
    },
    {
        id: '5',
        title: 'Marketing Intern',
        company: 'Myntra',
        location: 'Bangalore',
        type: 'On-site',
        duration: '3 months',
        stipend: '₹20,000/month',
        skills: ['Digital Marketing', 'Content Writing', 'Social Media', 'Analytics'],
        category: 'Marketing',
        description: 'Drive marketing campaigns for India\'s largest fashion platform.',
        responsibilities: [
            'Create marketing content',
            'Manage social media',
            'Analyze campaign performance',
            'Coordinate with brand partners'
        ],
        requirements: [
            'MBA/BBA in Marketing',
            'Creative mindset',
            'Knowledge of social platforms',
            'Written communication skills'
        ],
        applyUrl: 'https://myntra.com/careers',
        postedDate: '2025-01-19'
    },
    {
        id: '6',
        title: 'Finance Intern',
        company: 'Goldman Sachs',
        location: 'Bangalore',
        type: 'On-site',
        duration: '2 months',
        stipend: '₹80,000/month',
        skills: ['Financial Modeling', 'Excel', 'Valuation', 'Accounting'],
        category: 'Finance',
        description: 'Work alongside investment bankers on live deals.',
        responsibilities: [
            'Build financial models',
            'Prepare pitch decks',
            'Conduct market research',
            'Support deal execution'
        ],
        requirements: [
            'MBA Finance or CA',
            'Strong Excel skills',
            'Knowledge of valuation',
            'High attention to detail'
        ],
        applyUrl: 'https://goldmansachs.com/careers',
        postedDate: '2025-01-10',
        featured: true
    },
    {
        id: '7',
        title: 'Content Writing Intern',
        company: 'Unacademy',
        location: 'Remote',
        type: 'Remote',
        duration: '3 months',
        stipend: '₹15,000/month',
        skills: ['Writing', 'Research', 'SEO', 'Editing'],
        category: 'Content',
        description: 'Create educational content for millions of learners.',
        responsibilities: [
            'Write educational articles',
            'Create social media content',
            'Research trending topics',
            'Edit and proofread content'
        ],
        requirements: [
            'Excellent writing skills',
            'Knowledge of SEO',
            'Interest in education',
            'Any graduate'
        ],
        applyUrl: 'https://unacademy.com/careers',
        postedDate: '2025-01-25'
    },
    {
        id: '8',
        title: 'Android Development Intern',
        company: 'PhonePe',
        location: 'Bangalore',
        type: 'Hybrid',
        duration: '6 months',
        stipend: '₹50,000/month',
        skills: ['Kotlin', 'Android', 'Java', 'REST APIs'],
        category: 'Technology',
        description: 'Build features for India\'s leading UPI app.',
        responsibilities: [
            'Develop Android features',
            'Write unit tests',
            'Optimize app performance',
            'Work on payment flows'
        ],
        requirements: [
            'B.Tech in CS/IT',
            'Experience with Android',
            'Knowledge of Kotlin',
            'Published app on Play Store'
        ],
        applyUrl: 'https://phonepe.com/careers',
        postedDate: '2025-01-17'
    },
    {
        id: '9',
        title: 'HR Intern',
        company: 'Infosys',
        location: 'Pune',
        type: 'On-site',
        duration: '2 months',
        stipend: '₹15,000/month',
        skills: ['Recruitment', 'MS Office', 'Communication', 'Organization'],
        category: 'HR',
        description: 'Support hiring and employee engagement activities.',
        responsibilities: [
            'Screen resumes',
            'Coordinate interviews',
            'Maintain HR records',
            'Assist in onboarding'
        ],
        requirements: [
            'MBA HR or equivalent',
            'Good interpersonal skills',
            'Attention to detail',
            'MS Office proficiency'
        ],
        applyUrl: 'https://infosys.com/careers',
        postedDate: '2025-01-21'
    },
    {
        id: '10',
        title: 'Research Intern',
        company: 'ISRO',
        location: 'Bangalore',
        type: 'On-site',
        duration: '3 months',
        stipend: '₹25,000/month',
        skills: ['Research', 'MATLAB', 'Technical Writing', 'Problem Solving'],
        category: 'Research',
        description: 'Contribute to cutting-edge space research projects.',
        responsibilities: [
            'Conduct experiments',
            'Analyze research data',
            'Write research papers',
            'Present findings'
        ],
        requirements: [
            'M.Tech/PhD student',
            'Strong academic record',
            'Research experience',
            'Relevant technical skills'
        ],
        applyUrl: 'https://isro.gov.in',
        postedDate: '2025-01-05',
        featured: true
    },
    {
        id: '11',
        title: 'Cloud Engineering Intern',
        company: 'Microsoft',
        location: 'Hyderabad',
        type: 'Hybrid',
        duration: '4 months',
        stipend: '₹75,000/month',
        skills: ['Azure', 'Linux', 'Docker', 'Python'],
        category: 'Technology',
        description: 'Work on Azure cloud infrastructure and services.',
        responsibilities: [
            'Deploy cloud solutions',
            'Automate infrastructure',
            'Monitor cloud services',
            'Troubleshoot issues'
        ],
        requirements: [
            'Cloud certification preferred',
            'Linux experience',
            'Scripting skills',
            'B.Tech in CS/IT'
        ],
        applyUrl: 'https://careers.microsoft.com',
        postedDate: '2025-01-12',
        featured: true
    },
    {
        id: '12',
        title: 'Legal Intern',
        company: 'Cyril Amarchand Mangaldas',
        location: 'Mumbai',
        type: 'On-site',
        duration: '2 months',
        stipend: '₹30,000/month',
        skills: ['Legal Research', 'Drafting', 'Corporate Law', 'Due Diligence'],
        category: 'Legal',
        description: 'Work on corporate transactions with leading lawyers.',
        responsibilities: [
            'Legal research',
            'Draft contracts',
            'Due diligence',
            'Client coordination'
        ],
        requirements: [
            'Law student (3rd year+)',
            'Good academic record',
            'Legal writing skills',
            'Attention to detail'
        ],
        applyUrl: 'https://cyrilshroff.com/careers',
        postedDate: '2025-01-14'
    }
];

export const internshipCategories = [
    { name: 'Technology', count: 4, color: 'violet' },
    { name: 'Data Science', count: 1, color: 'blue' },
    { name: 'Product', count: 1, color: 'indigo' },
    { name: 'Design', count: 1, color: 'pink' },
    { name: 'Marketing', count: 1, color: 'orange' },
    { name: 'Finance', count: 1, color: 'emerald' },
    { name: 'Content', count: 1, color: 'amber' },
    { name: 'HR', count: 1, color: 'cyan' },
    { name: 'Research', count: 1, color: 'rose' },
    { name: 'Legal', count: 1, color: 'slate' }
];

export const internshipPlatforms = [
    { name: 'Internshala', url: 'https://internshala.com', type: 'Generalist' },
    { name: 'LinkedIn', url: 'https://linkedin.com/jobs', type: 'Professional' },
    { name: 'AngelList', url: 'https://angel.co', type: 'Startups' },
    { name: 'Unstop', url: 'https://unstop.com', type: 'Competitions' },
    { name: 'Letsintern', url: 'https://letsintern.com', type: 'Generalist' },
    { name: 'AIESEC', url: 'https://aiesec.org', type: 'International' }
];
