'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Search,
    Filter,
    MapPin,
    GraduationCap,
    TrendingUp,
    DollarSign,
    Star,
    ExternalLink,
    ChevronDown,
    X,
    Building2,
    Users
} from 'lucide-react';
import { Button, Card, Badge, Input, Select } from '@/components/ui';
import { collegesData, stateWiseColleges } from '@/data/colleges';
import { formatCurrency, formatNumber } from '@/lib/utils';

export default function CollegesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState<string>('all');
    const [selectedState, setSelectedState] = useState<string>('all');
    const [selectedStream, setSelectedStream] = useState<string>('all');
    const [showFilters, setShowFilters] = useState(false);

    const uniqueTypes = useMemo(() =>
        [...new Set(collegesData.map(c => c.type))],
        []
    );

    const uniqueStates = useMemo(() =>
        [...new Set(collegesData.map(c => c.state))],
        []
    );

    const uniqueStreams = useMemo(() =>
        [...new Set(collegesData.flatMap(c => c.streams))],
        []
    );

    const filteredColleges = useMemo(() => {
        return collegesData.filter(college => {
            const matchesSearch =
                college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                college.shortName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                college.city.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesType = selectedType === 'all' || college.type === selectedType;
            const matchesState = selectedState === 'all' || college.state === selectedState;
            const matchesStream = selectedStream === 'all' || college.streams.includes(selectedStream);

            return matchesSearch && matchesType && matchesState && matchesStream;
        });
    }, [searchQuery, selectedType, selectedState, selectedStream]);

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedType('all');
        setSelectedState('all');
        setSelectedStream('all');
    };

    const activeFiltersCount = [
        selectedType !== 'all',
        selectedState !== 'all',
        selectedStream !== 'all'
    ].filter(Boolean).length;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero Section */}
            <section className="relative pt-32 pb-16 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="container-main relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <Badge variant="glass" className="mb-6">
                            <Building2 className="w-4 h-4" />
                            College Finder
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Find Your Dream College
                        </h1>
                        <p className="text-xl text-blue-100 mb-8">
                            Explore {collegesData.length}+ top colleges across India. Filter by type, location,
                            stream, and more to find the perfect match for your career goals.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Search & Filters */}
            <section className="container-main -mt-8 relative z-20 mb-8">
                <Card variant="elevated" padding="lg" className="shadow-xl">
                    {/* Search Bar */}
                    <div className="flex gap-4 mb-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search colleges by name or city..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-slate-100 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-violet-500 text-slate-900 dark:text-white"
                            />
                        </div>
                        <Button
                            variant={showFilters ? 'primary' : 'outline'}
                            onClick={() => setShowFilters(!showFilters)}
                            leftIcon={<Filter className="w-5 h-5" />}
                        >
                            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                        </Button>
                    </div>

                    {/* Filters */}
                    {showFilters && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="pt-4 border-t border-slate-200 dark:border-slate-700"
                        >
                            <div className="grid md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        College Type
                                    </label>
                                    <select
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-violet-500"
                                    >
                                        <option value="all">All Types</option>
                                        {uniqueTypes.map(type => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        State
                                    </label>
                                    <select
                                        value={selectedState}
                                        onChange={(e) => setSelectedState(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-violet-500"
                                    >
                                        <option value="all">All States</option>
                                        {uniqueStates.map(state => (
                                            <option key={state} value={state}>{state}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                        Stream
                                    </label>
                                    <select
                                        value={selectedStream}
                                        onChange={(e) => setSelectedStream(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border-0 rounded-xl focus:ring-2 focus:ring-violet-500"
                                    >
                                        <option value="all">All Streams</option>
                                        {uniqueStreams.map(stream => (
                                            <option key={stream} value={stream}>{stream}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            {activeFiltersCount > 0 && (
                                <div className="mt-4 flex justify-end">
                                    <Button variant="ghost" size="sm" onClick={clearFilters} leftIcon={<X className="w-4 h-4" />}>
                                        Clear All Filters
                                    </Button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </Card>
            </section>

            {/* Results */}
            <section className="container-main pb-16">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-600 dark:text-slate-400">
                        Showing <span className="font-semibold text-slate-900 dark:text-white">{filteredColleges.length}</span> colleges
                    </p>
                </div>

                {/* College Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredColleges.map((college, index) => (
                        <motion.div
                            key={college.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card variant="interactive" className="h-full flex flex-col">
                                {/* Header */}
                                <div className="flex items-start justify-between gap-3 mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Badge
                                                variant={college.category === 'Government' ? 'success' : 'primary'}
                                                size="sm"
                                            >
                                                {college.type}
                                            </Badge>
                                            {college.nirfRank && college.nirfRank <= 10 && (
                                                <Badge variant="warning" size="sm">
                                                    <Star className="w-3 h-3" /> Top {college.nirfRank}
                                                </Badge>
                                            )}
                                        </div>
                                        <h3 className="font-bold text-slate-900 dark:text-white line-clamp-2">
                                            {college.shortName || college.name}
                                        </h3>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                                    <MapPin className="w-4 h-4" />
                                    {college.city}, {college.state}
                                </div>

                                {/* Streams */}
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {college.streams.slice(0, 3).map(stream => (
                                        <span key={stream} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                            {stream}
                                        </span>
                                    ))}
                                    {college.streams.length > 3 && (
                                        <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs text-slate-500">
                                            +{college.streams.length - 3}
                                        </span>
                                    )}
                                </div>

                                {/* Stats */}
                                <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                    <div>
                                        <p className="text-xs text-slate-500 mb-0.5">Avg Package</p>
                                        <p className="font-semibold text-emerald-600 text-sm">
                                            {formatCurrency(college.placements.averagePackage)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 mb-0.5">Placement</p>
                                        <p className="font-semibold text-blue-600 text-sm">
                                            {college.placements.placementRate}%
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                                    <Button variant="primary" size="sm" className="flex-1">
                                        View Details
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => window.open(college.website, '_blank')}
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredColleges.length === 0 && (
                    <div className="text-center py-16">
                        <GraduationCap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                            No colleges found
                        </h3>
                        <p className="text-slate-500 mb-4">
                            Try adjusting your search or filters
                        </p>
                        <Button variant="primary" onClick={clearFilters}>
                            Clear Filters
                        </Button>
                    </div>
                )}
            </section>

            {/* State-wise Stats */}
            <section className="section-padding bg-white dark:bg-slate-900">
                <div className="container-main">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <Badge variant="accent" className="mb-4">Coverage</Badge>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                            Colleges Across All States
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Our database covers thousands of colleges across India
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {Object.entries(stateWiseColleges).slice(0, 12).map(([state, count]) => (
                            <div key={state} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                                <p className="text-2xl font-bold text-violet-600">{count}+</p>
                                <p className="text-sm text-slate-500 truncate">{state}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
