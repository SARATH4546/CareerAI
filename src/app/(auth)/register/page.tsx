import { Metadata } from 'next';
import RegisterPageClient from './page.client';

export const metadata: Metadata = {
    title: "Create Account | CareerCompass",
    description: "Join CareerCompass today and start your journey to a successful career.",
};

export default function RegisterPage() {
    return <RegisterPageClient />;
}
