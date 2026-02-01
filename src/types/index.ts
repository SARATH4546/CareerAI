// Type definitions for the Career Guidance AI Platform

// User and Authentication Types
export interface User {
    id: string;
    email: string;
    name: string;
    phone?: string;
    role: 'STUDENT' | 'ADMIN';
    profile?: UserProfile;
    createdAt: string;
    updatedAt: string;
}

export interface UserProfile {
    id: string;
    userId: string;
    currentStage: EducationStage;
    marks?: MarksData;
    rank?: number;
    interests: string[];
    financialBackground?: FinancialBackground;
    locationPreference: string[];
    careerGoal?: CareerGoal;
    timeline?: string;
}

export type EducationStage =
    | '10TH_COMPLETED'
    | '12TH_COMPLETED'
    | 'DIPLOMA'
    | 'DEGREE_PURSUING'
    | 'DEGREE_COMPLETED'
    | 'POST_GRADUATE'
    | 'UPSC_ASPIRANT'
    | 'WORKING_PROFESSIONAL';

export type FinancialBackground =
    | 'BELOW_1_LAKH'
    | '1_TO_3_LAKHS'
    | '3_TO_6_LAKHS'
    | '6_TO_10_LAKHS'
    | 'ABOVE_10_LAKHS'
    | 'NOT_DISCLOSED';

export type CareerGoal =
    | 'PRIVATE_JOB'
    | 'GOVERNMENT_JOB'
    | 'ENTREPRENEURSHIP'
    | 'HIGHER_STUDIES'
    | 'RESEARCH'
    | 'CREATIVE_FIELD'
    | 'UNDECIDED';

// Marks Data
export interface MarksData {
    tenthPercentage?: number;
    tenthBoard?: string;
    twelfthPercentage?: number;
    twelfthBoard?: string;
    twelfthStream?: StreamType;
    degreePercentage?: number;
    degreeCGPA?: number;
    degreeType?: string;
    degreeSpecialization?: string;
    entranceScores?: EntranceScore[];
}

export interface EntranceScore {
    examName: string;
    score: number;
    rank?: number;
    percentile?: number;
    year: number;
}

// Stream Types
export type StreamType =
    | 'MPC'      // Mathematics, Physics, Chemistry
    | 'BIPC'     // Biology, Physics, Chemistry
    | 'MEC'      // Mathematics, Economics, Commerce
    | 'CEC'      // Commerce, Economics, Civics
    | 'HEC'      // History, Economics, Civics
    | 'ARTS'
    | 'VOCATIONAL'
    | 'OTHER';

// Career Data Types
export interface Stream {
    id: string;
    name: string;
    fullName: string;
    description: string;
    subjects: string[];
    pros: string[];
    cons: string[];
    careerOutcomes: CareerOutcome[];
    eligibility: string;
    recommendedFor: string[];
}

export interface CareerOutcome {
    title: string;
    description: string;
    averageSalary: string;
    growthProspect: 'HIGH' | 'MEDIUM' | 'LOW';
}

// College Types
export interface College {
    id: string;
    name: string;
    shortName?: string;
    location: string;
    state: string;
    city: string;
    type: CollegeType;
    ranking?: number;
    nirfRank?: number;
    streams: string[];
    courses: Course[];
    fees: FeeStructure;
    placements: PlacementData;
    facilities: string[];
    website?: string;
    applicationDeadline?: string;
    entranceExams: string[];
}

export type CollegeType =
    | 'IIT'
    | 'NIT'
    | 'IIIT'
    | 'CENTRAL_UNIVERSITY'
    | 'STATE_UNIVERSITY'
    | 'DEEMED_UNIVERSITY'
    | 'PRIVATE_UNIVERSITY'
    | 'AUTONOMOUS_COLLEGE'
    | 'GOVERNMENT_COLLEGE'
    | 'PRIVATE_COLLEGE'
    | 'MEDICAL_COLLEGE'
    | 'LAW_COLLEGE';

export interface Course {
    name: string;
    duration: string;
    seats: number;
    eligibility: string;
    fees: number;
}

export interface FeeStructure {
    tuition: number;
    hostel?: number;
    other?: number;
    total: number;
    currency: string;
    perYear: boolean;
}

export interface PlacementData {
    averagePackage: number;
    highestPackage: number;
    placementRate: number;
    topRecruiters: string[];
}

// Exam Types
export interface Exam {
    id: string;
    name: string;
    fullName: string;
    category: ExamCategory;
    conductingBody: string;
    eligibility: ExamEligibility;
    examPattern: ExamPattern;
    importantDates: ImportantDate[];
    syllabus: SyllabusSection[];
    resources: Resource[];
    registrationUrl?: string;
    difficulty: 'EASY' | 'MODERATE' | 'HARD' | 'VERY_HARD';
}

export type ExamCategory =
    | 'ENGINEERING'
    | 'MEDICAL'
    | 'LAW'
    | 'MANAGEMENT'
    | 'CIVIL_SERVICES'
    | 'BANKING'
    | 'RAILWAY'
    | 'SSC'
    | 'DEFENCE'
    | 'STATE_PSC'
    | 'TEACHING'
    | 'OTHER';

export interface ExamEligibility {
    minAge?: number;
    maxAge?: number;
    minQualification: string;
    minPercentage?: number;
    relaxation?: string;
}

export interface ExamPattern {
    mode: 'ONLINE' | 'OFFLINE' | 'HYBRID';
    duration: string;
    totalMarks: number;
    sections: ExamSection[];
    negativeMarking?: number;
}

export interface ExamSection {
    name: string;
    questions: number;
    marks: number;
    duration?: string;
}

export interface ImportantDate {
    event: string;
    date: string;
    isEstimated: boolean;
}

export interface SyllabusSection {
    subject: string;
    topics: string[];
}

export interface Resource {
    title: string;
    type: 'BOOK' | 'WEBSITE' | 'YOUTUBE' | 'PDF' | 'APP' | 'COURSE';
    url?: string;
    author?: string;
    isFree: boolean;
    rating?: number;
}

// Government Job Types
export interface GovernmentJob {
    id: string;
    name: string;
    department: string;
    ministry?: string;
    category: GovJobCategory;
    eligibility: GovJobEligibility;
    salary: SalaryStructure;
    exams: string[];
    locations: string[];
    jobProfile: string;
    perks: string[];
    careerGrowth: string[];
}

export type GovJobCategory =
    | 'GROUP_A'
    | 'GROUP_B'
    | 'GROUP_C'
    | 'GROUP_D'
    | 'PSU'
    | 'DEFENCE'
    | 'BANKING'
    | 'RAILWAY'
    | 'TEACHING';

export interface GovJobEligibility {
    minAge: number;
    maxAge: number;
    ageRelaxation: { category: string; years: number }[];
    qualification: string;
    minPercentage?: number;
    physicalRequirements?: string;
}

export interface SalaryStructure {
    payLevel: string;
    basicPay: string;
    grossSalary: string;
    inHand: string;
    allowances: { name: string; amount: string }[];
}

// Internship Types
export interface Internship {
    id: string;
    title: string;
    company: string;
    companyLogo?: string;
    location: string;
    isRemote: boolean;
    type: 'PAID' | 'UNPAID' | 'STIPEND';
    duration: string;
    stipend?: string;
    skills: string[];
    description: string;
    responsibilities: string[];
    eligibility: string;
    applyUrl: string;
    deadline?: string;
    postedDate: string;
}

// Assessment Types
export interface Assessment {
    id: string;
    userId: string;
    type: AssessmentType;
    status: 'IN_PROGRESS' | 'COMPLETED';
    responses: QuestionResponse[];
    aiAnalysis?: AIAnalysis;
    recommendations?: Recommendation[];
    createdAt: string;
    completedAt?: string;
}

export type AssessmentType =
    | 'CAREER_DISCOVERY'
    | 'STREAM_SELECTION'
    | 'COLLEGE_FINDER'
    | 'SKILL_ASSESSMENT'
    | 'UPSC_READINESS'
    | 'GOVT_JOB_ELIGIBILITY';

export interface QuestionResponse {
    questionId: string;
    question: string;
    answer: string | string[] | number;
    category: string;
}

export interface AIAnalysis {
    summary: string;
    strengths: string[];
    areasOfImprovement: string[];
    personalityTraits: string[];
    careerFit: { career: string; fitScore: number; reason: string }[];
}

export interface Recommendation {
    type: 'STREAM' | 'COLLEGE' | 'EXAM' | 'JOB' | 'INTERNSHIP' | 'SKILL' | 'COURSE';
    id: string;
    name: string;
    matchScore: number;
    reason: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

// PDF Report Types
export interface CareerRoadmap {
    userId: string;
    generatedAt: string;
    profile: UserProfile;
    summary: string;
    shortTermGoals: Goal[];
    mediumTermGoals: Goal[];
    longTermGoals: Goal[];
    recommendedStreams?: Stream[];
    recommendedColleges?: College[];
    upcomingExams: Exam[];
    resources: Resource[];
    timeline: TimelineEvent[];
    actionPlan: ActionPlan;
}

export interface Goal {
    title: string;
    description: string;
    deadline: string;
    steps: string[];
    resources: Resource[];
}

export interface TimelineEvent {
    date: string;
    title: string;
    description: string;
    type: 'EXAM' | 'APPLICATION' | 'RESULT' | 'MILESTONE';
    isCompleted: boolean;
}

export interface ActionPlan {
    daily: string[];
    weekly: string[];
    monthly: string[];
    next30Days: ActionItem[];
    next90Days: ActionItem[];
    next365Days: ActionItem[];
}

export interface ActionItem {
    task: string;
    deadline: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
    category: string;
}

// UPSC Specific Types
export interface UPSCPlan {
    stage: 'PRELIMS' | 'MAINS' | 'INTERVIEW';
    yearWisePlan: YearPlan[];
    dailySchedule: DailySchedule;
    weeklyTargets: WeeklyTarget[];
    subjects: UPSCSubject[];
    currentAffairs: CurrentAffairsSource[];
    optionalSubject?: string;
    mockTests: MockTestPlan[];
}

export interface YearPlan {
    year: number;
    phase: string;
    goals: string[];
    milestones: string[];
}

export interface DailySchedule {
    wakeUpTime: string;
    studyBlocks: { time: string; subject: string; duration: string }[];
    breaks: string[];
    revision: string;
    currentAffairs: string;
    sleepTime: string;
}

export interface WeeklyTarget {
    week: number;
    subjects: { name: string; topics: string[] }[];
    tests: string[];
    revision: string[];
}

export interface UPSCSubject {
    name: string;
    type: 'PRELIMS' | 'MAINS' | 'BOTH';
    books: Resource[];
    youtubeChannels: string[];
    weightage: number;
    difficulty: 'EASY' | 'MODERATE' | 'HARD';
}

export interface CurrentAffairsSource {
    name: string;
    type: 'NEWSPAPER' | 'MAGAZINE' | 'WEBSITE' | 'APP' | 'YOUTUBE';
    url?: string;
    isFree: boolean;
    frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY';
}

export interface MockTestPlan {
    examType: 'PRELIMS' | 'MAINS';
    provider: string;
    testsPerMonth: number;
    startMonth: string;
}

// API Response Types
export interface APIResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
}

// Form Types
export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
}

export interface ProfileFormData {
    currentStage: EducationStage;
    tenthPercentage?: number;
    twelfthPercentage?: number;
    twelfthStream?: StreamType;
    interests: string[];
    careerGoal?: CareerGoal;
    locationPreference: string[];
}
