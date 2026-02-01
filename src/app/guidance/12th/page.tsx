import { Metadata } from 'next';
import TwelfthGuidancePageClient from './page.client';

export const metadata: Metadata = {
    title: "Career Options After 12th Class | CareerCompass",
    description: "Discover top career paths, entrance exams, and colleges after 12th class for Engineering, Medical, Commerce, and Arts students.",
    openGraph: {
        title: "Career Options After 12th | CareerCompass",
        description: "Comprehensive guide to careers after 12th class.",
    }
};

export default function TwelfthGuidancePage() {
    return <TwelfthGuidancePageClient />;
}
