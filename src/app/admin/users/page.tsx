'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    Users,
    Search,
    Shield,
    Trash2,
    ChevronLeft,
    ChevronRight,
    LogOut,
    LayoutDashboard,
} from 'lucide-react';
import { Card, Button, Input } from '@/components/ui';
import api from '@/lib/api';
import { useAuth } from '@/store/useAuth';

export default function AdminUsersPage() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState<any>(null);

    useEffect(() => {
        if (!user || user.role !== 'ADMIN') {
            router.push('/');
            return;
        }

        fetchUsers();
    }, [user, router, page, search]);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users', {
                params: { page, limit: 10, search: search || undefined }
            });
            setUsers(response.data.users);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRoleChange = async (userId: string, newRole: 'USER' | 'ADMIN') => {
        try {
            await api.patch(`/admin/users/${userId}/role`, { role: newRole });
            fetchUsers(); // Refresh list
        } catch (error) {
            console.error('Error updating role:', error);
            alert('Failed to update user role');
        }
    };

    const handleDeleteUser = async (userId: string, userName: string) => {
        if (!confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
            return;
        }

        try {
            await api.delete(`/admin/users/${userId}`);
            fetchUsers(); // Refresh list
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user');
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
                        <Users className="w-6 h-6" />
                        User Management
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
                        className="px-6 py-3 bg-white/20 backdrop-blur-lg text-white rounded-lg font-semibold"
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

                {/* Search */}
                <div className="mb-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-400"
                        />
                    </div>
                </div>

                {/* Users Table */}
                <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-6">
                    <h2 className="text-xl font-bold text-white mb-4">
                        All Users ({pagination?.total || 0})
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/20">
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Name</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Email</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Role</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Status</th>
                                    <th className="text-left py-3 px-4 text-white/70 font-semibold">Joined</th>
                                    <th className="text-right py-3 px-4 text-white/70 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u: any) => (
                                    <tr key={u.id} className="border-b border-white/10 hover:bg-white/5 transition">
                                        <td className="py-3 px-4 text-white font-medium">{u.name}</td>
                                        <td className="py-3 px-4 text-white/70">{u.email}</td>
                                        <td className="py-3 px-4">
                                            <select
                                                value={u.role}
                                                onChange={(e) => handleRoleChange(u.id, e.target.value as 'USER' | 'ADMIN')}
                                                className="px-3 py-1 rounded bg-white/10 border border-white/20 text-white text-sm"
                                                disabled={u.id === user.userId}
                                            >
                                                <option value="USER">USER</option>
                                                <option value="ADMIN">ADMIN</option>
                                            </select>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={`px-2 py-1 rounded text-xs font-semibold ${u.profile ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-300'
                                                }`}>
                                                {u.profile ? 'Active' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-white/70 text-sm">
                                            {new Date(u.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <button
                                                onClick={() => handleDeleteUser(u.id, u.name)}
                                                disabled={u.id === user.userId}
                                                className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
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
                                Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, pagination.total)} of {pagination.total} users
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
