'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User,
    Briefcase,
    BookOpen,
    MapPin,
    Save,
    Loader2,
    GraduationCap,
    Target
} from 'lucide-react';
import { Button, Input, Card, Badge } from '@/components/ui';
import { useAuth } from '@/store/useAuth';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
    const { user, profile, updateProfile, isLoading, isAuthenticated } = useAuth();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'personal' | 'academic' | 'interests'>('personal');
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            currentStage: profile?.currentStage || 'CLASS_10',
            interests: profile?.interests?.join(', ') || '',
            locationPref: profile?.locationPref?.join(', ') || '',
            careerGoal: profile?.careerGoal || '',
            timeline: profile?.timeline || ''
        }
    });

    // Reset form when profile data loads
    useEffect(() => {
        if (profile) {
            reset({
                currentStage: profile.currentStage || 'CLASS_10',
                interests: profile.interests?.join(', ') || '',
                locationPref: profile.locationPref?.join(', ') || '',
                careerGoal: profile.careerGoal || '',
                timeline: profile.timeline || ''
            });
        }
    }, [profile, reset]);

    const onSubmit = async (data: any) => {
        try {
            await updateProfile({
                ...data,
                interests: data.interests.split(',').map((i: string) => i.trim()).filter(Boolean),
                locationPref: data.locationPref.split(',').map((i: string) => i.trim()).filter(Boolean),
            });
            setSuccessMessage('Profile updated successfully!');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            console.error(error);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen pt-24 pb-20 bg-slate-50 dark:bg-slate-950">
            <div className="container-main">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">My Profile</h1>
                        <p className="text-slate-500">Manage your educational profile and career preferences for better AI recommendations.</p>
                    </motion.div>

                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Sidebar Tabs */}
                        <div className="lg:col-span-1 space-y-2">
                            {[
                                { id: 'personal', label: 'Personal Info', icon: User },
                                { id: 'academic', label: 'Academic Details', icon: GraduationCap },
                                { id: 'interests', label: 'Career Interests', icon: Target },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === tab.id
                                            ? 'bg-white dark:bg-slate-900 shadow-md text-violet-600 dark:text-violet-400 font-medium'
                                            : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-900/50'
                                        }`}
                                >
                                    <tab.icon className="w-5 h-5" />
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Content Area */}
                        <div className="lg:col-span-3">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <Card className="p-6">
                                    <AnimatePresence mode="wait">
                                        {activeTab === 'personal' && (
                                            <motion.div
                                                key="personal"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                transition={{ duration: 0.2 }}
                                                className="space-y-6"
                                            >
                                                <div className="flex items-center gap-4 mb-6">
                                                    <div className="w-20 h-20 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-3xl font-bold text-violet-600 dark:text-violet-400">
                                                        {user.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
                                                        <p className="text-slate-500">{user.email}</p>
                                                        <Badge variant="primary" size="sm" className="mt-2">{user.role}</Badge>
                                                    </div>
                                                </div>
                                                <div className="grid md:grid-cols-2 gap-4">
                                                    {/* Read Only Fields for now */}
                                                    <Input label="Full Name" value={user.name} disabled />
                                                    <Input label="Email" value={user.email} disabled />
                                                </div>
                                            </motion.div>
                                        )}

                                        {activeTab === 'academic' && (
                                            <motion.div
                                                key="academic"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <div className="mb-4">
                                                    <h3 className="text-lg font-semibold mb-1">Academic Background</h3>
                                                    <p className="text-sm text-slate-500">Provide your current educational status.</p>
                                                </div>

                                                <div className="space-y-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                            Current Education Stage
                                                        </label>
                                                        <select
                                                            {...register('currentStage')}
                                                            className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                                                        >
                                                            <option value="CLASS_10">Class 10</option>
                                                            <option value="CLASS_11">Class 11</option>
                                                            <option value="CLASS_12">Class 12</option>
                                                            <option value="UNDERGRADUATE">Undergraduate</option>
                                                            <option value="GRADUATE">Graduate</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {activeTab === 'interests' && (
                                            <motion.div
                                                key="interests"
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -20 }}
                                                className="space-y-6"
                                            >
                                                <div className="mb-4">
                                                    <h3 className="text-lg font-semibold mb-1">Career Preferences</h3>
                                                    <p className="text-sm text-slate-500">Tell us what you are aiming for.</p>
                                                </div>

                                                <div className="space-y-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                            Career Goal
                                                        </label>
                                                        <select
                                                            {...register('careerGoal')}
                                                            className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                                                        >
                                                            <option value="">Select a Goal</option>
                                                            <option value="ENGINEERING">Engineering</option>
                                                            <option value="MEDICAL">Medical</option>
                                                            <option value="CIVIL_SERVICES">Civil Services</option>
                                                            <option value="DEFENCE">Defence</option>
                                                            <option value="TEACHING">Teaching</option>
                                                            <option value="CORPORATE_JOB">Corporate Job</option>
                                                            <option value="ENTREPRENEURSHIP">Entrepreneurship</option>
                                                            <option value="OTHER">Other</option>
                                                        </select>
                                                    </div>

                                                    <Input
                                                        label="Interests (comma separated)"
                                                        placeholder="e.g. Coding, Physics, History"
                                                        {...register('interests')}
                                                    />

                                                    <Input
                                                        label="Preferred Locations (comma separated)"
                                                        placeholder="e.g. Hyderabad, Bangalore, Delhi"
                                                        {...register('locationPref')}
                                                    />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                        <p className="text-emerald-600 text-sm font-medium">{successMessage}</p>
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            isLoading={isLoading}
                                            leftIcon={<Save className="w-4 h-4" />}
                                        >
                                            Save Changes
                                        </Button>
                                    </div>
                                </Card>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
