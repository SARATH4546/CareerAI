// Comprehensive Entrance Exams Database for India

export interface ExamData {
    id: string;
    name: string;
    fullName: string;
    category: string;
    conductingBody: string;
    description: string;
    eligibility: {
        qualification: string;
        minPercentage?: number;
        ageLimit?: { min?: number; max?: number };
        attempts?: number;
    };
    examPattern: {
        mode: string;
        duration: string;
        totalMarks: number;
        sections: { name: string; questions: number; marks: number }[];
        negativeMarking: number;
        language: string[];
    };
    importantDates: {
        registration: string;
        examDate: string;
        result: string;
        isEstimated: boolean;
    };
    syllabus: { subject: string; topics: string[] }[];
    freeResources: {
        title: string;
        type: string;
        url: string;
        description: string;
    }[];
    preparationTips: string[];
    difficulty: string;
    competitionLevel: string;
    successRate: string;
}

export const examsData: ExamData[] = [
    // Engineering Exams
    {
        id: 'jee-main',
        name: 'JEE Main',
        fullName: 'Joint Entrance Examination Main',
        category: 'Engineering',
        conductingBody: 'National Testing Agency (NTA)',
        description: 'Primary entrance exam for admission to NITs, IIITs, and other centrally funded technical institutions. Also serves as eligibility test for JEE Advanced.',
        eligibility: {
            qualification: '12th pass with Physics, Chemistry, Mathematics',
            minPercentage: 75,
            ageLimit: { max: 25 },
            attempts: 3
        },
        examPattern: {
            mode: 'Computer Based Test (CBT)',
            duration: '3 hours',
            totalMarks: 300,
            sections: [
                { name: 'Physics', questions: 25, marks: 100 },
                { name: 'Chemistry', questions: 25, marks: 100 },
                { name: 'Mathematics', questions: 25, marks: 100 }
            ],
            negativeMarking: 1,
            language: ['English', 'Hindi', 'Gujarati', 'Others']
        },
        importantDates: {
            registration: 'November 2025',
            examDate: 'January & April 2026',
            result: 'February & May 2026',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'Physics',
                topics: ['Mechanics', 'Thermodynamics', 'Electrodynamics', 'Optics', 'Modern Physics', 'Waves']
            },
            {
                subject: 'Chemistry',
                topics: ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Analytical Chemistry']
            },
            {
                subject: 'Mathematics',
                topics: ['Algebra', 'Calculus', 'Coordinate Geometry', 'Trigonometry', 'Statistics', 'Vectors']
            }
        ],
        freeResources: [
            { title: 'NCERT Textbooks', type: 'Book', url: 'https://ncert.nic.in', description: 'Official NCERT books for Class 11 & 12' },
            { title: 'Physics Wallah', type: 'YouTube', url: 'https://youtube.com/c/PhysicsWallah', description: 'Free video lectures by Alakh Pandey' },
            { title: 'NTA Mock Tests', type: 'Website', url: 'https://nta.ac.in', description: 'Official mock tests from NTA' },
            { title: 'JEE Main PYQs', type: 'PDF', url: 'https://jeemain.nta.nic.in', description: 'Previous year question papers' }
        ],
        preparationTips: [
            'Start with NCERT for conceptual clarity',
            'Solve previous 10 years papers',
            'Focus on high-weightage topics',
            'Take regular mock tests',
            'Revise formulas daily',
            'Balance all three subjects'
        ],
        difficulty: 'Hard',
        competitionLevel: 'Very High (12+ lakh candidates)',
        successRate: '~8% qualify for JEE Advanced'
    },
    {
        id: 'jee-advanced',
        name: 'JEE Advanced',
        fullName: 'Joint Entrance Examination Advanced',
        category: 'Engineering',
        conductingBody: 'IITs (Rotating)',
        description: 'The most prestigious engineering entrance exam in India for admission to 23 IITs. Only top 2.5 lakh JEE Main qualifiers can appear.',
        eligibility: {
            qualification: 'Qualified JEE Main (Top 2.5 lakh)',
            minPercentage: 75,
            ageLimit: { max: 25 },
            attempts: 2
        },
        examPattern: {
            mode: 'Computer Based Test (CBT)',
            duration: '3 hours each (2 papers)',
            totalMarks: 360,
            sections: [
                { name: 'Paper 1 Physics', questions: 18, marks: 60 },
                { name: 'Paper 1 Chemistry', questions: 18, marks: 60 },
                { name: 'Paper 1 Mathematics', questions: 18, marks: 60 },
                { name: 'Paper 2 Physics', questions: 18, marks: 60 },
                { name: 'Paper 2 Chemistry', questions: 18, marks: 60 },
                { name: 'Paper 2 Mathematics', questions: 18, marks: 60 }
            ],
            negativeMarking: 1,
            language: ['English', 'Hindi']
        },
        importantDates: {
            registration: 'May 2026',
            examDate: 'June 2026',
            result: 'June 2026',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'Physics',
                topics: ['Mechanics', 'Thermal Physics', 'Electricity & Magnetism', 'Optics', 'Modern Physics']
            },
            {
                subject: 'Chemistry',
                topics: ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry']
            },
            {
                subject: 'Mathematics',
                topics: ['Algebra', 'Trigonometry', 'Calculus', 'Coordinate Geometry', 'Vectors & 3D']
            }
        ],
        freeResources: [
            { title: 'Mohit Tyagi YouTube', type: 'YouTube', url: 'https://youtube.com/c/MathonGo', description: 'Advanced math for JEE' },
            { title: 'IIT JEE PYQs', type: 'PDF', url: 'https://jeeadv.ac.in', description: 'Previous year papers with solutions' },
            { title: 'Irodov Problems', type: 'Book', url: '#', description: 'Advanced physics problems' },
            { title: 'FIITJEE RSM', type: 'PDF', url: '#', description: 'Reference study material' }
        ],
        preparationTips: [
            'Master concepts from Class 11 & 12',
            'Solve previous 20 years JEE Advanced papers',
            'Focus on conceptual and analytical questions',
            'Time management is crucial',
            'Join a test series',
            'Revise regularly'
        ],
        difficulty: 'Very Hard',
        competitionLevel: 'Extreme (2.5 lakh candidates)',
        successRate: '~6% get IIT seats'
    },

    // Medical Exams
    {
        id: 'neet-ug',
        name: 'NEET UG',
        fullName: 'National Eligibility cum Entrance Test (Undergraduate)',
        category: 'Medical',
        conductingBody: 'National Testing Agency (NTA)',
        description: 'Single entrance exam for admission to MBBS, BDS, BAMS, BHMS, and other medical courses in all medical colleges across India.',
        eligibility: {
            qualification: '12th pass with Physics, Chemistry, Biology',
            minPercentage: 50,
            ageLimit: { min: 17, max: 25 },
            attempts: 3
        },
        examPattern: {
            mode: 'Pen and Paper (OMR)',
            duration: '3 hours 20 minutes',
            totalMarks: 720,
            sections: [
                { name: 'Physics', questions: 45, marks: 180 },
                { name: 'Chemistry', questions: 45, marks: 180 },
                { name: 'Botany', questions: 45, marks: 180 },
                { name: 'Zoology', questions: 45, marks: 180 }
            ],
            negativeMarking: 1,
            language: ['English', 'Hindi', '11 Regional Languages']
        },
        importantDates: {
            registration: 'March 2026',
            examDate: 'May 2026',
            result: 'June 2026',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'Physics',
                topics: ['Mechanics', 'Thermodynamics', 'Optics', 'Electrostatics', 'Current Electricity', 'Magnetism', 'Modern Physics']
            },
            {
                subject: 'Chemistry',
                topics: ['Physical Chemistry', 'Organic Chemistry', 'Inorganic Chemistry', 'Biomolecules']
            },
            {
                subject: 'Biology',
                topics: ['Diversity of Living Organisms', 'Cell Biology', 'Human Physiology', 'Plant Physiology', 'Genetics', 'Ecology', 'Reproduction']
            }
        ],
        freeResources: [
            { title: 'NCERT Biology', type: 'Book', url: 'https://ncert.nic.in', description: 'Most important for NEET Biology' },
            { title: 'Unacademy NEET', type: 'YouTube', url: 'https://youtube.com', description: 'Free NEET preparation videos' },
            { title: 'NEET PYQs', type: 'PDF', url: 'https://neet.nta.nic.in', description: 'Previous year papers' },
            { title: 'NEET Topper Notes', type: 'PDF', url: '#', description: 'Handwritten notes of toppers' }
        ],
        preparationTips: [
            'NCERT is the Bible for NEET Biology',
            'Focus on Biology (50% weightage)',
            'Practice diagrams for Biology',
            'Solve MTG and previous years',
            'Daily revision is key',
            'Join mock test series'
        ],
        difficulty: 'Hard',
        competitionLevel: 'Extreme (18+ lakh candidates)',
        successRate: '~5% get government medical seats'
    },

    // Civil Services
    {
        id: 'upsc-cse',
        name: 'UPSC CSE',
        fullName: 'Union Public Service Commission Civil Services Examination',
        category: 'Civil Services',
        conductingBody: 'Union Public Service Commission',
        description: 'The most prestigious exam in India for recruitment to IAS, IPS, IFS, and other Group A Central Services. Three stages: Prelims, Mains, Interview.',
        eligibility: {
            qualification: 'Any Graduate',
            ageLimit: { min: 21, max: 32 },
            attempts: 6
        },
        examPattern: {
            mode: 'Prelims (OMR), Mains (Written), Interview',
            duration: 'Prelims: 2+2 hrs, Mains: Multiple papers',
            totalMarks: 2025,
            sections: [
                { name: 'Prelims GS-I', questions: 100, marks: 200 },
                { name: 'Prelims GS-II (CSAT)', questions: 80, marks: 200 },
                { name: 'Mains Essay', questions: 2, marks: 250 },
                { name: 'Mains GS Papers (4)', questions: 20, marks: 1000 },
                { name: 'Mains Optional (2)', questions: 16, marks: 500 },
                { name: 'Interview', questions: 0, marks: 275 }
            ],
            negativeMarking: 0.33,
            language: ['English', 'Hindi', 'Regional Languages']
        },
        importantDates: {
            registration: 'February 2026',
            examDate: 'Prelims: May 2026, Mains: September 2026',
            result: 'Final: April 2027',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'General Studies',
                topics: ['History', 'Geography', 'Polity', 'Economy', 'Science & Tech', 'Environment', 'Current Affairs']
            },
            {
                subject: 'CSAT',
                topics: ['Comprehension', 'Logical Reasoning', 'Basic Numeracy', 'Data Interpretation']
            },
            {
                subject: 'Ethics',
                topics: ['Ethics & Human Interface', 'Attitude', 'Aptitude', 'Case Studies']
            }
        ],
        freeResources: [
            { title: 'NCERT Books (6-12)', type: 'Book', url: 'https://ncert.nic.in', description: 'Foundation for all subjects' },
            { title: 'The Hindu', type: 'Newspaper', url: 'https://thehindu.com', description: 'Best for current affairs and editorials' },
            { title: 'Insights IAS', type: 'Website', url: 'https://insightsonindia.com', description: 'Free notes and current affairs' },
            { title: 'Vision IAS PT365', type: 'PDF', url: '#', description: 'Current affairs compilation' },
            { title: 'PRS Legislative', type: 'Website', url: 'https://prsindia.org', description: 'For polity and governance' },
            { title: 'Mrunal Economy', type: 'YouTube', url: 'https://youtube.com', description: 'Economy concepts explained' }
        ],
        preparationTips: [
            'Start with NCERT from class 6-12',
            'Read The Hindu daily for 2 years',
            'Make notes while reading',
            'Answer writing practice is crucial for mains',
            'Choose optional wisely based on interest',
            'Join a test series',
            'Stay consistent for 2+ years'
        ],
        difficulty: 'Extremely Hard',
        competitionLevel: 'Extreme (10+ lakh for ~1000 posts)',
        successRate: '~0.1%'
    },

    // Law Exams
    {
        id: 'clat',
        name: 'CLAT',
        fullName: 'Common Law Admission Test',
        category: 'Law',
        conductingBody: 'Consortium of NLUs',
        description: 'National level entrance exam for admission to 22 National Law Universities (NLUs) for BA LLB (5 years) and LLM programs.',
        eligibility: {
            qualification: '12th pass (any stream)',
            minPercentage: 45,
            attempts: 0
        },
        examPattern: {
            mode: 'Computer Based Test (CBT)',
            duration: '2 hours',
            totalMarks: 150,
            sections: [
                { name: 'English Language', questions: 28, marks: 28 },
                { name: 'Current Affairs (GK)', questions: 35, marks: 35 },
                { name: 'Legal Reasoning', questions: 35, marks: 35 },
                { name: 'Logical Reasoning', questions: 28, marks: 28 },
                { name: 'Quantitative Techniques', questions: 13, marks: 13 }
            ],
            negativeMarking: 0.25,
            language: ['English']
        },
        importantDates: {
            registration: 'August 2025',
            examDate: 'December 2025',
            result: 'December 2025',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'English',
                topics: ['Reading Comprehension', 'Grammar', 'Vocabulary', 'Sentence Correction']
            },
            {
                subject: 'Legal Reasoning',
                topics: ['Principles of Law', 'Legal Facts', 'Case Analysis', 'Argument Analysis']
            },
            {
                subject: 'Logical Reasoning',
                topics: ['Syllogisms', 'Analogies', 'Blood Relations', 'Critical Reasoning']
            }
        ],
        freeResources: [
            { title: 'CLATapult', type: 'Website', url: 'https://clatapult.com', description: 'Free CLAT preparation materials' },
            { title: 'LegalEdge', type: 'YouTube', url: 'https://youtube.com', description: 'Free CLAT video lectures' },
            { title: 'CLAT PYQs', type: 'PDF', url: 'https://consortiumofnlus.ac.in', description: 'Previous year papers' },
            { title: 'Newspapers', type: 'News', url: '#', description: 'The Hindu, Indian Express for GK' }
        ],
        preparationTips: [
            'Read newspapers daily for Current Affairs',
            'Practice reading comprehension',
            'Understand legal reasoning principles',
            'Time management is key',
            'Take mock tests regularly',
            'Focus on accuracy over attempts'
        ],
        difficulty: 'Moderate',
        competitionLevel: 'High (60,000+ candidates)',
        successRate: '~10% get top NLU seats'
    },

    // Management Exams
    {
        id: 'cat',
        name: 'CAT',
        fullName: 'Common Admission Test',
        category: 'Management',
        conductingBody: 'IIMs (Rotating)',
        description: 'Premier management entrance exam for admission to 20 IIMs and 100+ other B-schools across India.',
        eligibility: {
            qualification: 'Any Graduate (Final year can apply)',
            minPercentage: 50,
            attempts: 0
        },
        examPattern: {
            mode: 'Computer Based Test (CBT)',
            duration: '2 hours',
            totalMarks: 198,
            sections: [
                { name: 'Verbal Ability & Reading Comprehension', questions: 24, marks: 72 },
                { name: 'Data Interpretation & Logical Reasoning', questions: 20, marks: 60 },
                { name: 'Quantitative Ability', questions: 22, marks: 66 }
            ],
            negativeMarking: 1,
            language: ['English']
        },
        importantDates: {
            registration: 'August 2026',
            examDate: 'November 2026',
            result: 'January 2027',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'VARC',
                topics: ['Reading Comprehension', 'Para Jumbles', 'Para Summary', 'Odd Sentence Out']
            },
            {
                subject: 'DILR',
                topics: ['Data Interpretation', 'Logical Reasoning', 'Puzzles', 'Arrangements']
            },
            {
                subject: 'QA',
                topics: ['Arithmetic', 'Algebra', 'Geometry', 'Number Systems', 'Modern Maths']
            }
        ],
        freeResources: [
            { title: 'IMS CAT', type: 'Website', url: 'https://imsindia.com', description: 'Free study material and tests' },
            { title: 'Arun Sharma Books', type: 'Book', url: '#', description: 'Standard CAT preparation books' },
            { title: 'CAT Previous Papers', type: 'PDF', url: 'https://iimcat.ac.in', description: 'Official past papers' },
            { title: 'Cracku', type: 'YouTube', url: 'https://cracku.in', description: 'Free CAT videos' }
        ],
        preparationTips: [
            'Start 6-8 months before exam',
            'Focus on speed and accuracy',
            'Reading habit is essential for VARC',
            'Practice puzzles for DILR',
            'Take sectional tests',
            'Analyze mock tests thoroughly'
        ],
        difficulty: 'Hard',
        competitionLevel: 'Very High (2.5 lakh+ candidates)',
        successRate: '~5% get IIM calls'
    },

    // Banking Exams
    {
        id: 'ibps-po',
        name: 'IBPS PO',
        fullName: 'Institute of Banking Personnel Selection Probationary Officer',
        category: 'Banking',
        conductingBody: 'IBPS',
        description: 'Recruitment exam for Probationary Officers in 11 public sector banks across India.',
        eligibility: {
            qualification: 'Any Graduate',
            ageLimit: { min: 20, max: 30 },
            attempts: 0
        },
        examPattern: {
            mode: 'Computer Based Test (CBT)',
            duration: '3 hours (Prelims) + 3 hours (Mains)',
            totalMarks: 200,
            sections: [
                { name: 'Prelims English', questions: 30, marks: 30 },
                { name: 'Prelims Quantitative', questions: 35, marks: 35 },
                { name: 'Prelims Reasoning', questions: 35, marks: 35 },
                { name: 'Mains Reasoning & Computer', questions: 45, marks: 60 },
                { name: 'Mains English', questions: 35, marks: 40 },
                { name: 'Mains Data Analysis', questions: 35, marks: 60 },
                { name: 'Mains General Awareness', questions: 40, marks: 40 }
            ],
            negativeMarking: 0.25,
            language: ['English', 'Hindi']
        },
        importantDates: {
            registration: 'August 2026',
            examDate: 'October 2026 (Prelims), November 2026 (Mains)',
            result: 'April 2027',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'Reasoning',
                topics: ['Puzzles', 'Seating Arrangement', 'Coding-Decoding', 'Syllogism', 'Blood Relations']
            },
            {
                subject: 'Quantitative Aptitude',
                topics: ['Data Interpretation', 'Number Series', 'Simplification', 'Percentage', 'Profit Loss']
            },
            {
                subject: 'English',
                topics: ['Reading Comprehension', 'Cloze Test', 'Error Spotting', 'Para Jumbles']
            },
            {
                subject: 'General Awareness',
                topics: ['Banking Awareness', 'Current Affairs', 'Static GK', 'Financial Awareness']
            }
        ],
        freeResources: [
            { title: 'IBPS Practice Tests', type: 'Website', url: 'https://ibps.in', description: 'Official practice tests' },
            { title: 'Adda247', type: 'YouTube', url: 'https://youtube.com', description: 'Free banking preparation' },
            { title: 'Oliveboard', type: 'Website', url: 'https://oliveboard.in', description: 'Free mock tests' },
            { title: 'GKToday', type: 'Website', url: 'https://gktoday.in', description: 'Current affairs for banking' }
        ],
        preparationTips: [
            'Focus on puzzles and data interpretation',
            'Read banking awareness from standard sources',
            'Practice previous year papers',
            'Improve speed through practice',
            'Read daily current affairs',
            'Take full-length mock tests'
        ],
        difficulty: 'Moderate',
        competitionLevel: 'High (10+ lakh candidates)',
        successRate: '~2%'
    },

    // SSC Exams
    {
        id: 'ssc-cgl',
        name: 'SSC CGL',
        fullName: 'Staff Selection Commission Combined Graduate Level',
        category: 'Government',
        conductingBody: 'Staff Selection Commission',
        description: 'One of the most popular government exams for recruitment to Group B and Group C posts in various ministries and departments.',
        eligibility: {
            qualification: 'Any Graduate',
            ageLimit: { min: 18, max: 32 },
            attempts: 0
        },
        examPattern: {
            mode: 'Computer Based Test (CBT)',
            duration: '1 hour each (4 tiers)',
            totalMarks: 700,
            sections: [
                { name: 'Tier 1 GI & Reasoning', questions: 25, marks: 50 },
                { name: 'Tier 1 General Awareness', questions: 25, marks: 50 },
                { name: 'Tier 1 Quantitative Aptitude', questions: 25, marks: 50 },
                { name: 'Tier 1 English Comprehension', questions: 25, marks: 50 },
                { name: 'Tier 2 Session I', questions: 60, marks: 180 },
                { name: 'Tier 2 Session II AAO/JSO', questions: 60, marks: 180 }
            ],
            negativeMarking: 0.5,
            language: ['English', 'Hindi']
        },
        importantDates: {
            registration: 'April 2026',
            examDate: 'September 2026',
            result: 'December 2026',
            isEstimated: true
        },
        syllabus: [
            {
                subject: 'Reasoning',
                topics: ['Analogy', 'Classification', 'Coding-Decoding', 'Directions', 'Numbers', 'Word Formation']
            },
            {
                subject: 'Quantitative Aptitude',
                topics: ['Percentage', 'Ratio', 'Time & Work', 'Algebra', 'Geometry', 'Trigonometry', 'Mensuration']
            },
            {
                subject: 'English',
                topics: ['Grammar', 'Vocabulary', 'Idioms', 'One Word Substitution', 'Comprehension']
            },
            {
                subject: 'General Awareness',
                topics: ['History', 'Geography', 'Polity', 'Economy', 'Science', 'Current Affairs']
            }
        ],
        freeResources: [
            { title: 'SSC Official', type: 'Website', url: 'https://ssc.nic.in', description: 'Official syllabus and previous papers' },
            { title: 'Testbook', type: 'Website', url: 'https://testbook.com', description: 'Free mock tests' },
            { title: 'Wifistudy', type: 'YouTube', url: 'https://youtube.com', description: 'Free SSC preparation videos' },
            { title: 'Rakesh Yadav Books', type: 'Book', url: '#', description: 'Best for maths' }
        ],
        preparationTips: [
            'Focus on Maths and Reasoning',
            'Solve previous year papers',
            'Learn shortcuts for calculations',
            'Read Lucent GK for General Awareness',
            'Practice English grammar daily',
            'Take timed mock tests'
        ],
        difficulty: 'Moderate',
        competitionLevel: 'Very High (25+ lakh candidates)',
        successRate: '~3%'
    }
];

// Exam calendar
export const examCalendar = [
    { month: 'January', exams: ['JEE Main Session 1', 'GATE'] },
    { month: 'February', exams: ['UPSC CSE Notification', 'CLAT Application'] },
    { month: 'March', exams: ['NEET Application', 'JEE Main Session 1 Result'] },
    { month: 'April', exams: ['JEE Main Session 2', 'SSC CGL Application'] },
    { month: 'May', exams: ['NEET UG', 'UPSC Prelims', 'JEE Advanced'] },
    { month: 'June', exams: ['JEE Advanced Result', 'NEET Result'] },
    { month: 'July', exams: ['JoSAA Counselling', 'NEET Counselling'] },
    { month: 'August', exams: ['CAT Registration', 'IBPS PO Registration'] },
    { month: 'September', exams: ['UPSC Mains', 'SSC CGL Tier 1'] },
    { month: 'October', exams: ['IBPS PO Prelims', 'CAT Exam'] },
    { month: 'November', exams: ['CAT Exam', 'IBPS PO Mains'] },
    { month: 'December', exams: ['CLAT', 'JEE Main Registration'] }
];
