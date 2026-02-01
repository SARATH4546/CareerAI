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
    Target,
    Clock,
    AlertTriangle,
    Lightbulb
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { examsData } from '@/data/exams';

export default function TwelfthGuidancePageClient() {
    const [selectedPath, setSelectedPath] = useState<string | null>('engineering');
    const [expandedExam, setExpandedExam] = useState<string | null>(null);

    const careerPaths = [
        {
            id: 'engineering',
            name: 'Engineering',
            stream: 'MPC',
            icon: '⚙️',
            description: 'Design, build, and innovate technology solutions',
            topExams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'State CETs'],
            duration: '4 years (B.Tech)',
            avgSalary: '₹6-25 LPA',
            topColleges: ['IIT Bombay', 'IIT Delhi', 'NIT Trichy', 'BITS Pilani'],
            careers: ['Software Engineer', 'Data Scientist', 'AI/ML Engineer', 'Product Manager']
        },
        {
            id: 'medical',
            name: 'Medical & Healthcare',
            stream: 'BiPC',
            icon: '⚕️',
            description: 'Heal people and advance medical science',
            topExams: ['NEET UG', 'AIIMS', 'JIPMER'],
            duration: '5.5 years (MBBS)',
            avgSalary: '₹8-50 LPA',
            topColleges: ['AIIMS Delhi', 'CMC Vellore', 'AFMC Pune', 'JIPMER'],
            careers: ['Doctor', 'Surgeon', 'Medical Researcher', 'Healthcare Admin']
        },
        {
            id: 'commerce',
            name: 'Commerce & Finance',
            stream: 'MEC/CEC',
            icon: '📊',
            description: 'Master the world of business and finance',
            topExams: ['CA Foundation', 'CUET', 'IPM', 'CAT (later)'],
            duration: '3-5 years',
            avgSalary: '₹7-25 LPA',
            topColleges: ['SRCC', 'LSR', 'St. Xavier\'s', 'Christ University'],
            careers: ['CA', 'Investment Banker', 'Financial Analyst', 'Management Consultant']
        },
        {
            id: 'law',
            name: 'Law',
            stream: 'Any',
            icon: '⚖️',
            description: 'Uphold justice and practice law',
            topExams: ['CLAT', 'AILET', 'LSAT India'],
            duration: '5 years (BA LLB)',
            avgSalary: '₹5-50 LPA',
            topColleges: ['NLSIU Bangalore', 'NALSAR', 'NLU Delhi', 'NUJS Kolkata'],
            careers: ['Corporate Lawyer', 'Litigation', 'Judge', 'Legal Advisor']
        },
        {
            id: 'design',
            name: 'Design & Architecture',
            stream: 'MPC/Arts',
            icon: '🎨',
            description: 'Create visual solutions and design spaces',
            topExams: ['NID DAT', 'NIFT', 'UCEED', 'JEE Paper 2'],
            duration: '4-5 years',
            avgSalary: '₹4-20 LPA',
            topColleges: ['NID Ahmedabad', 'NIFT Delhi', 'SPA Delhi', 'IIT IDC'],
            careers: ['UX Designer', 'Architect', 'Fashion Designer', 'Product Designer']
        },
        {
            id: 'government',
            name: 'Government Services',
            stream: 'Any',
            icon: '🏛️',
            description: 'Serve the nation through civil services',
            topExams: ['UPSC CSE', 'State PSC', 'SSC CGL', 'Bank PO'],
            duration: 'Graduation + 2-3 years prep',
            avgSalary: '₹6-30 LPA + Benefits',
            topColleges: ['Any recognized university'],
            careers: ['IAS', 'IPS', 'IFS', 'State Services']
        }
    ];

    const timeline = [
        {
            month: 'April-May',
            title: 'Finish 12th & Prepare',
            description: 'Focus on board exams, complete syllabus revision, practice mock tests'
        },
        {
            month: 'May-June',
            title: 'Entrance Exams',
            description: 'JEE Main, NEET, CLAT, CUET and other major exams'
        },
        {
            month: 'June-July',
            title: 'Results & Counselling',
            description: 'Check results, register for counselling, document verification'
        },
        {
            month: 'July-August',
            title: 'Seat Allotment',
            description: 'JoSAA, NEET counselling, college admissions'
        },
        {
            month: 'August-September',
            title: 'College Starts',
            description: 'Join your chosen institution, begin new journey'
        }
    ];

    const tips = [
        {
            title: 'Don\'t put all eggs in one basket',
            description: 'Apply to multiple colleges and appear for backup exams. Have Plan B ready.'
        },
        {
            title: 'Research colleges thoroughly',
            description: 'Check placements, faculty, infrastructure, location, and alumni network before choosing.'
        },
        {
            title: 'Consider your financial situation',
            description: 'Government colleges are affordable. Look for scholarships in private colleges.'
        },
        {
            title: 'Passion over pressure',
            description: 'Choose a field you\'re interested in, not just what parents or friends suggest.'
        },
        {
            title: 'Gap year is okay',
            description: 'If needed, take a gap year to prepare better rather than settling for less.'
        }
    ];

    const selectedPathData = careerPaths.find(p => p.id === selectedPath);
    const relevantExams = examsData.filter(exam =>
        selectedPathData?.topExams.some(e => exam.name.includes(e.split(' ')[0]))
    );

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <GraduationCap className="w-4 h-4" />
                            12th Class Career Guide
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            After 12th? Your Career Starts Here
                        </h1>
                        <p className="text-xl text-blue-100 mb-8">
                            The choices you make now will shape your entire career. Let us help you
                            navigate entrance exams, college admissions, and career paths.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/assessment">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-white text-indigo-700"
                                    rightIcon={<ArrowRight className="w-5 h-5" />}
                                >
                                    Get Personalized Recommendations
                                </Button>
                            </Link>
                            <Link href="/exams">
                                <Button variant="glass" size="lg" rightIcon={<BookOpen className="w-5 h-5" />}>
                                    Explore Entrance Exams
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Career Paths Section */}
            <section className="section-padding container-main">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <Badge variant="primary" className="mb-4">Career Paths</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Choose Your Path After 12th
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Click on any career path to explore exams, colleges, and opportunities
                    </p>
                </motion.div>

                {/* Path Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {careerPaths.map((path, index) => (
                        <motion.div
                            key={path.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                variant="interactive"
                                className={`cursor-pointer h-full ${selectedPath === path.id ? 'ring-2 ring-indigo-500 border-indigo-500' : ''}`}
                                onClick={() => setSelectedPath(path.id)}
                            >
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-4xl">{path.icon}</span>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                            {path.name}
                                        </h3>
                                        <Badge variant="outline" size="sm">{path.stream}</Badge>
                                    </div>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                                    {path.description}
                                </p>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">{path.duration}</span>
                                    <span className="font-semibold text-emerald-600">{path.avgSalary}</span>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Selected Path Details */}
                {selectedPathData && (
                    <motion.div
                        key={selectedPath}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8"
                    >
                        <Card variant="accent" padding="lg" className="border-indigo-200 dark:border-indigo-800">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-5xl">{selectedPathData.icon}</span>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                                        {selectedPathData.name}
                                    </h3>
                                    <p className="text-slate-500">Duration: {selectedPathData.duration} | Avg Salary: {selectedPathData.avgSalary}</p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Left Column */}
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                        <BookOpen className="w-5 h-5 text-indigo-500" />
                                        Top Entrance Exams
                                    </h4>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {selectedPathData.topExams.map((exam, i) => (
                                            <Badge key={i} variant="primary">{exam}</Badge>
                                        ))}
                                    </div>

                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                        <GraduationCap className="w-5 h-5 text-indigo-500" />
                                        Top Colleges
                                    </h4>
                                    <ul className="space-y-2 mb-6">
                                        {selectedPathData.topColleges.map((college, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                                <Star className="w-4 h-4 text-amber-500" />
                                                {college}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Right Column */}
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                        <Briefcase className="w-5 h-5 text-indigo-500" />
                                        Career Options
                                    </h4>
                                    <div className="grid grid-cols-2 gap-2 mb-6">
                                        {selectedPathData.careers.map((career, i) => (
                                            <div key={i} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-center">
                                                {career}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="p-4 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl text-white">
                                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                                            <Target className="w-5 h-5" />
                                            Quick Action
                                        </h4>
                                        <p className="text-sm text-indigo-100 mb-3">
                                            Get a personalized roadmap for {selectedPathData.name}
                                        </p>
                                        <Link href="/assessment">
                                            <Button variant="secondary" size="sm" className="bg-white text-indigo-600">
                                                Take Assessment
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </section>

            {/* Timeline Section */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-12"
                    >
                        <Badge variant="accent" className="mb-4">Timeline</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Your 12th to College Timeline
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400">
                            Key milestones from board exams to joining college
                        </p>
                    </motion.div>

                    <div className="relative max-w-3xl mx-auto">
                        {/* Timeline line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-violet-500" />

                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-20 pb-8"
                            >
                                <div className="absolute left-4 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm">
                                    {index + 1}
                                </div>
                                <Card variant="default" padding="md">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-1">
                                            <Badge variant="primary" size="sm" className="mb-2">{item.month}</Badge>
                                            <h3 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tips Section */}
            <section className="section-padding container-main">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <Badge variant="warning" className="mb-4">Expert Tips</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Important Things to Remember
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tips.map((tip, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card variant="default" className="h-full">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                                        <Lightbulb className="w-5 h-5 text-amber-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{tip.title}</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">{tip.description}</p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 p-12 text-center text-white overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Confused About Which Path to Take?
                            </h2>
                            <p className="text-xl text-indigo-100 mb-8">
                                Take our AI-powered assessment and get a personalized roadmap
                                based on your interests, marks, and career goals.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <Link href="/assessment">
                                    <Button
                                        variant="secondary"
                                        size="lg"
                                        className="bg-white text-indigo-700"
                                        rightIcon={<ArrowRight className="w-5 h-5" />}
                                    >
                                        Start Career Assessment
                                    </Button>
                                </Link>
                                <Link href="/colleges">
                                    <Button variant="glass" size="lg" rightIcon={<ExternalLink className="w-5 h-5" />}>
                                        Browse Colleges
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
