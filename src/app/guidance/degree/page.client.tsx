'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    ArrowRight,
    BookOpen,
    GraduationCap,
    Briefcase,
    TrendingUp,
    CheckCircle,
    Star,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    Download,
    Lightbulb,
    Target,
    Code,
    Microscope,
    Landmark
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';

export default function DegreeGuidancePageClient() {
    const [selectedTab, setSelectedTab] = useState<'studies' | 'jobs' | 'govt'>('studies');

    const paths = {
        studies: [
            {
                title: "M.Tech / ME",
                description: "Specialized technical education for deeper knowledge and research. Requires GATE qualification.",
                exams: ["GATE", "BITS HD", "PGEE"],
                careers: "R&D Engineer, Professor, Senior Engineer",
                icon: <Code className="w-6 h-6" />
            },
            {
                title: "MBA / PGDM",
                description: "Leadership and management skills. Shifts career from technical to business side.",
                exams: ["CAT", "GMAT", "XAT", "SNAP"],
                careers: "Product Manager, Consultant, Marketing Manager",
                icon: <TrendingUp className="w-6 h-6" />
            },
            {
                title: "MS Abroad",
                description: "Global exposure and advanced research opportunities. Popular in USA, Germany, UK.",
                exams: ["GRE", "TOEFL", "IELTS"],
                careers: "Data Scientist, AI Engineer, Global Roles",
                icon: <ExternalLink className="w-6 h-6" />
            }
        ],
        jobs: [
            {
                title: "Campus Placements",
                description: "On-campus recruitment by service and product companies.",
                exams: ["Aptitude Tests", "Coding Rounds", "Interviews"],
                careers: "Software Engineer, Analyst, GET",
                icon: <Briefcase className="w-6 h-6" />
            },
            {
                title: "Off-Campus / Startups",
                description: "Apply directly to high-growth startups and product companies via LinkedIn/Portals.",
                exams: ["Personal Projects", "Hackathons", "System Design"],
                careers: "Full Stack Dev, DevOps, Designer",
                icon: <Target className="w-6 h-6" />
            }
        ],
        govt: [
            {
                title: "Civil Services (UPSC)",
                description: "Prestigious administrative roles in government.",
                exams: ["CSE Prelims", "Mains"],
                careers: "IAS, IPS, IFS, IES",
                icon: <Landmark className="w-6 h-6" />
            },
            {
                title: "Banking (PO/Clerk)",
                description: "Stable jobs in public sector banks.",
                exams: ["IBPS PO", "SBI PO", "RBI Grade B"],
                careers: "Bank PO, Assistant Manager",
                icon: <Briefcase className="w-6 h-6" />
            },
            {
                title: "PSUs (GATE)",
                description: "Technical jobs in Navratna companies like ONGC, NTPC.",
                exams: ["GATE"],
                careers: "Executive Engineer, Scientist",
                icon: <Microscope className="w-6 h-6" />
            }
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <GraduationCap className="w-4 h-4" />
                            Guide After Graduation
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Completed Your Degree? Here's What's Next.
                        </h1>
                        <p className="text-xl text-blue-100 mb-8">
                            Whether you want to pursue Higher Studies, get a High-Paying Job, or serve in the Government - we have the perfect roadmap for you.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/assessment">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-white text-blue-700"
                                    rightIcon={<ArrowRight className="w-5 h-5" />}
                                >
                                    Find My Path
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Path Selection */}
            <section className="section-padding container-main">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Explore Your Options</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button
                            variant={selectedTab === 'studies' ? 'primary' : 'outline'}
                            onClick={() => setSelectedTab('studies')}
                            leftIcon={<BookOpen className="w-5 h-5" />}
                        >
                            Higher Studies
                        </Button>
                        <Button
                            variant={selectedTab === 'jobs' ? 'primary' : 'outline'}
                            onClick={() => setSelectedTab('jobs')}
                            leftIcon={<Briefcase className="w-5 h-5" />}
                        >
                            Private Jobs
                        </Button>
                        <Button
                            variant={selectedTab === 'govt' ? 'primary' : 'outline'}
                            onClick={() => setSelectedTab('govt')}
                            leftIcon={<Landmark className="w-5 h-5" />}
                        >
                            Govt Jobs
                        </Button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paths[selectedTab].map((path, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card variant="interactive" className="h-full">
                                <div className="p-3 w-fit rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                                    {path.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{path.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{path.description}</p>

                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 mb-1">KEY EXAMS</p>
                                        <div className="flex flex-wrap gap-2">
                                            {path.exams.map(exam => (
                                                <Badge key={exam} variant="outline" size="sm">{exam}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 mb-1">CAREER ROLES</p>
                                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{path.careers}</p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
