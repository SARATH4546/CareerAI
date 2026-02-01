'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Users,
    FileText,
    Settings,
    LogOut,
    TrendingUp,
    UserPlus,
    Target,
} from 'lucide-react';
import { Card } from '@/components/ui';
import api from '@/lib/api';
import { useAuth } from '@/store/useAuth';

export default function AdminDashboard() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is admin
        if (!user || user.role !== 'ADMIN') {
            router.push('/');
            return;
        }

        fetchStats();
    }, [user, router]);

    const fetchStats = async () => {
        try {
            const response = await api.get('/admin/stats');
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    if (loading || !stats) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    const statCards = [
        {
            title: 'Total Users',
            value: stats.totalUsers,
            icon: Users,
            color: 'from-blue-500 to-cyan-500',
            trend: `+${stats.stats.usersThisMonth} this month`
        },
        {
            title: 'Total Assessments',
            value: stats.totalAssessments,
            icon: FileText,
            color: 'from-purple-500 to-pink-500',
            trend: 'All-time assessments'
        },
        {
            title: 'Recent Activity',
            value: stats.recentUsers.length,
            icon: TrendingUp,
            color: 'from-green-500 to-emerald-500',
            trend: 'Latest users'
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
            {/* Header */}
            <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        <LayoutDashboard className="w-6 h-6" />
                        Admin Dashboard
                    </h1>
                    <button
                        onClick={handleLogout}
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
                        className="px-6 py-3 bg-white/20 backdrop-blur-lg text-white rounded-lg font-semibold"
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
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white rounded-lg transition"
                    >
                        Assessments
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {statCards.map((stat, index) => (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-6">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-white/70 text-sm mb-1">{stat.title}</p>
                                        <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
                                        <p className="text-sm text-white/50">{stat.trend}</p>
                                    </div>
                                    <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                                        <stat.icon className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Recent Users */}
                <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-6">
                    <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <UserPlus className="w-5 h-5" />
                        Recent Users
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/20">
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Name</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Email</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Role</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentUsers.map((user: any) => (
                                    <tr key={user.id} className="border-b border-white/10 hover:bg-white/5 transition">
                                        <td className="py-3 px-4 text-white">{user.name}</td>
                                        <td className="py-3 px-4 text-white/70">{user.email}</td>
                                        <td className="py-3 px-4">
                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${user.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'
                                                }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-white/70">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
}
