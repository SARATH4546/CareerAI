import { Metadata } from 'next';
import TenthGuidancePageClient from './page.client';

export const metadata: Metadata = {
    title: "Career Guidance After 10th Class | CareerCompass",
    description: "Explore the best streams (MPC, BiPC, MEC, CEC) and career options after 10th class. Make an informed decision for your future.",
    openGraph: {
        title: "Career Guidance After 10th | CareerCompass",
        description: "Detailed guide on choosing the right stream after 10th class.",
    }
};

export default function TenthGuidancePage() {
    return <TenthGuidancePageClient />;
}
