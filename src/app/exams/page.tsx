'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Search,
    Filter,
    BookOpen,
    Calendar,
    Clock,
    Target,
    ChevronDown,
    ChevronUp,
    ExternalLink,
    Download,
    Star,
    AlertTriangle,
    CheckCircle,
    Users
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { examsData, examCalendar } from '@/data/exams';

export default function ExamsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [expandedExam, setExpandedExam] = useState<string | null>(null);

    const categories = [
        { value: 'all', label: 'All Exams', count: examsData.length },
        { value: 'Engineering', label: 'Engineering', count: examsData.filter(e => e.category === 'Engineering').length },
        { value: 'Medical', label: 'Medical', count: examsData.filter(e => e.category === 'Medical').length },
        { value: 'Civil Services', label: 'Civil Services', count: examsData.filter(e => e.category === 'Civil Services').length },
        { value: 'Management', label: 'Management', count: examsData.filter(e => e.category === 'Management').length },
        { value: 'Law', label: 'Law', count: examsData.filter(e => e.category === 'Law').length },
        { value: 'Banking', label: 'Banking', count: examsData.filter(e => e.category === 'Banking').length },
        { value: 'Government', label: 'Government', count: examsData.filter(e => e.category === 'Government').length }
    ];

    const filteredExams = useMemo(() => {
        return examsData.filter(exam => {
            const matchesSearch =
                exam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                exam.fullName.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesCategory = selectedCategory === 'all' || exam.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Easy': return 'success';
            case 'Moderate': return 'warning';
            case 'Hard': return 'danger';
            case 'Very Hard': return 'danger';
            case 'Extremely Hard': return 'danger';
            default: return 'primary';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <BookOpen className="w-4 h-4" />
                            Entrance Exams Guide
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Master Every Entrance Exam
                        </h1>
                        <p className="text-xl text-amber-100 mb-8">
                            Complete guide to {examsData.length}+ entrance exams in India. Get exam patterns,
                            syllabus, preparation tips, and free resources all in one place.
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-4 mt-8">
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">{examsData.length}</p>
                                <p className="text-amber-100 text-sm">Exams Covered</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">7</p>
                                <p className="text-amber-100 text-sm">Categories</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">100+</p>
                                <p className="text-amber-100 text-sm">Free Resources</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">12</p>
                                <p className="text-amber-100 text-sm">Months Calendar</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Category Tabs */}
            <section className="container-main -mt-8 relative z-20 mb-8">
                <Card variant="elevated" padding="md" className="shadow-xl overflow-x-auto">
                    <div className="flex gap-2 min-w-max">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => setSelectedCategory(cat.value)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap ${selectedCategory === cat.value
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                    }`}
                            >
                                {cat.label}
                                <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedCategory === cat.value ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-700'
                                    }`}>
                                    {cat.count}
                                </span>
                            </button>
                        ))}
                    </div>
                </Card>
            </section>

            {/* Search */}
            <section className="container-main mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search exams by name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-amber-500 text-slate-900 dark:text-white"
                    />
                </div>
            </section>

            {/* Exam Cards */}
            <section className="container-main pb-16">
                <div className="space-y-6">
                    {filteredExams.map((exam, index) => (
                        <motion.div
                            key={exam.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card variant="default" padding="none" className="overflow-hidden">
                                {/* Exam Header */}
                                <div
                                    className="p-6 cursor-pointer"
                                    onClick={() => setExpandedExam(expandedExam === exam.id ? null : exam.id)}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                                <Badge variant="primary">{exam.category}</Badge>
                                                <Badge variant={getDifficultyColor(exam.difficulty)} size="sm">
                                                    {exam.difficulty}
                                                </Badge>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                                {exam.name}
                                            </h3>
                                            <p className="text-slate-500 text-sm">{exam.fullName}</p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm text-slate-500">Competition</p>
                                            <p className="font-medium text-amber-600 text-sm">{exam.competitionLevel}</p>
                                        </div>

                                        <div className="flex items-center">
                                            {expandedExam === exam.id ? (
                                                <ChevronUp className="w-6 h-6 text-slate-400" />
                                            ) : (
                                                <ChevronDown className="w-6 h-6 text-slate-400" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Quick Info */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Clock className="w-4 h-4 text-amber-500" />
                                            {exam.examPattern.duration}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Target className="w-4 h-4 text-blue-500" />
                                            {exam.examPattern.totalMarks} Marks
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Calendar className="w-4 h-4 text-emerald-500" />
                                            {exam.importantDates.examDate}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Users className="w-4 h-4 text-violet-500" />
                                            {exam.successRate}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                {expandedExam === exam.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-6 pb-6 border-t border-slate-100 dark:border-slate-800"
                                    >
                                        <div className="grid md:grid-cols-2 gap-6 pt-6">
                                            {/* Left Column */}
                                            <div className="space-y-6">
                                                {/* Description */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">About</h4>
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">{exam.description}</p>
                                                </div>

                                                {/* Eligibility */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Eligibility</h4>
                                                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                                        <li>• Qualification: {exam.eligibility.qualification}</li>
                                                        {exam.eligibility.minPercentage && (
                                                            <li>• Min Percentage: {exam.eligibility.minPercentage}%</li>
                                                        )}
                                                        {exam.eligibility.ageLimit && (
                                                            <li>• Age Limit: {exam.eligibility.ageLimit.max ? `Up to ${exam.eligibility.ageLimit.max} years` : 'No limit'}</li>
                                                        )}
                                                        {exam.eligibility.attempts !== undefined && exam.eligibility.attempts > 0 && (
                                                            <li>• Max Attempts: {exam.eligibility.attempts}</li>
                                                        )}
                                                    </ul>
                                                </div>

                                                {/* Exam Pattern */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Exam Pattern</h4>
                                                    <div className="space-y-2">
                                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                                            Mode: {exam.examPattern.mode} | Duration: {exam.examPattern.duration}
                                                        </p>
                                                        <div className="overflow-x-auto">
                                                            <table className="w-full text-sm">
                                                                <thead>
                                                                    <tr className="border-b dark:border-slate-700">
                                                                        <th className="text-left py-2">Section</th>
                                                                        <th className="text-center py-2">Questions</th>
                                                                        <th className="text-center py-2">Marks</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {exam.examPattern.sections.slice(0, 4).map((section, i) => (
                                                                        <tr key={i} className="border-b dark:border-slate-800">
                                                                            <td className="py-2 text-slate-600 dark:text-slate-400">{section.name}</td>
                                                                            <td className="py-2 text-center">{section.questions}</td>
                                                                            <td className="py-2 text-center">{section.marks}</td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                        {exam.examPattern.negativeMarking > 0 && (
                                                            <p className="text-xs text-amber-600 flex items-center gap-1 mt-2">
                                                                <AlertTriangle className="w-3 h-3" />
                                                                Negative Marking: -{exam.examPattern.negativeMarking} for wrong answers
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Column */}
                                            <div className="space-y-6">
                                                {/* Important Dates */}
                                                <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl">
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                                        <Calendar className="w-5 h-5 text-amber-500" />
                                                        Important Dates {exam.importantDates.isEstimated && '(Estimated)'}
                                                    </h4>
                                                    <div className="space-y-2 text-sm">
                                                        <div className="flex justify-between">
                                                            <span className="text-slate-600">Registration Opens</span>
                                                            <span className="font-medium">{exam.importantDates.registration}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-slate-600">Exam Date</span>
                                                            <span className="font-medium">{exam.importantDates.examDate}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-slate-600">Result</span>
                                                            <span className="font-medium">{exam.importantDates.result}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Preparation Tips */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Preparation Tips</h4>
                                                    <ul className="space-y-2">
                                                        {exam.preparationTips.slice(0, 5).map((tip, i) => (
                                                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                                                <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                                                                {tip}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Free Resources */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Free Resources</h4>
                                                    <div className="space-y-2">
                                                        {exam.freeResources.slice(0, 4).map((resource, i) => (
                                                            <a
                                                                key={i}
                                                                href={resource.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                                                            >
                                                                <Badge variant="outline" size="sm">{resource.type}</Badge>
                                                                <span className="text-sm text-slate-700 dark:text-slate-300 flex-1">{resource.title}</span>
                                                                <ExternalLink className="w-4 h-4 text-slate-400" />
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                                            <Link href="/assessment">
                                                <Button variant="primary">
                                                    Check Eligibility
                                                </Button>
                                            </Link>
                                            <Button variant="outline" leftIcon={<Download className="w-5 h-5" />}>
                                                Download Syllabus
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredExams.length === 0 && (
                    <div className="text-center py-16">
                        <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                            No exams found
                        </h3>
                        <p className="text-slate-500 mb-4">
                            Try adjusting your search or category filter
                        </p>
                        <Button variant="primary" onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}>
                            Clear Filters
                        </Button>
                    </div>
                )}
            </section>

            {/* Exam Calendar */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-2xl mx-auto mb-12"
                    >
                        <Badge variant="accent" className="mb-4">Exam Calendar</Badge>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                            Year-Round Exam Schedule
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Plan your preparation with our month-wise exam calendar
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {examCalendar.map((month, index) => (
                            <motion.div
                                key={month.month}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card variant="default" padding="md" className="h-full">
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-amber-500" />
                                        {month.month}
                                    </h3>
                                    <ul className="space-y-1">
                                        {month.exams.map((exam, i) => (
                                            <li key={i} className="text-sm text-slate-600 dark:text-slate-400">
                                                • {exam}
                                            </li>
                                        ))}
                                    </ul>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
