import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Merge Tailwind classes with clsx
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Format currency in Indian Rupees
export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount);
}

// Format large numbers in Indian format (lakhs, crores)
export function formatIndianNumber(num: number): string {
    if (num >= 10000000) {
        return (num / 10000000).toFixed(2) + ' Cr';
    } else if (num >= 100000) {
        return (num / 100000).toFixed(2) + ' L';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Format date
export function formatDate(date: string | Date): string {
    return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(date));
}

// Calculate percentage
export function calculatePercentage(obtained: number, total: number): number {
    return Math.round((obtained / total) * 100);
}

// Generate initials from name
export function getInitials(name: string): string {
    return name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
}

// Delay utility
export function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Generate unique ID
export function generateId(): string {
    return Math.random().toString(36).substring(2, 9);
}

// Validate email
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone number (Indian)
export function isValidIndianPhone(phone: string): boolean {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Get grade from percentage
export function getGrade(percentage: number): string {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C';
    if (percentage >= 40) return 'D';
    return 'F';
}

// Get color based on score/percentage
export function getScoreColor(score: number): string {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
}

// Get match score label
export function getMatchLabel(score: number): string {
    if (score >= 90) return 'Excellent Match';
    if (score >= 75) return 'Great Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Low Match';
}

// Slugify text
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/--+/g, '-')
        .trim();
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => void>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout | null = null;
    return (...args: Parameters<T>) => {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// Storage utilities
export const storage = {
    get: <T>(key: string): T | null => {
        if (typeof window === 'undefined') return null;
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    set: <T>(key: string, value: T): void => {
        if (typeof window === 'undefined') return;
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove: (key: string): void => {
        if (typeof window === 'undefined') return;
        localStorage.removeItem(key);
    },
};

// Education stage labels
export const educationStageLabels: Record<string, string> = {
    '10TH_COMPLETED': '10th Completed',
    '12TH_COMPLETED': '12th Completed',
    'DIPLOMA': 'Diploma',
    'DEGREE_PURSUING': 'Degree (Pursuing)',
    'DEGREE_COMPLETED': 'Degree Completed',
    'POST_GRADUATE': 'Post Graduate',
    'UPSC_ASPIRANT': 'UPSC Aspirant',
    'WORKING_PROFESSIONAL': 'Working Professional',
};

// Stream labels
export const streamLabels: Record<string, string> = {
    'MPC': 'MPC (Maths, Physics, Chemistry)',
    'BIPC': 'BiPC (Biology, Physics, Chemistry)',
    'MEC': 'MEC (Maths, Economics, Commerce)',
    'CEC': 'CEC (Commerce, Economics, Civics)',
    'HEC': 'HEC (History, Economics, Civics)',
    'ARTS': 'Arts & Humanities',
    'VOCATIONAL': 'Vocational Courses',
    'OTHER': 'Other',
};

// Indian states
export const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Chandigarh', 'Puducherry', 'Jammu and Kashmir', 'Ladakh'
];

// Interest categories
export const interestCategories = [
    { id: 'technology', label: 'Technology & Computers', icon: '💻' },
    { id: 'science', label: 'Science & Research', icon: '🔬' },
    { id: 'medicine', label: 'Medicine & Healthcare', icon: '⚕️' },
    { id: 'engineering', label: 'Engineering & Design', icon: '⚙️' },
    { id: 'business', label: 'Business & Finance', icon: '📈' },
    { id: 'law', label: 'Law & Governance', icon: '⚖️' },
    { id: 'arts', label: 'Arts & Creativity', icon: '🎨' },
    { id: 'education', label: 'Teaching & Education', icon: '📚' },
    { id: 'media', label: 'Media & Communication', icon: '📺' },
    { id: 'sports', label: 'Sports & Fitness', icon: '🏆' },
    { id: 'social', label: 'Social Work & NGO', icon: '🤝' },
    { id: 'agriculture', label: 'Agriculture & Environment', icon: '🌱' },
];
