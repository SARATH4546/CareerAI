// Government Jobs Database for India

export interface GovJobData {
    id: string;
    name: string;
    department: string;
    ministry?: string;
    category: 'GROUP_A' | 'GROUP_B' | 'GROUP_C' | 'PSU' | 'DEFENCE' | 'BANKING' | 'RAILWAY' | 'TEACHING';
    description: string;
    eligibility: {
        qualification: string;
        minAge: number;
        maxAge: number;
        ageRelaxation: { category: string; years: number }[];
        physicalRequirements?: string;
    };
    salary: {
        payLevel: string;
        basicPay: string;
        grossSalary: string;
        inHand: string;
        allowances: { name: string; amount: string }[];
    };
    exams: string[];
    selectionProcess: string[];
    jobProfile: string;
    perks: string[];
    careerGrowth: string[];
    postings: string;
    workLife: string;
    difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Very Hard';
}

export const govJobsData: GovJobData[] = [
    {
        id: 'ias',
        name: 'IAS (Indian Administrative Service)',
        department: 'Various Departments',
        ministry: 'Department of Personnel and Training',
        category: 'GROUP_A',
        description: 'The most prestigious civil service in India. IAS officers are the backbone of Indian administration, responsible for policy making, implementation, and governance at district, state, and central levels.',
        eligibility: {
            qualification: 'Any Graduate from recognized university',
            minAge: 21,
            maxAge: 32,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 },
                { category: 'PwBD', years: 10 }
            ]
        },
        salary: {
            payLevel: 'Level 10-17',
            basicPay: '₹56,100 - ₹2,50,000',
            grossSalary: '₹80,000 - ₹3,00,000',
            inHand: '₹70,000 - ₹2,50,000',
            allowances: [
                { name: 'DA', amount: '42% of Basic' },
                { name: 'HRA', amount: '24% of Basic' },
                { name: 'TA', amount: 'As per posting' },
                { name: 'Official Vehicle', amount: 'Provided' },
                { name: 'Residence', amount: 'Provided' }
            ]
        },
        exams: ['UPSC CSE Prelims', 'UPSC CSE Mains', 'UPSC Interview'],
        selectionProcess: ['Prelims (Qualifying)', 'Mains (Written)', 'Personality Test (Interview)'],
        jobProfile: 'District Collector, SDM, Secretary, Cabinet Secretary. Responsible for law & order, revenue collection, development programs, and overall administration.',
        perks: ['Government housing', 'Official vehicle', 'Security', 'Medical facilities', 'Pension', 'Foreign postings'],
        careerGrowth: ['SDM → Collector → Divisional Commissioner → Principal Secretary → Chief Secretary → Cabinet Secretary'],
        postings: 'All over India - District, State, and Central Government',
        workLife: 'Demanding with long hours, but high job satisfaction. Transfers every 2-3 years.',
        difficulty: 'Very Hard'
    },
    {
        id: 'ips',
        name: 'IPS (Indian Police Service)',
        department: 'Police Department',
        ministry: 'Ministry of Home Affairs',
        category: 'GROUP_A',
        description: 'Elite police service responsible for maintaining law and order, crime investigation, and national security. IPS officers lead police forces across India.',
        eligibility: {
            qualification: 'Any Graduate',
            minAge: 21,
            maxAge: 32,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ],
            physicalRequirements: 'Height: 165cm (M), 150cm (F); Chest: 84cm (M)'
        },
        salary: {
            payLevel: 'Level 10-16',
            basicPay: '₹56,100 - ₹2,25,000',
            grossSalary: '₹75,000 - ₹2,80,000',
            inHand: '₹65,000 - ₹2,30,000',
            allowances: [
                { name: 'DA', amount: '42% of Basic' },
                { name: 'HRA', amount: '24% of Basic' },
                { name: 'Risk Allowance', amount: 'Applicable' },
                { name: 'Official Vehicle', amount: 'Provided' }
            ]
        },
        exams: ['UPSC CSE Prelims', 'UPSC CSE Mains', 'UPSC Interview', 'Physical Test'],
        selectionProcess: ['Prelims', 'Mains', 'Interview', 'Physical & Medical Test'],
        jobProfile: 'SP, DIG, IG, DGP. Responsible for law enforcement, crime investigation, VIP security, and maintaining public order.',
        perks: ['Government housing', 'Official vehicle with driver', 'Armed guards', 'Medical facilities', 'Pension'],
        careerGrowth: ['ASP → SP → DIG → IG → ADG → DGP'],
        postings: 'District, State, Central agencies (CBI, IB, RAW)',
        workLife: 'Very demanding, 24x7 on duty. High risk but high respect.',
        difficulty: 'Very Hard'
    },
    {
        id: 'sbi-po',
        name: 'SBI PO (Probationary Officer)',
        department: 'State Bank of India',
        category: 'BANKING',
        description: 'Entry-level officer position in India\'s largest public sector bank. Excellent career growth and job security.',
        eligibility: {
            qualification: 'Any Graduate',
            minAge: 21,
            maxAge: 30,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'JMGS-I',
            basicPay: '₹36,000 - ₹63,840',
            grossSalary: '₹52,000 - ₹85,000',
            inHand: '₹45,000 - ₹75,000',
            allowances: [
                { name: 'DA', amount: 'As per CPI' },
                { name: 'HRA', amount: '7-9% of Basic' },
                { name: 'Special Pay', amount: 'Applicable' },
                { name: 'Medical Insurance', amount: 'Provided' }
            ]
        },
        exams: ['SBI PO Prelims', 'SBI PO Mains', 'Group Discussion', 'Interview'],
        selectionProcess: ['Prelims', 'Mains', 'GD & Interview'],
        jobProfile: 'Branch operations, customer service, loans processing, and gradual promotion to managerial roles.',
        perks: ['Job security', 'Pension (NPS)', 'Medical cover', 'Housing loan at low interest', 'Provident Fund'],
        careerGrowth: ['PO → Manager → Senior Manager → Chief Manager → AGM → DGM → GM → CGM → DMD → MD'],
        postings: 'Metro cities initially, then across India',
        workLife: 'Standard banking hours (10-5), manageable work pressure.',
        difficulty: 'Moderate'
    },
    {
        id: 'ibps-po',
        name: 'IBPS PO (Probationary Officer)',
        department: 'Public Sector Banks',
        category: 'BANKING',
        description: 'Entry into 11 public sector banks (excluding SBI) through common recruitment process.',
        eligibility: {
            qualification: 'Any Graduate',
            minAge: 20,
            maxAge: 30,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'JMGS-I',
            basicPay: '₹36,000 - ₹63,840',
            grossSalary: '₹50,000 - ₹80,000',
            inHand: '₹42,000 - ₹70,000',
            allowances: [
                { name: 'DA', amount: 'As per CPI' },
                { name: 'HRA', amount: '7-9% of Basic' },
                { name: 'CCA', amount: 'City based' }
            ]
        },
        exams: ['IBPS PO Prelims', 'IBPS PO Mains', 'Interview'],
        selectionProcess: ['Prelims', 'Mains', 'Interview'],
        jobProfile: 'Similar to SBI PO - branch banking, loans, customer service.',
        perks: ['Job security', 'NPS', 'Medical cover', 'Loan benefits', 'LTC'],
        careerGrowth: ['PO → Manager → Senior Manager → Chief Manager → AGM → DGM → GM'],
        postings: 'As per bank allocation',
        workLife: 'Standard banking hours with occasional extended hours.',
        difficulty: 'Moderate'
    },
    {
        id: 'ssc-cgl',
        name: 'SSC CGL Posts',
        department: 'Various Ministries',
        category: 'GROUP_B',
        description: 'Combined Graduate Level exam for recruitment to various posts like Inspector, Auditor, Tax Assistant, etc.',
        eligibility: {
            qualification: 'Any Graduate',
            minAge: 18,
            maxAge: 32,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'Level 4-8',
            basicPay: '₹25,500 - ₹81,100',
            grossSalary: '₹35,000 - ₹95,000',
            inHand: '₹30,000 - ₹80,000',
            allowances: [
                { name: 'DA', amount: '42% of Basic' },
                { name: 'HRA', amount: 'As per city' },
                { name: 'TA', amount: 'Applicable' }
            ]
        },
        exams: ['SSC CGL Tier 1', 'SSC CGL Tier 2', 'SSC CGL Tier 3'],
        selectionProcess: ['Tier 1 (CBT)', 'Tier 2 (CBT)', 'Tier 3 (Descriptive)'],
        jobProfile: 'Varies by post - Inspector (Central Excise/Income Tax), Auditor (CAG), Statistical Investigator, etc.',
        perks: ['Job security', 'Pension (NPS)', 'Medical facilities', 'Government quarters'],
        careerGrowth: ['Depends on specific post and department'],
        postings: 'Pan India - depends on department',
        workLife: 'Standard government hours (9:30-6). Field work for some posts.',
        difficulty: 'Moderate'
    },
    {
        id: 'railway-ntpc',
        name: 'Railway NTPC Posts',
        department: 'Indian Railways',
        category: 'RAILWAY',
        description: 'Non-Technical Popular Categories posts in Indian Railways including Station Master, Commercial Apprentice, Goods Guard, etc.',
        eligibility: {
            qualification: 'Graduate / 12th Pass (varies by post)',
            minAge: 18,
            maxAge: 33,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'Level 2-6',
            basicPay: '₹19,900 - ₹63,200',
            grossSalary: '₹25,000 - ₹75,000',
            inHand: '₹22,000 - ₹65,000',
            allowances: [
                { name: 'DA', amount: '42% of Basic' },
                { name: 'HRA', amount: 'As per city' },
                { name: 'Running Allowance', amount: 'For some posts' },
                { name: 'Free Rail Pass', amount: 'Provided' }
            ]
        },
        exams: ['RRB NTPC CBT-1', 'RRB NTPC CBT-2', 'Typing Test (for some posts)'],
        selectionProcess: ['CBT-1', 'CBT-2', 'Skill Test (if applicable)'],
        jobProfile: 'Station Master, Goods Guard, Commercial Apprentice, Senior Clerk, Junior Accounts Assistant.',
        perks: ['Free rail travel', 'Quarters', 'Medical facilities', 'Pension', 'Education allowance'],
        careerGrowth: ['Group C → Group B → Group A (through exams)'],
        postings: 'Railway zones across India',
        workLife: 'Shift duty for operational posts. Office hours for clerical posts.',
        difficulty: 'Moderate'
    },
    {
        id: 'indian-army',
        name: 'Indian Army Officer',
        department: 'Indian Army',
        ministry: 'Ministry of Defence',
        category: 'DEFENCE',
        description: 'Join the prestigious Indian Army as a commissioned officer through various entry schemes.',
        eligibility: {
            qualification: 'Graduate (10+2 for NDA)',
            minAge: 19,
            maxAge: 25,
            ageRelaxation: [],
            physicalRequirements: 'Height: 157.5cm (M); Weight: As per height; Good eyesight'
        },
        salary: {
            payLevel: 'Level 10-18',
            basicPay: '₹56,100 - ₹2,50,000',
            grossSalary: '₹75,000 - ₹3,00,000',
            inHand: '₹65,000 - ₹2,50,000',
            allowances: [
                { name: 'Military Service Pay', amount: '₹15,500' },
                { name: 'DA', amount: '42% of Basic' },
                { name: 'Flying Allowance', amount: 'For pilots' },
                { name: 'Field Area Allowance', amount: 'For field postings' }
            ]
        },
        exams: ['NDA', 'CDS', 'SSB Interview'],
        selectionProcess: ['Written Exam', 'SSB Interview (5 days)', 'Medical Examination'],
        jobProfile: 'Combat operations, training, administration, intelligence, and leadership roles.',
        perks: ['Accommodation', 'Mess facilities', 'Canteen', 'Medical', 'Education for children', 'Pension'],
        careerGrowth: ['Lieutenant → Captain → Major → Lt. Colonel → Colonel → Brigadier → Major General → Lt. General → General'],
        postings: 'Pan India including borders and field areas',
        workLife: 'Highly disciplined. 24x7 commitment. High respect and adventure.',
        difficulty: 'Hard'
    },
    {
        id: 'isro-scientist',
        name: 'ISRO Scientist/Engineer',
        department: 'ISRO',
        category: 'PSU',
        description: 'Work on India\'s prestigious space program at ISRO - satellites, rockets, space research.',
        eligibility: {
            qualification: 'B.E./B.Tech/M.Sc in relevant field',
            minAge: 18,
            maxAge: 35,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'Level 10-16',
            basicPay: '₹56,100 - ₹2,08,700',
            grossSalary: '₹80,000 - ₹2,50,000',
            inHand: '₹70,000 - ₹2,00,000',
            allowances: [
                { name: 'DA', amount: '42% of Basic' },
                { name: 'HRA', amount: 'As per city' },
                { name: 'Professional Update Allowance', amount: '₹22,500/year' },
                { name: 'Children Education Allowance', amount: 'Applicable' }
            ]
        },
        exams: ['ISRO Written Test', 'Interview'],
        selectionProcess: ['Written Test', 'Interview'],
        jobProfile: 'Satellite design, rocket propulsion, space research, mission planning, ground systems.',
        perks: ['Job security', 'Research opportunities', 'Work on cutting-edge technology', 'Housing', 'Medical'],
        careerGrowth: ['Scientist/Engineer SC → SD → SE → SF → SG → H → Outstanding Scientist → Distinguished Scientist'],
        postings: 'ISRO centers - Bangalore, Thiruvananthapuram, Sriharikota, Ahmedabad',
        workLife: 'Research environment. Mission periods can be demanding.',
        difficulty: 'Hard'
    },
    {
        id: 'upsc-ese',
        name: 'UPSC ESE (Engineering Services)',
        department: 'Various Technical Departments',
        category: 'GROUP_A',
        description: 'Recruitment to Group A engineering posts in government departments like Railways, CPWD, CWC, etc.',
        eligibility: {
            qualification: 'B.E./B.Tech in relevant branch',
            minAge: 21,
            maxAge: 30,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'Level 10-14',
            basicPay: '₹56,100 - ₹1,77,500',
            grossSalary: '₹80,000 - ₹2,20,000',
            inHand: '₹70,000 - ₹1,80,000',
            allowances: [
                { name: 'DA', amount: '42% of Basic' },
                { name: 'HRA', amount: 'As per city' },
                { name: 'TA', amount: 'Applicable' }
            ]
        },
        exams: ['ESE Prelims', 'ESE Mains', 'Interview'],
        selectionProcess: ['Prelims (Objective)', 'Mains (Written)', 'Personality Test'],
        jobProfile: 'Technical roles in Railways, CPWD, CWC, BRO, and other engineering departments.',
        perks: ['Group A status', 'Job security', 'Technical work', 'Quarters', 'Medical'],
        careerGrowth: ['Assistant Executive Engineer → Executive Engineer → Superintending Engineer → Chief Engineer'],
        postings: 'Pan India based on department',
        workLife: 'Technical work with field postings. Standard government hours.',
        difficulty: 'Hard'
    },
    {
        id: 'psu-engineer',
        name: 'PSU Engineer (Through GATE)',
        department: 'Various PSUs',
        category: 'PSU',
        description: 'Engineers recruited through GATE score to prestigious PSUs like ONGC, IOCL, NTPC, BHEL, etc.',
        eligibility: {
            qualification: 'B.E./B.Tech with valid GATE score',
            minAge: 18,
            maxAge: 28,
            ageRelaxation: [
                { category: 'OBC', years: 3 },
                { category: 'SC/ST', years: 5 }
            ]
        },
        salary: {
            payLevel: 'E1-E8',
            basicPay: '₹40,000 - ₹1,80,000',
            grossSalary: '₹60,000 - ₹2,50,000',
            inHand: '₹50,000 - ₹2,00,000',
            allowances: [
                { name: 'DA', amount: 'As per PSU' },
                { name: 'HRA', amount: '24-27%' },
                { name: 'Perks', amount: '47% of Basic' },
                { name: 'Medical Allowance', amount: 'Applicable' }
            ]
        },
        exams: ['GATE', 'PSU Written Test', 'Interview'],
        selectionProcess: ['GATE Score', 'Group Discussion/Written', 'Interview'],
        jobProfile: 'Technical operations, project management, R&D in respective PSU domain.',
        perks: ['High salary', 'Job security', 'Bonuses', 'Housing', 'Medical', 'LTC'],
        careerGrowth: ['E1 → E2 → E3 → E4 → E5 → E6 → E7 → E8 → CMD'],
        postings: 'Depends on PSU - can be remote locations for ONGC, NTPC',
        workLife: 'Varies by PSU. Some have field postings, some are office-based.',
        difficulty: 'Moderate'
    }
];

// Government salary comparison
export const govSalaryComparison = [
    { post: 'Cabinet Secretary', level: '18', basic: '₹2,50,000', gross: '₹4,00,000+' },
    { post: 'Chief Secretary/DGP', level: '17', basic: '₹2,25,000', gross: '₹3,50,000+' },
    { post: 'Principal Secretary', level: '16', basic: '₹2,05,400', gross: '₹3,00,000+' },
    { post: 'Secretary/IG', level: '15', basic: '₹1,82,200', gross: '₹2,70,000+' },
    { post: 'DM/SP/GM (PSU)', level: '13-14', basic: '₹1,23,100 - ₹1,44,200', gross: '₹1,80,000 - ₹2,20,000' },
    { post: 'IAS/IPS Entry', level: '10', basic: '₹56,100', gross: '₹80,000+' },
    { post: 'Bank PO Entry', level: 'JMGS-I', basic: '₹36,000', gross: '₹52,000+' },
    { post: 'SSC CGL Entry', level: '4-7', basic: '₹25,500 - ₹44,900', gross: '₹35,000 - ₹65,000' },
];
