'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    FileText,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Target,
    TrendingUp,
} from 'lucide-react';
import { Card } from '@/components/ui';
import api from '@/lib/api';
import { useAuth } from '@/store/useAuth';

export default function AdminAssessmentsPage() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [assessments, setAssessments] = useState<any[]>([]);
    const [careerGoalStats, setCareerGoalStats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<any>(null);

    useEffect(() => {
        if (!user || user.role !== 'ADMIN') {
            router.push('/');
            return;
        }

        fetchAssessments();
        fetchCareerGoalStats();
    }, [user, router, page]);

    const fetchAssessments = async () => {
        try {
            const response = await api.get('/admin/assessments', {
                params: { page, limit: 10 }
            });
            setAssessments(response.data.assessments);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error('Error fetching assessments:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCareerGoalStats = async () => {
        try {
            const response = await api.get('/admin/analytics/career-goals');
            setCareerGoalStats(response.data.slice(0, 5)); // Top 5
        } catch (error) {
            console.error('Error fetching career goal stats:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
            {/* Header */}
            <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        <FileText className="w-6 h-6" />
                        Assessments Analytics
                    </h1>
                    <button
                        onClick={() => logout()}
                        className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-white rounded-lg transition"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </header>

            <div className="container mx-auto px-6 py-8">
                {/* Navigation */}
                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => router.push('/admin')}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white rounded-lg transition"
                    >
                        Dashboard
                    </button>
                    <button
                        onClick={() => router.push('/admin/users')}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white rounded-lg transition"
                    >
                        Users
                    </button>
                    <button
                        onClick={() => router.push('/admin/assessments')}
                        className="px-6 py-3 bg-white/20 backdrop-blur-lg text-white rounded-lg font-semibold"
                    >
                        Assessments
                    </button>
                </div>

                {/* Career Goal Stats */}
                <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-6 mb-8">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Target className="w-5 h-5" />
                        Top Career Goals
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {careerGoalStats.map((stat, index) => (
                            <div key={stat.goal} className="bg-white/5 p-4 rounded-lg">
                                <p className="text-white/70 text-sm mb-1">#{index + 1}</p>
                                <p className="text-white font-semibold truncate">{stat.goal}</p>
                                <p className="text-2xl font-bold text-purple-400 mt-2">{stat.count}</p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Assessments Table */}
                <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-6">
                    <h2 className="text-xl font-bold text-white mb-4">
                        All Assessments ({pagination?.total || 0})
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/20">
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Student</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Email</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Stage</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Career Goal</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Interests</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Updated</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assessments.map((assessment: any) => (
                                    <tr key={assessment.id} className="border-b border-white/10 hover:bg-white/5 transition">
                                        <td className="py-3 px-4 text-white font-medium">{assessment.user.name}</td>
                                        <td className="py-3 px-4 text-white/70 text-sm">{assessment.user.email}</td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs font-semibold">
                                                {assessment.currentStage || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-white/70">{assessment.careerGoal || 'Undecided'}</td>
                                        <td className="py-3 px-4 text-white/70 text-sm">
                                            {assessment.interests?.slice(0, 2).join(', ') || 'N/A'}
                                            {assessment.interests?.length > 2 && ` +${assessment.interests.length - 2}`}
                                        </td>
                                        <td className="py-3 px-4 text-white/70 text-sm">
                                            {new Date(assessment.user.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {pagination && pagination.totalPages > 1 && (
                        <div className="flex justify-between items-center mt-6">
                            <p className="text-white/70 text-sm">
                                Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, pagination.total)} of {pagination.total} assessments
                            </p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <span className="px-4 py-2 bg-white/20 text-white rounded-lg">
                                    {page} / {pagination.totalPages}
                                </span>
                                <button
                                    onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
                                    disabled={page === pagination.totalPages}
                                    className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
