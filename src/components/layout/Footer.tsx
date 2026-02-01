'use client';

import Link from 'next/link';
import {
    GraduationCap,
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube,
    ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const footerLinks = {
    guidance: [
        { name: '10th Class Guide', href: '/guidance/10th' },
        { name: '12th Class Guide', href: '/guidance/12th' },
        { name: 'Degree Career Guide', href: '/guidance/degree' },
        { name: 'UPSC Preparation', href: '/guidance/upsc' },
        { name: 'Government Jobs', href: '/govt-jobs' },
        { name: 'Internships', href: '/internships' },
    ],
    resources: [
        { name: 'Colleges Database', href: '/colleges' },
        { name: 'Entrance Exams', href: '/exams' },
        { name: 'Free Study Material', href: '/resources' },
        { name: 'Career Assessment', href: '/assessment' },
        { name: 'PDF Roadmap', href: '/roadmap' },
        { name: 'Blog', href: '/blog' },
    ],
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'FAQ', href: '/faq' },
    ],
};

const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
];

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
            </div>

            <div className="container-main relative">
                {/* Newsletter Section */}
                <div className="py-12 border-b border-slate-800">
                    <div className="max-w-2xl mx-auto text-center">
                        <h3 className="text-2xl font-bold mb-2">
                            Get Personalized Career Updates
                        </h3>
                        <p className="text-slate-400 mb-6">
                            Subscribe to receive exam dates, college admissions, and career tips directly in your inbox.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                            />
                            <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                                Subscribe
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Main Footer Content */}
                <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
                                <GraduationCap className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <span className="text-xl font-bold">CareerAI</span>
                                <p className="text-xs text-slate-400">Your AI Career Mentor</p>
                            </div>
                        </Link>
                        <p className="text-slate-400 mb-6 max-w-sm">
                            India{`'`}s most advanced AI-powered career guidance platform.
                            Helping students make informed decisions from 10th class to UPSC.
                        </p>
                        <div className="space-y-3">
                            <a href="mailto:support@careerai.in" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                                <Mail className="w-5 h-5" />
                                support@careerai.in
                            </a>
                            <a href="tel:+911234567890" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                                <Phone className="w-5 h-5" />
                                +91 123 456 7890
                            </a>
                            <p className="flex items-center gap-3 text-slate-400">
                                <MapPin className="w-5 h-5" />
                                Vizag, Andhra Pradesh, India
                            </p>
                        </div>
                    </div>

                    {/* Guidance Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Guidance</h4>
                        <ul className="space-y-3">
                            {footerLinks.guidance.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Resources</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-400 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} CareerAI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                                aria-label={social.name}
                            >
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
