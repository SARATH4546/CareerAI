'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Search,
    Filter,
    Briefcase,
    DollarSign,
    Star,
    ChevronDown,
    ChevronUp,
    X,
    Shield,
    Building,
    GraduationCap,
    Clock,
    Target,
    Users,
    Award
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { govJobsData, govSalaryComparison } from '@/data/govJobs';
import { formatCurrency } from '@/lib/utils';

export default function GovJobsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [expandedJob, setExpandedJob] = useState<string | null>(null);

    const categories = [
        { value: 'all', label: 'All Jobs', icon: Briefcase },
        { value: 'GROUP_A', label: 'Group A', icon: Award },
        { value: 'BANKING', label: 'Banking', icon: Building },
        { value: 'PSU', label: 'PSU', icon: Shield },
        { value: 'DEFENCE', label: 'Defence', icon: Shield },
        { value: 'RAILWAY', label: 'Railway', icon: Target }
    ];

    const filteredJobs = useMemo(() => {
        return govJobsData.filter(job => {
            const matchesSearch =
                job.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                job.department.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-16 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <Shield className="w-4 h-4" />
                            Government Jobs
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Your Gateway to Government Jobs
                        </h1>
                        <p className="text-xl text-emerald-100 mb-8">
                            Explore top government job opportunities from IAS to Banking.
                            Get complete details about eligibility, exams, salary, and career growth.
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-8">
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-3xl font-bold">{govJobsData.length}</p>
                                <p className="text-emerald-100 text-sm">Job Profiles</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-3xl font-bold">₹2.5L+</p>
                                <p className="text-emerald-100 text-sm">Max Salary</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-3xl font-bold">10+</p>
                                <p className="text-emerald-100 text-sm">Exam Types</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Categories */}
            <section className="container-main -mt-8 relative z-20 mb-8">
                <Card variant="elevated" padding="md" className="shadow-xl">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((cat) => (
                            <button
                                key={cat.value}
                                onClick={() => setSelectedCategory(cat.value)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${selectedCategory === cat.value
                                        ? 'bg-emerald-600 text-white'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                {cat.label}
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
                        placeholder="Search government jobs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
                    />
                </div>
            </section>

            {/* Job Cards */}
            <section className="container-main pb-16">
                <div className="space-y-6">
                    {filteredJobs.map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card variant="default" padding="none" className="overflow-hidden">
                                {/* Job Header */}
                                <div
                                    className="p-6 cursor-pointer"
                                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                                <Badge
                                                    variant={
                                                        job.category === 'GROUP_A' ? 'success' :
                                                            job.category === 'BANKING' ? 'primary' :
                                                                job.category === 'DEFENCE' ? 'danger' :
                                                                    'accent'
                                                    }
                                                >
                                                    {job.category.replace('_', ' ')}
                                                </Badge>
                                                <Badge variant={
                                                    job.difficulty === 'Very Hard' ? 'danger' :
                                                        job.difficulty === 'Hard' ? 'warning' :
                                                            'success'
                                                } size="sm">
                                                    {job.difficulty}
                                                </Badge>
                                            </div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                                                {job.name}
                                            </h3>
                                            <p className="text-slate-500 text-sm">{job.department}</p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm text-slate-500">Salary Range</p>
                                            <p className="font-bold text-emerald-600">{job.salary.inHand}</p>
                                        </div>

                                        <div className="flex items-center">
                                            {expandedJob === job.id ? (
                                                <ChevronUp className="w-6 h-6 text-slate-400" />
                                            ) : (
                                                <ChevronDown className="w-6 h-6 text-slate-400" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Quick Info */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <GraduationCap className="w-4 h-4 text-violet-500" />
                                            {job.eligibility.qualification.slice(0, 20)}...
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Clock className="w-4 h-4 text-blue-500" />
                                            Age: {job.eligibility.minAge}-{job.eligibility.maxAge}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <Target className="w-4 h-4 text-emerald-500" />
                                            {job.exams[0]}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <DollarSign className="w-4 h-4 text-amber-500" />
                                            {job.salary.payLevel}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                {expandedJob === job.id && (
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
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">About This Job</h4>
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">{job.description}</p>
                                                </div>

                                                {/* Eligibility */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Eligibility</h4>
                                                    <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                                                        <li>• Education: {job.eligibility.qualification}</li>
                                                        <li>• Age: {job.eligibility.minAge} - {job.eligibility.maxAge} years</li>
                                                        {job.eligibility.physicalRequirements && (
                                                            <li>• Physical: {job.eligibility.physicalRequirements}</li>
                                                        )}
                                                    </ul>
                                                </div>

                                                {/* Selection Process */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Selection Process</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {job.selectionProcess.map((step, i) => (
                                                            <Badge key={i} variant="outline" size="sm">{i + 1}. {step}</Badge>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Column */}
                                            <div className="space-y-6">
                                                {/* Salary Details */}
                                                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl">
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Salary Breakdown</h4>
                                                    <div className="space-y-2 text-sm">
                                                        <div className="flex justify-between">
                                                            <span className="text-slate-600">Basic Pay</span>
                                                            <span className="font-medium">{job.salary.basicPay}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-slate-600">Gross Salary</span>
                                                            <span className="font-medium">{job.salary.grossSalary}</span>
                                                        </div>
                                                        <div className="flex justify-between border-t pt-2">
                                                            <span className="font-semibold text-slate-900 dark:text-white">In-Hand</span>
                                                            <span className="font-bold text-emerald-600">{job.salary.inHand}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Perks */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Perks & Benefits</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {job.perks.map((perk, i) => (
                                                            <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                                                ✓ {perk}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Career Growth */}
                                                <div>
                                                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Career Growth</h4>
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                                        {job.careerGrowth[0]}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                                            <Link href={`/exams?exam=${job.exams[0]}`}>
                                                <Button variant="primary">
                                                    Exam Preparation Guide
                                                </Button>
                                            </Link>
                                            <Button variant="outline">
                                                Download Syllabus PDF
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredJobs.length === 0 && (
                    <div className="text-center py-16">
                        <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                            No jobs found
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

            {/* Salary Comparison */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <Badge variant="success" className="mb-4">Salary Guide</Badge>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                            Government Salary Comparison
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Compare salaries across different government positions
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-700">
                                    <th className="py-4 px-4 text-left font-semibold text-slate-900 dark:text-white">Post</th>
                                    <th className="py-4 px-4 text-left font-semibold text-slate-900 dark:text-white">Pay Level</th>
                                    <th className="py-4 px-4 text-left font-semibold text-slate-900 dark:text-white">Basic Pay</th>
                                    <th className="py-4 px-4 text-left font-semibold text-slate-900 dark:text-white">Gross Salary</th>
                                </tr>
                            </thead>
                            <tbody>
                                {govSalaryComparison.map((row, i) => (
                                    <tr key={i} className="border-b border-slate-100 dark:border-slate-800">
                                        <td className="py-4 px-4 font-medium text-slate-900 dark:text-white">{row.post}</td>
                                        <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{row.level}</td>
                                        <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{row.basic}</td>
                                        <td className="py-4 px-4 font-semibold text-emerald-600">{row.gross}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
}
