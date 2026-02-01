import { Metadata } from 'next';
import UpscGuidancePageClient from './page.client';

export const metadata: Metadata = {
    title: "UPSC Civil Services Guide | CareerCompass",
    description: "Complete guide to UPSC Civil Services Examination. Syllabus, Books, Strategy, and Preparation tips for IAS/IPS aspirants.",
    openGraph: {
        title: "UPSC Civil Services Guide | CareerCompass",
        description: "Your roadmap to becoming a Civil Servant.",
    }
};

export default function UpscGuidancePage() {
    return <UpscGuidancePageClient />;
}
