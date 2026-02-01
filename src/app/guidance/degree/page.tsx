import { Metadata } from 'next';
import DegreeGuidancePageClient from './page.client';

export const metadata: Metadata = {
    title: "Career Options After Degree / B.Tech | CareerCompass",
    description: "Explore career paths after graduation. B.Tech, Degree, Higher Studies, and Job opportunities explained.",
    openGraph: {
        title: "Career Options After Degree | CareerCompass",
        description: "Guide to careers after graduation.",
    }
};

export default function DegreeGuidancePage() {
    return <DegreeGuidancePageClient />;
}
