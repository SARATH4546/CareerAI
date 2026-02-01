// Comprehensive Streams Data for 10th Class Students

export interface StreamData {
    id: string;
    name: string;
    fullName: string;
    description: string;
    subjects: string[];
    pros: string[];
    cons: string[];
    careerPaths: {
        title: string;
        description: string;
        avgSalary: string;
        topCompanies: string[];
    }[];
    entranceExams: string[];
    topColleges: string[];
    suitableFor: string[];
    notSuitableFor: string[];
    futureScope: string;
    difficulty: 'Easy' | 'Moderate' | 'Hard';
    jobProspects: 'High' | 'Medium' | 'Low';
}

export const streamsData: StreamData[] = [
    {
        id: 'mpc',
        name: 'MPC',
        fullName: 'Mathematics, Physics, Chemistry',
        description: 'MPC is the most popular science stream for students aspiring to become engineers, scientists, or pursue careers in technology. It opens doors to prestigious institutions like IITs, NITs, and top private engineering colleges.',
        subjects: [
            'Mathematics',
            'Physics',
            'Chemistry',
            'English',
            'Second Language (Hindi/Telugu/etc.)'
        ],
        pros: [
            'Highest number of career options after 12th',
            'Eligibility for top engineering colleges (IITs, NITs, IIITs)',
            'Can switch to pure sciences, commerce, or even arts later',
            'High-paying job opportunities in IT, Engineering, Research',
            'Strong foundation for competitive exams like JEE, GATE, CAT',
            'Global recognition and opportunities for higher studies abroad'
        ],
        cons: [
            'Highly competitive and stressful',
            'Requires consistent hard work and practice',
            'Expensive coaching often needed for JEE preparation',
            'Limited scope if not interested in technical fields',
            'Heavy workload during 11th and 12th'
        ],
        careerPaths: [
            {
                title: 'Software Engineer',
                description: 'Design, develop, and maintain software applications',
                avgSalary: '₹6-25 LPA',
                topCompanies: ['Google', 'Microsoft', 'Amazon', 'Infosys', 'TCS']
            },
            {
                title: 'Data Scientist',
                description: 'Analyze complex data to help organizations make decisions',
                avgSalary: '₹8-30 LPA',
                topCompanies: ['Amazon', 'Flipkart', 'IBM', 'Mu Sigma', 'Fractal']
            },
            {
                title: 'Mechanical Engineer',
                description: 'Design and manufacture mechanical systems and devices',
                avgSalary: '₹4-15 LPA',
                topCompanies: ['L&T', 'Tata Motors', 'Maruti Suzuki', 'BHEL', 'Mahindra']
            },
            {
                title: 'Civil Engineer',
                description: 'Design and supervise construction of infrastructure',
                avgSalary: '₹4-12 LPA',
                topCompanies: ['L&T', 'DLF', 'Shapoorji', 'Gammon India', 'IRB']
            },
            {
                title: 'Aerospace Engineer',
                description: 'Design aircraft, spacecraft, satellites, and missiles',
                avgSalary: '₹6-20 LPA',
                topCompanies: ['ISRO', 'HAL', 'DRDO', 'Boeing', 'Airbus']
            },
            {
                title: 'Research Scientist',
                description: 'Conduct research in physics, chemistry, or mathematics',
                avgSalary: '₹5-15 LPA',
                topCompanies: ['ISRO', 'BARC', 'DRDO', 'TIFR', 'IISc']
            }
        ],
        entranceExams: [
            'JEE Main',
            'JEE Advanced',
            'BITSAT',
            'VITEEE',
            'SRMJEEE',
            'COMEDK',
            'MHT CET',
            'WBJEE',
            'KCET',
            'AP EAMCET',
            'TS EAMCET'
        ],
        topColleges: [
            'IIT Bombay',
            'IIT Delhi',
            'IIT Madras',
            'IIT Kanpur',
            'IIT Kharagpur',
            'NIT Trichy',
            'NIT Warangal',
            'BITS Pilani',
            'VIT Vellore',
            'SRM Chennai'
        ],
        suitableFor: [
            'Students with strong aptitude in mathematics',
            'Those interested in technology and innovation',
            'Aspiring engineers and scientists',
            'Students who enjoy problem-solving',
            'Those aiming for IITs, NITs, or top private colleges'
        ],
        notSuitableFor: [
            'Students uncomfortable with mathematics',
            'Those not interested in technical subjects',
            'Students preferring creative or artistic careers',
            'Those who find physics and chemistry difficult'
        ],
        futureScope: 'Technology is evolving rapidly with AI, ML, IoT, and automation. MPC graduates are in high demand globally. Emerging fields like quantum computing, renewable energy, and space technology offer exciting opportunities.',
        difficulty: 'Hard',
        jobProspects: 'High'
    },
    {
        id: 'bipc',
        name: 'BiPC',
        fullName: 'Biology, Physics, Chemistry',
        description: 'BiPC is the gateway to medical and healthcare careers. Students aspiring to become doctors, pharmacists, biotechnologists, or work in life sciences choose this stream.',
        subjects: [
            'Biology',
            'Physics',
            'Chemistry',
            'English',
            'Second Language'
        ],
        pros: [
            'Direct path to becoming a doctor or healthcare professional',
            'High respect and job security in medical field',
            'Multiple career options: MBBS, BDS, Pharmacy, Nursing, Biotech',
            'Opportunity to serve humanity and save lives',
            'Good earning potential after establishing practice',
            'Growing demand for healthcare professionals globally'
        ],
        cons: [
            'Extremely competitive (NEET has millions of aspirants)',
            'Long education duration (MBBS is 5.5 years + residency)',
            'High education costs, especially in private medical colleges',
            'Stressful and demanding profession',
            'Limited options if NEET is not cleared'
        ],
        careerPaths: [
            {
                title: 'Doctor (MBBS)',
                description: 'Diagnose and treat patients in hospitals or private practice',
                avgSalary: '₹8-50 LPA',
                topCompanies: ['Apollo', 'Fortis', 'AIIMS', 'Max Healthcare', 'Manipal']
            },
            {
                title: 'Dentist (BDS)',
                description: 'Specialize in oral health and dental treatments',
                avgSalary: '₹4-20 LPA',
                topCompanies: ['Dental clinics', 'Hospitals', 'Private practice']
            },
            {
                title: 'Pharmacist',
                description: 'Dispense medications and provide drug information',
                avgSalary: '₹3-10 LPA',
                topCompanies: ['Sun Pharma', 'Cipla', 'Dr. Reddy\'s', 'Lupin', 'Apollo Pharmacy']
            },
            {
                title: 'Biotechnologist',
                description: 'Apply biology to develop products and technologies',
                avgSalary: '₹4-15 LPA',
                topCompanies: ['Biocon', 'Serum Institute', 'Bharat Biotech', 'Syngene']
            },
            {
                title: 'Veterinarian',
                description: 'Treat and care for animals',
                avgSalary: '₹4-12 LPA',
                topCompanies: ['Government hospitals', 'Private clinics', 'NGOs']
            },
            {
                title: 'Medical Researcher',
                description: 'Conduct research to advance medical science',
                avgSalary: '₹5-20 LPA',
                topCompanies: ['ICMR', 'CSIR', 'Pharma companies', 'Research institutes']
            }
        ],
        entranceExams: [
            'NEET UG',
            'AIIMS (now merged with NEET)',
            'JIPMER (now merged with NEET)',
            'State medical entrance exams',
            'NEET PG (for post-graduation)'
        ],
        topColleges: [
            'AIIMS Delhi',
            'CMC Vellore',
            'AFMC Pune',
            'Maulana Azad Medical College',
            'Grant Medical College Mumbai',
            'JIPMER Puducherry',
            'KEM Hospital Mumbai',
            'Manipal College of Medical Sciences',
            'Kasturba Medical College',
            'St. John\'s Medical College'
        ],
        suitableFor: [
            'Students passionate about healthcare and medicine',
            'Those who want to help people and save lives',
            'Students with strong memory and analytical skills',
            'Those interested in biology and life sciences',
            'Aspiring doctors, nurses, or pharmacists'
        ],
        notSuitableFor: [
            'Students uncomfortable with biology or blood',
            'Those not ready for long years of study',
            'Students who cannot handle high-pressure situations',
            'Those looking for quick career starts'
        ],
        futureScope: 'Healthcare is a recession-proof industry. With growing health awareness, medical tourism, and pandemic preparedness, demand for medical professionals will always remain high. Telemedicine and AI in healthcare are emerging opportunities.',
        difficulty: 'Hard',
        jobProspects: 'High'
    },
    {
        id: 'mec',
        name: 'MEC',
        fullName: 'Mathematics, Economics, Commerce',
        description: 'MEC combines the analytical power of mathematics with commerce and economics. It is ideal for students aspiring for careers in finance, banking, economics, or business analytics.',
        subjects: [
            'Mathematics',
            'Economics',
            'Commerce/Accountancy',
            'English',
            'Second Language'
        ],
        pros: [
            'Strong foundation for CA, CFA, MBA, and finance careers',
            'Can appear for both commerce and engineering entrance exams',
            'High demand in banking, finance, and consulting',
            'Good analytical and quantitative skills development',
            'Multiple career paths in private and government sectors',
            'Relatively less stressful than MPC/BiPC'
        ],
        cons: [
            'Limited to commerce and finance-related careers',
            'Cannot pursue medical or core engineering',
            'Requires strong mathematical aptitude',
            'Competition for top positions is still high'
        ],
        careerPaths: [
            {
                title: 'Chartered Accountant (CA)',
                description: 'Handle financial accounting, auditing, and taxation',
                avgSalary: '₹7-25 LPA',
                topCompanies: ['Deloitte', 'EY', 'KPMG', 'PwC', 'Big corporates']
            },
            {
                title: 'Investment Banker',
                description: 'Advise on mergers, acquisitions, and capital raising',
                avgSalary: '₹15-50 LPA',
                topCompanies: ['Goldman Sachs', 'JP Morgan', 'Morgan Stanley', 'ICICI Securities']
            },
            {
                title: 'Data Analyst',
                description: 'Analyze business data to drive decisions',
                avgSalary: '₹5-15 LPA',
                topCompanies: ['Amazon', 'Flipkart', 'Accenture', 'McKinsey']
            },
            {
                title: 'Economist',
                description: 'Study economic trends and policy impacts',
                avgSalary: '₹6-20 LPA',
                topCompanies: ['RBI', 'World Bank', 'IMF', 'Government', 'Think tanks']
            },
            {
                title: 'Business Analyst',
                description: 'Bridge gap between IT and business stakeholders',
                avgSalary: '₹6-18 LPA',
                topCompanies: ['TCS', 'Infosys', 'Cognizant', 'Deloitte']
            },
            {
                title: 'Financial Analyst',
                description: 'Analyze financial data for investment decisions',
                avgSalary: '₹5-15 LPA',
                topCompanies: ['HDFC', 'ICICI', 'Kotak', 'Mutual fund companies']
            }
        ],
        entranceExams: [
            'CA Foundation',
            'CUET',
            'DU JAT',
            'IPMAT',
            'NPAT',
            'SET',
            'Christ University Entrance'
        ],
        topColleges: [
            'Shri Ram College of Commerce (SRCC)',
            'Lady Shri Ram College',
            'St. Xavier\'s Mumbai',
            'Loyola College Chennai',
            'Christ University Bangalore',
            'Narsee Monjee College Mumbai',
            'St. Stephen\'s College Delhi',
            'Hindu College Delhi',
            'Presidency College Kolkata',
            'Symbiosis College Pune'
        ],
        suitableFor: [
            'Students with strong mathematical aptitude',
            'Those interested in finance and economics',
            'Aspiring CAs, bankers, or financial analysts',
            'Students who enjoy analytical problem-solving',
            'Those aiming for MBA in future'
        ],
        notSuitableFor: [
            'Students who dislike mathematics',
            'Those interested in science or medical fields',
            'Students preferring creative careers'
        ],
        futureScope: 'With India\'s growing economy, demand for finance professionals is increasing. Fintech, cryptocurrency, and digital banking are creating new opportunities. CA and MBA from top institutes guarantee excellent careers.',
        difficulty: 'Moderate',
        jobProspects: 'High'
    },
    {
        id: 'cec',
        name: 'CEC',
        fullName: 'Commerce, Economics, Civics',
        description: 'CEC is a commerce stream without mathematics. It is suitable for students interested in business, law, civil services, or general commerce careers without the complexity of math.',
        subjects: [
            'Commerce/Accountancy',
            'Economics',
            'Civics/Political Science',
            'English',
            'Second Language'
        ],
        pros: [
            'No mathematics pressure',
            'Good for civil services and law aspirants',
            'Can pursue B.Com, BBA, Law, and many other courses',
            'Foundation for UPSC, State PSC, and bank exams',
            'Less stressful compared to science streams',
            'Multiple government job opportunities'
        ],
        cons: [
            'Cannot appear for CA/CFA directly (math required)',
            'Limited options in quantitative finance',
            'Lower starting salaries in some fields',
            'May limit MBA specialization options'
        ],
        careerPaths: [
            {
                title: 'IAS/IPS Officer',
                description: 'Top administrative positions in government',
                avgSalary: '₹10-30 LPA + benefits',
                topCompanies: ['Government of India']
            },
            {
                title: 'Lawyer',
                description: 'Practice law in courts or corporate sector',
                avgSalary: '₹5-50 LPA',
                topCompanies: ['Law firms', 'Corporate legal teams', 'Courts']
            },
            {
                title: 'Bank PO',
                description: 'Manage banking operations and customer service',
                avgSalary: '₹5-12 LPA',
                topCompanies: ['SBI', 'HDFC', 'ICICI', 'PNB', 'Axis Bank']
            },
            {
                title: 'Company Secretary',
                description: 'Handle corporate governance and compliance',
                avgSalary: '₹5-15 LPA',
                topCompanies: ['Large corporations', 'Law firms']
            },
            {
                title: 'Journalist',
                description: 'Report news and create content for media',
                avgSalary: '₹3-15 LPA',
                topCompanies: ['Times of India', 'NDTV', 'Republic', 'The Hindu']
            },
            {
                title: 'HR Manager',
                description: 'Manage human resources and organizational culture',
                avgSalary: '₹4-15 LPA',
                topCompanies: ['TCS', 'Infosys', 'Reliance', 'HDFC']
            }
        ],
        entranceExams: [
            'CLAT',
            'AILET',
            'CUET',
            'DU JAT',
            'UPSC CSE',
            'Bank PO exams',
            'SSC exams'
        ],
        topColleges: [
            'National Law School Bangalore',
            'NALSAR Hyderabad',
            'NLU Delhi',
            'SRCC Delhi',
            'St. Xavier\'s Mumbai',
            'Christ University Bangalore',
            'Symbiosis Law School',
            'Faculty of Law, DU',
            'ILS Law College Pune',
            'Government Law College Mumbai'
        ],
        suitableFor: [
            'Students uncomfortable with mathematics',
            'Those aspiring for civil services (UPSC)',
            'Future lawyers and legal professionals',
            'Students interested in politics and governance',
            'Those aiming for banking and government jobs'
        ],
        notSuitableFor: [
            'Students wanting careers in finance/accounting',
            'Those interested in engineering or medicine',
            'Students aiming for quantitative careers'
        ],
        futureScope: 'Law is a respected profession with growing demand. Civil services offer job security and social impact. The legal and governance sectors in India are expanding with economic growth.',
        difficulty: 'Easy',
        jobProspects: 'Medium'
    },
    {
        id: 'arts',
        name: 'Arts/Humanities',
        fullName: 'Arts & Humanities',
        description: 'Arts stream offers diverse subjects like History, Geography, Psychology, Sociology, and languages. It is ideal for students interested in civil services, journalism, social work, or creative fields.',
        subjects: [
            'History',
            'Geography',
            'Political Science',
            'Psychology/Sociology',
            'English',
            'Second Language'
        ],
        pros: [
            'Most flexible stream with diverse career options',
            'Best for UPSC and civil services preparation',
            'Less academic pressure compared to science',
            'Develops critical thinking and communication skills',
            'Gateway to creative and social careers',
            'Can pursue law, journalism, psychology, and more'
        ],
        cons: [
            'Lower starting salaries in many fields',
            'Limited technical job opportunities',
            'Often undervalued in Indian society',
            'May require additional professional courses'
        ],
        careerPaths: [
            {
                title: 'Civil Services Officer',
                description: 'IAS, IPS, IFS - top administrative positions',
                avgSalary: '₹10-30 LPA + benefits',
                topCompanies: ['Government of India']
            },
            {
                title: 'Psychologist',
                description: 'Help people with mental health and counseling',
                avgSalary: '₹4-15 LPA',
                topCompanies: ['Hospitals', 'Schools', 'Private practice', 'Corporate']
            },
            {
                title: 'Content Writer',
                description: 'Create content for digital and print media',
                avgSalary: '₹3-12 LPA',
                topCompanies: ['Media houses', 'Agencies', 'Tech companies', 'Startups']
            },
            {
                title: 'Social Worker',
                description: 'Work for social causes and community development',
                avgSalary: '₹3-10 LPA',
                topCompanies: ['NGOs', 'Government', 'UN agencies']
            },
            {
                title: 'Archaeologist',
                description: 'Study human history through excavations',
                avgSalary: '₹4-12 LPA',
                topCompanies: ['ASI', 'Museums', 'Universities', 'Research institutes']
            },
            {
                title: 'Teacher/Professor',
                description: 'Teach in schools, colleges, or universities',
                avgSalary: '₹4-15 LPA',
                topCompanies: ['Schools', 'Colleges', 'Coaching institutes']
            }
        ],
        entranceExams: [
            'CUET',
            'UPSC CSE',
            'State PSC exams',
            'CLAT',
            'Mass Communication entrance',
            'JNU entrance',
            'DU entrance'
        ],
        topColleges: [
            'St. Stephen\'s College Delhi',
            'Lady Shri Ram College Delhi',
            'Hindu College Delhi',
            'Presidency College Kolkata',
            'Loyola College Chennai',
            'Fergusson College Pune',
            'Christ University Bangalore',
            'Miranda House Delhi',
            'JNU Delhi',
            'Jawaharlal Nehru University'
        ],
        suitableFor: [
            'Students interested in humanities and social sciences',
            'Aspiring civil servants (UPSC)',
            'Creative minds interested in writing and arts',
            'Those who want to understand society and culture',
            'Students aiming for teaching or research careers'
        ],
        notSuitableFor: [
            'Students interested in technical careers',
            'Those seeking high-paying jobs immediately after graduation',
            'Students not interested in reading and writing'
        ],
        futureScope: 'With growing awareness about mental health, social issues, and governance, arts graduates are finding more opportunities. Digital content creation, UX research, and policy-making are emerging fields.',
        difficulty: 'Easy',
        jobProspects: 'Medium'
    },
    {
        id: 'diploma',
        name: 'Diploma/ITI',
        fullName: 'Diploma in Engineering / ITI Courses',
        description: 'Diploma and ITI courses offer practical, skill-based education for students who want to start working early. These courses provide direct entry into the workforce or lateral entry into engineering degrees.',
        subjects: [
            'Trade-specific subjects',
            'Workshop Practice',
            'Engineering Drawing',
            'Mathematics',
            'Computer Fundamentals'
        ],
        pros: [
            'Shorter duration (2-3 years)',
            'Lower education costs',
            'Can start earning early',
            'Practical, hands-on learning',
            'Option for lateral entry to engineering',
            'High demand for skilled technicians'
        ],
        cons: [
            'Lower salary compared to degree holders',
            'Limited career growth without higher education',
            'May face social stigma in some areas',
            'Fewer opportunities for managerial roles'
        ],
        careerPaths: [
            {
                title: 'Junior Engineer',
                description: 'Technical work in government and private sector',
                avgSalary: '₹3-8 LPA',
                topCompanies: ['Railways', 'PWD', 'BSNL', 'State electricity boards']
            },
            {
                title: 'Electrician',
                description: 'Install and maintain electrical systems',
                avgSalary: '₹2-6 LPA',
                topCompanies: ['Construction companies', 'Self-employment']
            },
            {
                title: 'Mechanic',
                description: 'Repair and maintain vehicles and machinery',
                avgSalary: '₹2-6 LPA',
                topCompanies: ['Automobile companies', 'Service centers']
            },
            {
                title: 'Computer Operator',
                description: 'Handle computer operations and data entry',
                avgSalary: '₹2-4 LPA',
                topCompanies: ['Government offices', 'Private companies']
            },
            {
                title: 'Technician',
                description: 'Technical support in various industries',
                avgSalary: '₹2-5 LPA',
                topCompanies: ['Manufacturing companies', 'Service sector']
            }
        ],
        entranceExams: [
            'State Polytechnic Entrance',
            'ITI CTS Admission',
            'NCVT ITI',
            'State ITI Admission'
        ],
        topColleges: [
            'Government Polytechnic Colleges',
            'ITI Institutes',
            'Private Polytechnics',
            'NSIC Technical Services'
        ],
        suitableFor: [
            'Students who prefer practical learning over theory',
            'Those from economically weaker backgrounds',
            'Students who want to start earning early',
            'Those interested in trade-specific skills',
            'Students planning lateral entry to engineering'
        ],
        notSuitableFor: [
            'Students aiming for top corporate jobs',
            'Those wanting research or academic careers',
            'Students who can afford longer education'
        ],
        futureScope: 'Skill India initiative is creating more opportunities for diploma and ITI holders. With hands-on experience, many move to supervisory roles or start their own businesses.',
        difficulty: 'Easy',
        jobProspects: 'Medium'
    }
];

// Stream comparison data
export const streamComparison = {
    headers: ['Aspect', 'MPC', 'BiPC', 'MEC', 'CEC', 'Arts', 'Diploma'],
    rows: [
        ['Difficulty', 'Very High', 'Very High', 'High', 'Moderate', 'Moderate', 'Low'],
        ['Duration', '2 years + 4 years', '2 years + 5.5 years', '2 years + 3 years', '2 years + 3 years', '2 years + 3 years', '3 years'],
        ['Top Exam', 'JEE', 'NEET', 'CA/CAT', 'CLAT/UPSC', 'UPSC', 'Polytechnic'],
        ['Avg Salary', '₹6-25 LPA', '₹8-50 LPA', '₹7-25 LPA', '₹5-15 LPA', '₹4-15 LPA', '₹3-8 LPA'],
        ['Job Security', 'High', 'Very High', 'High', 'High', 'Moderate', 'Moderate'],
        ['Competition', 'Very High', 'Extreme', 'High', 'Moderate', 'Moderate', 'Low'],
    ]
};
