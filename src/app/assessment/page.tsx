import { Metadata } from 'next';
import AssessmentPageClient from './page.client';

export const metadata: Metadata = {
    title: "AI Career Assessment | CareerCompass",
    description: "Take our advanced AI-powered career assessment to discover your perfect career path, suitable colleges, and required exams.",
    openGraph: {
        title: "AI Career Assessment | CareerCompass",
        description: "Discover your perfect career path with our AI assessment.",
    }
};

export default function AssessmentPage() {
    return <AssessmentPageClient />;
}
