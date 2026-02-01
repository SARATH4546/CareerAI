// Comprehensive Colleges Database for India

export interface CollegeData {
    id: string;
    name: string;
    shortName?: string;
    location: string;
    state: string;
    city: string;
    type: string;
    category: string;
    ranking?: number;
    nirfRank?: number;
    streams: string[];
    courses: string[];
    fees: {
        min: number;
        max: number;
        currency: string;
    };
    placements: {
        averagePackage: number;
        highestPackage: number;
        placementRate: number;
        topRecruiters: string[];
    };
    facilities: string[];
    website: string;
    entranceExams: string[];
    cutoffs?: {
        exam: string;
        general: string;
        obc: string;
        sc: string;
        st: string;
    }[];
    established: number;
    accreditation: string[];
}

export const collegesData: CollegeData[] = [
    // IITs
    {
        id: 'iit-bombay',
        name: 'Indian Institute of Technology Bombay',
        shortName: 'IIT Bombay',
        location: 'Powai, Mumbai',
        state: 'Maharashtra',
        city: 'Mumbai',
        type: 'IIT',
        category: 'Government',
        ranking: 1,
        nirfRank: 3,
        streams: ['Engineering', 'Science', 'Management', 'Design'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'M.Sc', 'B.Des'],
        fees: { min: 200000, max: 250000, currency: 'INR' },
        placements: {
            averagePackage: 2100000,
            highestPackage: 27500000,
            placementRate: 95,
            topRecruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'Apple', 'Amazon', 'McKinsey']
        },
        facilities: ['World-class labs', 'Library', 'Sports complex', 'Hostels', 'Innovation hub'],
        website: 'https://www.iitb.ac.in',
        entranceExams: ['JEE Advanced', 'GATE', 'CAT'],
        cutoffs: [
            { exam: 'JEE Advanced', general: 'Rank < 500', obc: 'Rank < 800', sc: 'Rank < 2000', st: 'Rank < 1000' }
        ],
        established: 1958,
        accreditation: ['NAAC A++', 'NBA', 'ABET']
    },
    {
        id: 'iit-delhi',
        name: 'Indian Institute of Technology Delhi',
        shortName: 'IIT Delhi',
        location: 'Hauz Khas, New Delhi',
        state: 'Delhi',
        city: 'New Delhi',
        type: 'IIT',
        category: 'Government',
        ranking: 2,
        nirfRank: 2,
        streams: ['Engineering', 'Science', 'Management', 'Humanities'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'M.Sc'],
        fees: { min: 200000, max: 250000, currency: 'INR' },
        placements: {
            averagePackage: 2050000,
            highestPackage: 26000000,
            placementRate: 94,
            topRecruiters: ['Google', 'Facebook', 'Microsoft', 'Adobe', 'Qualcomm', 'Samsung']
        },
        facilities: ['Research labs', 'Central library', 'Sports facilities', 'Incubation center'],
        website: 'https://www.iitd.ac.in',
        entranceExams: ['JEE Advanced', 'GATE', 'CAT'],
        cutoffs: [
            { exam: 'JEE Advanced', general: 'Rank < 600', obc: 'Rank < 900', sc: 'Rank < 2200', st: 'Rank < 1100' }
        ],
        established: 1961,
        accreditation: ['NAAC A++', 'NBA']
    },
    {
        id: 'iit-madras',
        name: 'Indian Institute of Technology Madras',
        shortName: 'IIT Madras',
        location: 'Guindy, Chennai',
        state: 'Tamil Nadu',
        city: 'Chennai',
        type: 'IIT',
        category: 'Government',
        ranking: 3,
        nirfRank: 1,
        streams: ['Engineering', 'Science', 'Management', 'Humanities'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'M.Sc', 'MA'],
        fees: { min: 200000, max: 250000, currency: 'INR' },
        placements: {
            averagePackage: 1900000,
            highestPackage: 24000000,
            placementRate: 96,
            topRecruiters: ['Google', 'Intel', 'Texas Instruments', 'Microsoft', 'Cisco']
        },
        facilities: ['600-acre green campus', 'Research park', 'Innovation hub', 'Sports complex'],
        website: 'https://www.iitm.ac.in',
        entranceExams: ['JEE Advanced', 'GATE', 'CAT'],
        established: 1959,
        accreditation: ['NAAC A++', 'NBA']
    },
    {
        id: 'iit-kanpur',
        name: 'Indian Institute of Technology Kanpur',
        shortName: 'IIT Kanpur',
        location: 'Kalyanpur, Kanpur',
        state: 'Uttar Pradesh',
        city: 'Kanpur',
        type: 'IIT',
        category: 'Government',
        ranking: 4,
        nirfRank: 4,
        streams: ['Engineering', 'Science', 'Management', 'Design'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'M.Sc', 'M.Des'],
        fees: { min: 200000, max: 250000, currency: 'INR' },
        placements: {
            averagePackage: 1800000,
            highestPackage: 22000000,
            placementRate: 93,
            topRecruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'Uber', 'Flipkart']
        },
        facilities: ['1055-acre campus', 'Computer center', 'Flight lab', 'Innovation hub'],
        website: 'https://www.iitk.ac.in',
        entranceExams: ['JEE Advanced', 'GATE', 'CAT'],
        established: 1959,
        accreditation: ['NAAC A++', 'NBA']
    },
    {
        id: 'iit-kharagpur',
        name: 'Indian Institute of Technology Kharagpur',
        shortName: 'IIT KGP',
        location: 'Kharagpur',
        state: 'West Bengal',
        city: 'Kharagpur',
        type: 'IIT',
        category: 'Government',
        ranking: 5,
        nirfRank: 5,
        streams: ['Engineering', 'Science', 'Management', 'Law', 'Architecture'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'LLB', 'B.Arch'],
        fees: { min: 200000, max: 250000, currency: 'INR' },
        placements: {
            averagePackage: 1650000,
            highestPackage: 20000000,
            placementRate: 92,
            topRecruiters: ['Google', 'Amazon', 'Microsoft', 'Shell', 'Schlumberger']
        },
        facilities: ['Largest IIT campus', '2100 acres', 'Technology incubator', 'Hospital'],
        website: 'https://www.iitkgp.ac.in',
        entranceExams: ['JEE Advanced', 'GATE', 'CAT'],
        established: 1951,
        accreditation: ['NAAC A++', 'NBA']
    },

    // NITs
    {
        id: 'nit-trichy',
        name: 'National Institute of Technology Tiruchirappalli',
        shortName: 'NIT Trichy',
        location: 'Tiruchirappalli',
        state: 'Tamil Nadu',
        city: 'Tiruchirappalli',
        type: 'NIT',
        category: 'Government',
        ranking: 1,
        nirfRank: 9,
        streams: ['Engineering', 'Science', 'Management', 'Architecture'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'MCA', 'B.Arch'],
        fees: { min: 150000, max: 200000, currency: 'INR' },
        placements: {
            averagePackage: 1100000,
            highestPackage: 6500000,
            placementRate: 95,
            topRecruiters: ['Amazon', 'Microsoft', 'Cisco', 'Samsung', 'Oracle']
        },
        facilities: ['Modern labs', 'Central library', 'Sports complex', 'Innovation hub'],
        website: 'https://www.nitt.edu',
        entranceExams: ['JEE Main', 'GATE', 'CAT'],
        established: 1964,
        accreditation: ['NAAC A++', 'NBA']
    },
    {
        id: 'nit-warangal',
        name: 'National Institute of Technology Warangal',
        shortName: 'NIT Warangal',
        location: 'Warangal',
        state: 'Telangana',
        city: 'Warangal',
        type: 'NIT',
        category: 'Government',
        ranking: 2,
        nirfRank: 10,
        streams: ['Engineering', 'Science', 'Management'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'MCA'],
        fees: { min: 150000, max: 180000, currency: 'INR' },
        placements: {
            averagePackage: 1050000,
            highestPackage: 5500000,
            placementRate: 93,
            topRecruiters: ['Google', 'Amazon', 'Qualcomm', 'Samsung', 'Deloitte']
        },
        facilities: ['Research center', 'Library', 'Sports facilities', 'Hostels'],
        website: 'https://www.nitw.ac.in',
        entranceExams: ['JEE Main', 'GATE', 'CAT'],
        established: 1959,
        accreditation: ['NAAC A++', 'NBA']
    },
    {
        id: 'nit-surathkal',
        name: 'National Institute of Technology Karnataka',
        shortName: 'NIT Surathkal',
        location: 'Surathkal, Mangalore',
        state: 'Karnataka',
        city: 'Mangalore',
        type: 'NIT',
        category: 'Government',
        ranking: 3,
        nirfRank: 12,
        streams: ['Engineering', 'Science', 'Management'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'MCA'],
        fees: { min: 150000, max: 180000, currency: 'INR' },
        placements: {
            averagePackage: 1000000,
            highestPackage: 5000000,
            placementRate: 92,
            topRecruiters: ['Amazon', 'Microsoft', 'Cisco', 'Intel', 'Goldman Sachs']
        },
        facilities: ['Beach campus', 'Modern labs', 'Library', 'Sports facilities'],
        website: 'https://www.nitk.ac.in',
        entranceExams: ['JEE Main', 'GATE', 'CAT'],
        established: 1960,
        accreditation: ['NAAC A++', 'NBA']
    },

    // Private Universities
    {
        id: 'bits-pilani',
        name: 'Birla Institute of Technology and Science, Pilani',
        shortName: 'BITS Pilani',
        location: 'Pilani',
        state: 'Rajasthan',
        city: 'Pilani',
        type: 'Private Deemed University',
        category: 'Private',
        ranking: 1,
        nirfRank: 24,
        streams: ['Engineering', 'Science', 'Pharmacy', 'Management'],
        courses: ['B.E.', 'M.E.', 'PhD', 'MBA', 'M.Sc', 'B.Pharm'],
        fees: { min: 500000, max: 600000, currency: 'INR' },
        placements: {
            averagePackage: 1650000,
            highestPackage: 18000000,
            placementRate: 90,
            topRecruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'DE Shaw', 'Uber']
        },
        facilities: ['Modern campus', 'Innovation labs', 'Library', 'Sports complex'],
        website: 'https://www.bits-pilani.ac.in',
        entranceExams: ['BITSAT'],
        established: 1964,
        accreditation: ['NAAC A', 'UGC']
    },
    {
        id: 'vit-vellore',
        name: 'Vellore Institute of Technology',
        shortName: 'VIT Vellore',
        location: 'Vellore',
        state: 'Tamil Nadu',
        city: 'Vellore',
        type: 'Private Deemed University',
        category: 'Private',
        ranking: 1,
        nirfRank: 11,
        streams: ['Engineering', 'Science', 'Management', 'Law'],
        courses: ['B.Tech', 'M.Tech', 'PhD', 'MBA', 'MCA', 'B.Sc'],
        fees: { min: 200000, max: 400000, currency: 'INR' },
        placements: {
            averagePackage: 750000,
            highestPackage: 4400000,
            placementRate: 88,
            topRecruiters: ['Amazon', 'Microsoft', 'Cisco', 'Infosys', 'TCS']
        },
        facilities: ['600-acre campus', 'Modern labs', 'Library', 'Sports facilities'],
        website: 'https://www.vit.ac.in',
        entranceExams: ['VITEEE'],
        established: 1984,
        accreditation: ['NAAC A++', 'NBA']
    },
    {
        id: 'srm-chennai',
        name: 'SRM Institute of Science and Technology',
        shortName: 'SRM Chennai',
        location: 'Kattankulathur, Chennai',
        state: 'Tamil Nadu',
        city: 'Chennai',
        type: 'Private Deemed University',
        category: 'Private',
        ranking: 2,
        nirfRank: 35,
        streams: ['Engineering', 'Medicine', 'Management', 'Science', 'Law'],
        courses: ['B.Tech', 'M.Tech', 'MBBS', 'MBA', 'MCA'],
        fees: { min: 250000, max: 450000, currency: 'INR' },
        placements: {
            averagePackage: 650000,
            highestPackage: 4100000,
            placementRate: 85,
            topRecruiters: ['Amazon', 'Zoho', 'Cognizant', 'TCS', 'Wipro']
        },
        facilities: ['250-acre campus', 'Hospital', 'Labs', 'Sports complex'],
        website: 'https://www.srmist.edu.in',
        entranceExams: ['SRMJEEE'],
        established: 1985,
        accreditation: ['NAAC A++', 'NBA']
    },

    // Medical Colleges
    {
        id: 'aiims-delhi',
        name: 'All India Institute of Medical Sciences Delhi',
        shortName: 'AIIMS Delhi',
        location: 'Ansari Nagar, New Delhi',
        state: 'Delhi',
        city: 'New Delhi',
        type: 'Medical Institute',
        category: 'Government',
        ranking: 1,
        nirfRank: 1,
        streams: ['Medical', 'Nursing', 'Paramedical'],
        courses: ['MBBS', 'MD', 'MS', 'DM', 'PhD', 'B.Sc Nursing'],
        fees: { min: 5000, max: 10000, currency: 'INR' },
        placements: {
            averagePackage: 1500000,
            highestPackage: 3000000,
            placementRate: 100,
            topRecruiters: ['Apollo', 'Fortis', 'Max Healthcare', 'Government Hospitals']
        },
        facilities: ['Super-specialty hospital', 'Research labs', 'Library', 'Hostels'],
        website: 'https://www.aiims.edu',
        entranceExams: ['NEET UG', 'NEET PG'],
        established: 1956,
        accreditation: ['NAAC A++', 'NMC']
    },
    {
        id: 'cmc-vellore',
        name: 'Christian Medical College Vellore',
        shortName: 'CMC Vellore',
        location: 'Vellore',
        state: 'Tamil Nadu',
        city: 'Vellore',
        type: 'Medical College',
        category: 'Private',
        ranking: 2,
        nirfRank: 2,
        streams: ['Medical', 'Nursing', 'Allied Health'],
        courses: ['MBBS', 'MD', 'MS', 'B.Sc Nursing', 'Paramedical'],
        fees: { min: 50000, max: 100000, currency: 'INR' },
        placements: {
            averagePackage: 1200000,
            highestPackage: 2500000,
            placementRate: 100,
            topRecruiters: ['Hospitals worldwide', 'Mission hospitals', 'Private clinics']
        },
        facilities: ['Teaching hospital', 'Research center', 'Library', 'Hostels'],
        website: 'https://www.cmch-vellore.edu',
        entranceExams: ['NEET UG', 'NEET PG'],
        established: 1900,
        accreditation: ['NAAC A++', 'NMC']
    },

    // Law Colleges
    {
        id: 'nlsiu-bangalore',
        name: 'National Law School of India University',
        shortName: 'NLSIU Bangalore',
        location: 'Nagarbhavi, Bangalore',
        state: 'Karnataka',
        city: 'Bangalore',
        type: 'Law University',
        category: 'Government',
        ranking: 1,
        nirfRank: 1,
        streams: ['Law'],
        courses: ['BA LLB', 'LLM', 'PhD'],
        fees: { min: 200000, max: 250000, currency: 'INR' },
        placements: {
            averagePackage: 2000000,
            highestPackage: 5000000,
            placementRate: 100,
            topRecruiters: ['AZB & Partners', 'Cyril Amarchand', 'Trilegal', 'Khaitan & Co']
        },
        facilities: ['Moot court', 'Library', 'Research center', 'Hostels'],
        website: 'https://www.nls.ac.in',
        entranceExams: ['CLAT', 'AILET'],
        established: 1987,
        accreditation: ['NAAC A++', 'BCI']
    },
    {
        id: 'nalsar-hyderabad',
        name: 'NALSAR University of Law',
        shortName: 'NALSAR Hyderabad',
        location: 'Shameerpet, Hyderabad',
        state: 'Telangana',
        city: 'Hyderabad',
        type: 'Law University',
        category: 'Government',
        ranking: 2,
        nirfRank: 2,
        streams: ['Law'],
        courses: ['BA LLB', 'LLM', 'PhD'],
        fees: { min: 180000, max: 220000, currency: 'INR' },
        placements: {
            averagePackage: 1800000,
            highestPackage: 4500000,
            placementRate: 100,
            topRecruiters: ['J Sagar Associates', 'Luthra & Luthra', 'Amarchand', 'Link Legal']
        },
        facilities: ['Moot court', 'Library', 'Research center', 'Sports facilities'],
        website: 'https://www.nalsar.ac.in',
        entranceExams: ['CLAT', 'AILET'],
        established: 1998,
        accreditation: ['NAAC A++', 'BCI']
    },

    // Commerce & Management
    {
        id: 'srcc-delhi',
        name: 'Shri Ram College of Commerce',
        shortName: 'SRCC',
        location: 'Maurice Nagar, Delhi',
        state: 'Delhi',
        city: 'New Delhi',
        type: 'Commerce College',
        category: 'Government',
        ranking: 1,
        nirfRank: 1,
        streams: ['Commerce', 'Economics'],
        courses: ['B.Com (Hons)', 'BA Economics (Hons)', 'M.Com'],
        fees: { min: 15000, max: 25000, currency: 'INR' },
        placements: {
            averagePackage: 1200000,
            highestPackage: 5000000,
            placementRate: 90,
            topRecruiters: ['Deloitte', 'EY', 'KPMG', 'Goldman Sachs', 'McKinsey']
        },
        facilities: ['Library', 'Auditorium', 'Sports facilities', 'Canteen'],
        website: 'https://www.srcc.edu',
        entranceExams: ['CUET'],
        established: 1926,
        accreditation: ['NAAC A++']
    },
    {
        id: 'iim-ahmedabad',
        name: 'Indian Institute of Management Ahmedabad',
        shortName: 'IIM Ahmedabad',
        location: 'Vastrapur, Ahmedabad',
        state: 'Gujarat',
        city: 'Ahmedabad',
        type: 'Management Institute',
        category: 'Government',
        ranking: 1,
        nirfRank: 1,
        streams: ['Management'],
        courses: ['PGDM', 'PhD', 'Executive MBA'],
        fees: { min: 2500000, max: 2800000, currency: 'INR' },
        placements: {
            averagePackage: 3200000,
            highestPackage: 7500000,
            placementRate: 100,
            topRecruiters: ['McKinsey', 'BCG', 'Bain', 'Goldman Sachs', 'Amazon']
        },
        facilities: ['Louis Kahn designed campus', 'Library', 'Sports complex', 'Incubation center'],
        website: 'https://www.iima.ac.in',
        entranceExams: ['CAT'],
        established: 1961,
        accreditation: ['AACSB', 'EQUIS', 'AMBA']
    }
];

// State-wise college count
export const stateWiseColleges = {
    'Maharashtra': 450,
    'Tamil Nadu': 530,
    'Karnataka': 380,
    'Uttar Pradesh': 420,
    'Andhra Pradesh': 340,
    'Telangana': 280,
    'Delhi': 120,
    'West Bengal': 250,
    'Gujarat': 180,
    'Rajasthan': 160,
    'Kerala': 190,
    'Madhya Pradesh': 200,
    'Punjab': 110,
    'Haryana': 90,
    'Bihar': 150,
    'Odisha': 120,
    'Jharkhand': 80,
    'Chhattisgarh': 70,
    'Uttarakhand': 60,
    'Himachal Pradesh': 40,
    'Assam': 80,
    'Other NE States': 50
};
