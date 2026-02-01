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
    Target
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { streamsData, streamComparison } from '@/data/streams';

export default function TenthGuidancePageClient() {
    const [selectedStream, setSelectedStream] = useState<string | null>(null);
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    const faqs = [
        {
            question: 'Which stream should I choose after 10th?',
            answer: 'Choose based on your interests, aptitude, and career goals. If you love mathematics and want to be an engineer, choose MPC. If you want to be a doctor, choose BiPC. For banking/CA, MEC is best. For law/civil services, CEC or Arts work well.'
        },
        {
            question: 'Can I change my stream after 11th?',
            answer: 'Changing stream after 11th is difficult as you\'ll miss fundamentals. However, you can change after 12th. For example, a BiPC student can pursue engineering through some entrance exams, and an MPC student can pursue management.'
        },
        {
            question: 'Is Diploma a good option after 10th?',
            answer: 'Diploma is excellent if you want to start earning early or prefer practical learning. You can do lateral entry to engineering after diploma. Many diploma holders earn well and even start their own businesses.'
        },
        {
            question: 'Which stream has the best job prospects?',
            answer: 'MPC (Engineering) and BiPC (Medical) traditionally have the best job prospects and salaries. However, MEC (Commerce) and Arts also offer excellent careers in banking, law, civil services, and management.'
        },
        {
            question: 'What marks do I need to get into a good college?',
            answer: 'For top colleges, you need 90%+ in 10th. For IITs, you need top JEE rank. For AIIMS, you need top NEET rank. However, marks in 10th matter less for competitive exams - consistent hard work in 11th and 12th is more important.'
        }
    ];

    const selectedStreamData = selectedStream
        ? streamsData.find(s => s.id === selectedStream)
        : null;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <GraduationCap className="w-4 h-4" />
                            10th Class Career Guide
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Completed 10th? Let{`'`}s Choose Your Perfect Stream
                        </h1>
                        <p className="text-xl text-violet-100 mb-8">
                            The most important decision after 10th is choosing the right stream.
                            Our AI-powered guide will help you understand all options and make an informed choice.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/assessment">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-white text-violet-700"
                                    rightIcon={<ArrowRight className="w-5 h-5" />}
                                >
                                    Take Stream Finder Quiz
                                </Button>
                            </Link>
                            <Button variant="glass" size="lg" rightIcon={<Download className="w-5 h-5" />}>
                                Download Guide PDF
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stream Selection Section */}
            <section className="section-padding container-main">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <Badge variant="primary" className="mb-4">Streams After 10th</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        Choose Your Stream Wisely
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Click on any stream to learn about career options, colleges, entrance exams, and more.
                    </p>
                </motion.div>

                {/* Stream Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {streamsData.map((stream, index) => (
                        <motion.div
                            key={stream.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                variant="interactive"
                                className={`cursor-pointer h-full ${selectedStream === stream.id ? 'ring-2 ring-violet-500 border-violet-500' : ''}`}
                                onClick={() => setSelectedStream(selectedStream === stream.id ? null : stream.id)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                                        {stream.name}
                                    </div>
                                    <div className="flex gap-2">
                                        <Badge variant={stream.difficulty === 'Hard' ? 'danger' : stream.difficulty === 'Moderate' ? 'warning' : 'success'} size="sm">
                                            {stream.difficulty}
                                        </Badge>
                                        <Badge variant={stream.jobProspects === 'High' ? 'success' : 'primary'} size="sm">
                                            {stream.jobProspects} Jobs
                                        </Badge>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                    {stream.fullName}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                                    {stream.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {stream.subjects.slice(0, 3).map((subject) => (
                                        <span key={subject} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                            {subject}
                                        </span>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Selected Stream Details */}
                {selectedStreamData && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-8"
                    >
                        <Card variant="accent" padding="lg" className="border-violet-200 dark:border-violet-800">
                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Left Column */}
                                <div>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                                            {selectedStreamData.name}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                                                {selectedStreamData.fullName}
                                            </h3>
                                            <p className="text-slate-500">{selectedStreamData.subjects.join(' • ')}</p>
                                        </div>
                                    </div>

                                    {/* Pros */}
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                                            Advantages
                                        </h4>
                                        <ul className="space-y-2">
                                            {selectedStreamData.pros.slice(0, 5).map((pro, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                                    <Star className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                                    {pro}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Cons */}
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                            <Target className="w-5 h-5 text-amber-500" />
                                            Challenges
                                        </h4>
                                        <ul className="space-y-2">
                                            {selectedStreamData.cons.slice(0, 4).map((con, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 mt-2" />
                                                    {con}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Who Should Choose */}
                                    <div className="p-4 bg-violet-50 dark:bg-violet-950/30 rounded-xl">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                                            <Lightbulb className="w-5 h-5 text-violet-500" />
                                            Best suited for
                                        </h4>
                                        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                            {selectedStreamData.suitableFor.slice(0, 4).map((item, i) => (
                                                <li key={i}>• {item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div>
                                    {/* Career Paths */}
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                            <Briefcase className="w-5 h-5 text-violet-500" />
                                            Top Career Options
                                        </h4>
                                        <div className="space-y-3">
                                            {selectedStreamData.careerPaths.slice(0, 4).map((career, i) => (
                                                <div key={i} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <span className="font-medium text-slate-900 dark:text-white">{career.title}</span>
                                                        <Badge variant="success" size="sm">{career.avgSalary}</Badge>
                                                    </div>
                                                    <p className="text-xs text-slate-500">{career.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Entrance Exams */}
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                            <BookOpen className="w-5 h-5 text-violet-500" />
                                            Entrance Exams
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedStreamData.entranceExams.map((exam, i) => (
                                                <Badge key={i} variant="outline">{exam}</Badge>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Top Colleges */}
                                    <div className="mb-6">
                                        <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                            <GraduationCap className="w-5 h-5 text-violet-500" />
                                            Top Colleges
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedStreamData.topColleges.slice(0, 6).map((college, i) => (
                                                <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                                    {college}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Future Scope */}
                                    <div className="p-4 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl text-white">
                                        <h4 className="font-semibold mb-2 flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5" />
                                            Future Scope
                                        </h4>
                                        <p className="text-sm text-violet-100">
                                            {selectedStreamData.futureScope}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-violet-200 dark:border-violet-800 flex flex-wrap gap-4 justify-center">
                                <Link href="/assessment">
                                    <Button variant="primary" rightIcon={<ArrowRight className="w-5 h-5" />}>
                                        Get Personalized Recommendation
                                    </Button>
                                </Link>
                                <Link href={`/colleges?stream=${selectedStreamData.id}`}>
                                    <Button variant="outline" rightIcon={<ExternalLink className="w-5 h-5" />}>
                                        Browse Colleges
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </section>

            {/* Stream Comparison Table */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-12"
                    >
                        <Badge variant="accent" className="mb-4">Quick Comparison</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                            Compare All Streams at a Glance
                        </h2>
                    </motion.div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-700">
                                    {streamComparison.headers.map((header, i) => (
                                        <th key={i} className={`py-4 px-4 text-left font-semibold text-slate-900 dark:text-white ${i === 0 ? '' : 'text-center'}`}>
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {streamComparison.rows.map((row, i) => (
                                    <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                                        {row.map((cell, j) => (
                                            <td key={j} className={`py-4 px-4 text-sm ${j === 0 ? 'font-medium text-slate-900 dark:text-white' : 'text-center text-slate-600 dark:text-slate-400'}`}>
                                                {cell}
                                            </td>
                                        ))}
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
                        Frequently Asked Questions
                    </h2>
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                variant="default"
                                padding="none"
                                className="overflow-hidden"
                            >
                                <button
                                    className="w-full p-6 text-left flex items-center justify-between"
                                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                                >
                                    <span className="font-semibold text-slate-900 dark:text-white pr-4">
                                        {faq.question}
                                    </span>
                                    {expandedFaq === index ? (
                                        <ChevronUp className="w-5 h-5 text-violet-500 flex-shrink-0" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                                    )}
                                </button>
                                {expandedFaq === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-6 pb-6"
                                    >
                                        <p className="text-slate-600 dark:text-slate-400">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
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
                        className="relative rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-12 text-center text-white overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                Still Confused About Which Stream to Choose?
                            </h2>
                            <p className="text-xl text-violet-100 mb-8">
                                Take our AI-powered assessment and get personalized stream recommendations
                                based on your interests, marks, and career goals.
                            </p>
                            <Link href="/assessment">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-white text-violet-700"
                                    rightIcon={<ArrowRight className="w-5 h-5" />}
                                >
                                    Take Free Assessment Now
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
