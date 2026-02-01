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
    Shield
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { govJobsData, govSalaryComparison } from '@/data/govJobs';

export default function UpscGuidancePageClient() {
    const [selectedJob, setSelectedJob] = useState<string | null>(null);
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    const faqs = [
        {
            question: 'When should I start preparing for UPSC?',
            answer: 'Ideally, start during your graduation (2nd or 3rd year). This gives you enough time to build a strong foundation in General Studies and choose your Optional subject wisely.'
        },
        {
            question: 'Is coaching necessary for UPSC?',
            answer: 'Coaching is helpful for guidance and systematic coverage, but not mandatory. Many toppers have cleared UPSC through self-study using standard books and online resources.'
        },
        {
            question: 'How many attempts are allowed?',
            answer: 'General category candidates: 6 attempts (up to 32 years). OBC: 9 attempts (up to 35 years). SC/ST: Unlimited attempts (up to 37 years). EWS: 6 attempts (up to 32 years).'
        },
        {
            question: 'Which optional subject is best?',
            answer: 'Choose a subject you are interested in and have access to study material/guidance. Popular choices involve Sociology, Geography, PSIR, Public Administration, and Anthropology.'
        },
        {
            question: 'How to manage current affairs?',
            answer: 'Read one standard newspaper (The Hindu or Indian Express) daily. Supplement it with monthly current affairs magazines (like Vision IAS or Insights) and daily quizzes.'
        }
    ];

    const selectedJobData = selectedJob
        ? govJobsData.find(j => j.id === selectedJob)
        : null;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-500 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />

                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <Shield className="w-4 h-4" />
                            UPSC Civil Services Guide
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Serve the Nation with Pride & Prestige
                        </h1>
                        <p className="text-xl text-orange-50 mb-8">
                            The ultimate guide to becoming an IAS, IPS, or Civil Servant.
                            Understand the exam, strategy, roles, and responsibilities.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/assessment">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-white text-orange-700 hover:bg-orange-50"
                                    rightIcon={<ArrowRight className="w-5 h-5" />}
                                >
                                    Check Eligibility
                                </Button>
                            </Link>
                            <Button variant="glass" size="lg" rightIcon={<Download className="w-5 h-5" />}>
                                Download Syllabus PDF
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Service Selection Section */}
            <section className="section-padding container-main">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <Badge variant="primary" className="mb-4">Civil Services & More</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Explore Top Government Careers
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Detailed insights into IAS, IPS, IFS, and other Group A/B services.
                    </p>
                </motion.div>

                {/* Service Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {govJobsData.slice(0, 6).map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                variant="interactive"
                                className={`cursor-pointer h-full ${selectedJob === job.id ? 'ring-2 ring-orange-500 border-orange-500' : ''}`}
                                onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold text-lg">
                                        {job.id.substring(0, 3).toUpperCase()}
                                    </div>
                                    <Badge variant={job.difficulty === 'Very Hard' ? 'danger' : 'warning'} size="sm">
                                        {job.difficulty}
                                    </Badge>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                    {job.name}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                                    {job.description}
                                </p>
                                <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
                                    <p className="text-xs font-semibold text-slate-500 mb-1">ELIGIBILITY</p>
                                    <p className="text-sm text-slate-700 dark:text-slate-300">{job.eligibility.qualification}</p>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Selected Job Details */}
                {selectedJobData && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8"
                    >
                        <Card variant="accent" padding="lg" className="border-orange-200 dark:border-orange-900/50 bg-orange-50/50 dark:bg-orange-950/10">
                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Left Column */}
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                        {selectedJobData.name}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 mb-6">{selectedJobData.description}</p>

                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Key Responsibilities</h4>
                                        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-orange-100 dark:border-orange-900/30">
                                            <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                                                "{selectedJobData.jobProfile}"
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl">
                                            <p className="text-xs text-slate-500 mb-1">AGE LIMIT</p>
                                            <p className="font-bold text-slate-900 dark:text-white">
                                                {selectedJobData.eligibility.minAge} - {selectedJobData.eligibility.maxAge} Years
                                            </p>
                                        </div>
                                        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl">
                                            <p className="text-xs text-slate-500 mb-1">STARTING SALARY</p>
                                            <p className="font-bold text-slate-900 dark:text-white">
                                                {selectedJobData.salary.basicPay}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div>
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Selection Process</h4>
                                        <div className="flex flex-col gap-2">
                                            {selectedJobData.selectionProcess.map((step, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 rounded-lg">
                                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400 flex items-center justify-center text-xs font-bold">
                                                        {i + 1}
                                                    </span>
                                                    <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                                                        {step}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Perks & Benefits</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedJobData.perks.slice(0, 5).map((perk, i) => (
                                                <Badge key={i} variant="success">{perk}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </section>

            {/* Salary Table */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-12"
                    >
                        <Badge variant="accent" className="mb-4">Pay Scale</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Government Salary Structure
                        </h2>
                    </motion.div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-slate-200 dark:border-slate-700">
                                    <th className="py-4 px-4 text-left font-bold text-slate-900 dark:text-white">Post / Rank</th>
                                    <th className="py-4 px-4 text-center font-bold text-slate-900 dark:text-white">Pay Level</th>
                                    <th className="py-4 px-4 text-right font-bold text-slate-900 dark:text-white">Basic Pay</th>
                                    <th className="py-4 px-4 text-right font-bold text-slate-900 dark:text-white">Approx Gross Salary</th>
                                </tr>
                            </thead>
                            <tbody>
                                {govSalaryComparison.map((row, i) => (
                                    <tr key={i} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                        <td className="py-4 px-4 font-medium text-slate-900 dark:text-white">{row.post}</td>
                                        <td className="py-4 px-4 text-center text-slate-600 dark:text-slate-400">
                                            <Badge variant="outline">{row.level}</Badge>
                                        </td>
                                        <td className="py-4 px-4 text-right text-slate-700 dark:text-slate-300 font-mono">{row.basic}</td>
                                        <td className="py-4 px-4 text-right text-emerald-600 font-bold font-mono">{row.gross}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding container-main">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <Badge variant="primary" className="mb-4">FAQ</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        UPSC & Govt Jobs FAQ
                    </h2>
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <Card key={index} variant="default" padding="none" className="overflow-hidden">
                            <button
                                className="w-full p-6 text-left flex items-center justify-between"
                                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                            >
                                <span className="font-semibold text-slate-900 dark:text-white pr-4">
                                    {faq.question}
                                </span>
                                {expandedFaq === index ? (
                                    <ChevronUp className="w-5 h-5 text-orange-500 flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                )}
                            </button>
                            {expandedFaq === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    className="px-6 pb-6 text-slate-600 dark:text-slate-400"
                                >
                                    {faq.answer}
                                </motion.div>
                            )}
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
