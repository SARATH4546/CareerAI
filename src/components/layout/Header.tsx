'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu,
    X,
    ChevronDown,
    GraduationCap,
    ArrowRight,
    User,
    LogOut,
    Settings,
    FileText
} from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/lib/utils';
import { useAuth } from '@/store/useAuth';

export function Header() {
    const { user, isAuthenticated, logout, checkAuth } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    // Check auth on mount
    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigation = [
        {
            name: 'Guidance',
            children: [
                { name: '10th Class', href: '/guidance/10th', desc: 'Stream selection guide' },
                { name: '12th Class', href: '/guidance/12th', desc: 'Career paths after school' },
                { name: 'Undergrad', href: '/guidance/degree', desc: 'College degrees & majors' },
                { name: 'UPSC / Govt', href: '/guidance/upsc', desc: 'Civil sevices & govt jobs' },
            ]
        },
        { name: 'Colleges', href: '/colleges' },
        { name: 'Exams', href: '/exams' },
        { name: 'Jobs', href: '/govt-jobs' },
        { name: 'Internships', href: '/internships' },
    ];

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isScrolled
                    ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:bg-slate-900/80 dark:shadow-slate-900/50'
                    : 'bg-transparent'
            )}
        >
            <nav className="container-main">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                            className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30"
                        >
                            <GraduationCap className="w-7 h-7 text-white" />
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                        </motion.div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                                CareerAI
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                Your AI Career Mentor
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navigation.map((item) => (
                            <div
                                key={item.name}
                                className="relative"
                                onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                {item.children ? (
                                    <>
                                        <button
                                            className={cn(
                                                'flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                                                'text-slate-700 hover:text-violet-600 hover:bg-violet-50',
                                                'dark:text-slate-300 dark:hover:text-violet-400 dark:hover:bg-violet-950/50'
                                            )}
                                        >
                                            {item.name}
                                            <ChevronDown className={cn(
                                                'w-4 h-4 transition-transform',
                                                activeDropdown === item.name && 'rotate-180'
                                            )} />
                                        </button>

                                        {/* Dropdown */}
                                        <AnimatePresence>
                                            {activeDropdown === item.name && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute top-full left-0 pt-2 w-64"
                                                >
                                                    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden dark:bg-slate-900 dark:border-slate-800 dark:shadow-slate-900/50 p-2">
                                                        {item.children.map((child) => (
                                                            <Link
                                                                key={child.name}
                                                                href={child.href}
                                                                className="block px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                                            >
                                                                <p className="font-medium text-slate-900 dark:text-white text-sm">
                                                                    {child.name}
                                                                </p>
                                                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                                                    {child.desc}
                                                                </p>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                                            'text-slate-700 hover:text-violet-600 hover:bg-violet-50',
                                            'dark:text-slate-300 dark:hover:text-violet-400 dark:hover:bg-violet-950/50'
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden lg:flex items-center gap-4">
                        {isAuthenticated && user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="flex items-center gap-2 px-2 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center text-violet-600 font-bold">
                                        {user.name.charAt(0)}
                                    </div>
                                    <span className="text-sm font-medium pr-2 max-w-[100px] truncate">
                                        {user.name}
                                    </span>
                                    <ChevronDown className="w-4 h-4 text-slate-400" />
                                </button>

                                <AnimatePresence>
                                    {isUserMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full right-0 pt-2 w-56"
                                        >
                                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden p-1">
                                                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                                                    <p className="text-sm font-medium truncate">{user.name}</p>
                                                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                                                </div>
                                                <Link href="/profile" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                                                    <User className="w-4 h-4" /> Profile
                                                </Link>
                                                <Link href="/my-plans" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                                                    <FileText className="w-4 h-4" /> My Plans
                                                </Link>
                                                <Link href="/settings" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
                                                    <Settings className="w-4 h-4" /> Settings
                                                </Link>
                                                <button
                                                    onClick={logout}
                                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-red-50 text-red-600 dark:hover:bg-red-900/20"
                                                >
                                                    <LogOut className="w-4 h-4" /> Sign Out
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost" size="sm">
                                        Log in
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        className="bg-gradient-to-r from-violet-600 to-purple-600 shadow-lg shadow-violet-500/25"
                                        rightIcon={<ArrowRight className="w-4 h-4" />}
                                    >
                                        Get Started
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800"
                    >
                        <div className="container-main py-4 space-y-4">
                            {navigation.map((item) => (
                                <div key={item.name}>
                                    {item.children ? (
                                        <div className="space-y-2">
                                            <p className="font-semibold text-slate-900 dark:text-white px-2">
                                                {item.name}
                                            </p>
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    className="block px-4 py-2 text-sm text-slate-600 dark:text-slate-400"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className="block px-2 py-2 font-medium text-slate-700 dark:text-slate-300"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-4">
                                {isAuthenticated ? (
                                    <Button variant="outline" className="w-full" onClick={logout}>
                                        Sign Out
                                    </Button>
                                ) : (
                                    <>
                                        <Link href="/login">
                                            <Button variant="outline" className="w-full">
                                                Log in
                                            </Button>
                                        </Link>
                                        <Link href="/register">
                                            <Button variant="primary" className="w-full">
                                                Sign up
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
