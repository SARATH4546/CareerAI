import { Metadata } from 'next';
import LoginPageClient from './page.client';

export const metadata: Metadata = {
    title: "Login | CareerCompass",
    description: "Secure login to your CareerCompass account.",
};

export default function LoginPage() {
    return <LoginPageClient />;
}
