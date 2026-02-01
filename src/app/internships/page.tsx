'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Search,
    Filter,
    MapPin,
    Clock,
    DollarSign,
    Briefcase,
    ExternalLink,
    Star,
    X,
    Building2,
    Globe,
    Calendar,
    ChevronRight
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { internshipsData, internshipCategories, internshipPlatforms } from '@/data/internships';

export default function InternshipsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedType, setSelectedType] = useState<string>('all');
    const [showFilters, setShowFilters] = useState(false);

    const filteredInternships = useMemo(() => {
        return internshipsData.filter(internship => {
            const matchesSearch =
                internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                internship.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                internship.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesCategory = selectedCategory === 'all' || internship.category === selectedCategory;
            const matchesType = selectedType === 'all' || internship.type === selectedType;

            return matchesSearch && matchesCategory && matchesType;
        });
    }, [searchQuery, selectedCategory, selectedType]);

    const featuredInternships = internshipsData.filter(i => i.featured);

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'Remote': return 'success';
            case 'On-site': return 'primary';
            case 'Hybrid': return 'warning';
            default: return 'default';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-16 bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <Briefcase className="w-4 h-4" />
                            Internship Finder
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Launch Your Career with the Right Internship
                        </h1>
                        <p className="text-xl text-cyan-100 mb-8">
                            Explore {internshipsData.length}+ curated internships from top companies.
                            Filter by role, location, and stipend to find your perfect match.
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-4 mt-8">
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">{internshipsData.length}+</p>
                                <p className="text-cyan-100 text-sm">Internships</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">{internshipCategories.length}</p>
                                <p className="text-cyan-100 text-sm">Categories</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">₹80K</p>
                                <p className="text-cyan-100 text-sm">Top Stipend</p>
                            </div>
                            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl text-center">
                                <p className="text-2xl font-bold">50+</p>
                                <p className="text-cyan-100 text-sm">Companies</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Internships */}
            <section className="container-main -mt-8 relative z-20 mb-8">
                <Card variant="elevated" padding="lg" className="shadow-xl">
                    <div className="flex items-center gap-2 mb-4">
                        <Star className="w-5 h-5 text-amber-500" />
                        <h3 className="font-bold text-slate-900 dark:text-white">Featured Opportunities</h3>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                        {featuredInternships.slice(0, 3).map((internship) => (
                            <div
                                key={internship.id}
                                className="p-4 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 rounded-xl"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <Badge variant={getTypeColor(internship.type)} size="sm">{internship.type}</Badge>
                                    <Badge variant="warning" size="sm"><Star className="w-3 h-3" /> Featured</Badge>
                                </div>
                                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{internship.title}</h4>
                                <p className="text-sm text-slate-500 mb-2">{internship.company}</p>
                                <p className="text-sm font-semibold text-emerald-600">{internship.stipend}</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </section>

            {/* Filters & Search */}
            <section className="container-main mb-8">
                <div className="flex gap-4 mb-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by title, company, or skill..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 text-slate-900 dark:text-white"
                        />
                    </div>
                    <Button
                        variant={showFilters ? 'primary' : 'outline'}
                        onClick={() => setShowFilters(!showFilters)}
                        leftIcon={<Filter className="w-5 h-5" />}
                    >
                        Filters
                    </Button>
                </div>

                {showFilters && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                    >
                        <Card variant="default" padding="md" className="mb-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Category
                                    </label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-cyan-500"
                                    >
                                        <option value="all">All Categories</option>
                                        {internshipCategories.map(cat => (
                                            <option key={cat.name} value={cat.name}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Work Type
                                    </label>
                                    <select
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-cyan-500"
                                    >
                                        <option value="all">All Types</option>
                                        <option value="Remote">Remote</option>
                                        <option value="On-site">On-site</option>
                                        <option value="Hybrid">Hybrid</option>
                                    </select>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </section>

            {/* Internship Cards */}
            <section className="container-main pb-16">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-600 dark:text-slate-400">
                        Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredInternships.length}</span> internships
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredInternships.map((internship, index) => (
                        <motion.div
                            key={internship.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card variant="interactive" className="h-full flex flex-col">
                                {/* Header */}
                                <div className="flex items-start justify-between gap-3 mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Badge variant={getTypeColor(internship.type)} size="sm">
                                                {internship.type}
                                            </Badge>
                                            <Badge variant="outline" size="sm">{internship.category}</Badge>
                                        </div>
                                        <h3 className="font-bold text-slate-900 dark:text-white line-clamp-2">
                                            {internship.title}
                                        </h3>
                                        <p className="text-slate-500 text-sm">{internship.company}</p>
                                    </div>
                                    {internship.featured && (
                                        <Star className="w-5 h-5 text-amber-500 flex-shrink-0" fill="currentColor" />
                                    )}
                                </div>

                                {/* Details */}
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                        <MapPin className="w-4 h-4" />
                                        {internship.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                        <Clock className="w-4 h-4" />
                                        {internship.duration}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                                        <DollarSign className="w-4 h-4" />
                                        {internship.stipend}
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {internship.skills.slice(0, 3).map(skill => (
                                        <span key={skill} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                            {skill}
                                        </span>
                                    ))}
                                    {internship.skills.length > 3 && (
                                        <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-500">
                                            +{internship.skills.length - 3}
                                        </span>
                                    )}
                                </div>

                                {/* Actions */}
                                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        className="flex-1"
                                        onClick={() => window.open(internship.applyUrl, '_blank')}
                                    >
                                        Apply Now
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        Details
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredInternships.length === 0 && (
                    <div className="text-center py-16">
                        <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                            No internships found
                        </h3>
                        <p className="text-slate-500 mb-4">
                            Try adjusting your search or filters
                        </p>
                        <Button
                            variant="primary"
                            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedType('all'); }}
                        >
                            Clear Filters
                        </Button>
                    </div>
                )}
            </section>

            {/* Internship Platforms */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-2xl mx-auto mb-12"
                    >
                        <Badge variant="accent" className="mb-4">More Opportunities</Badge>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                            Top Internship Platforms
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Explore more internships on these popular platforms
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {internshipPlatforms.map((platform, index) => (
                            <motion.a
                                key={platform.name}
                                href={platform.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group"
                            >
                                <Globe className="w-8 h-8 text-cyan-500 mx-auto mb-2" />
                                <p className="font-semibold text-slate-900 dark:text-white text-sm">{platform.name}</p>
                                <p className="text-xs text-slate-500">{platform.type}</p>
                                <ExternalLink className="w-4 h-4 text-slate-400 mx-auto mt-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.a>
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
                    className="text-center max-w-2xl mx-auto mb-12"
                >
                    <Badge variant="primary" className="mb-4">Pro Tips</Badge>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                        How to Land Your Dream Internship
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { title: 'Build Your Portfolio', description: 'Showcase projects, code, and work samples' },
                        { title: 'Network Actively', description: 'Connect with professionals on LinkedIn' },
                        { title: 'Tailor Applications', description: 'Customize resume for each opportunity' },
                        { title: 'Prepare for Interviews', description: 'Practice technical and behavioral questions' }
                    ].map((tip, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card variant="default" className="h-full text-center">
                                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-cyan-600">{index + 1}</span>
                                </div>
                                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{tip.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400">{tip.description}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
