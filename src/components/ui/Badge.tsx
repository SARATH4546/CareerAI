'use client';

import { ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
    'inline-flex items-center gap-1.5 rounded-full font-semibold transition-colors',
    {
        variants: {
            variant: {
                default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
                primary: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
                secondary: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
                accent: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
                success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
                warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
                danger: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
                info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                outline: 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300',
                gradient: 'bg-gradient-to-r from-violet-600 to-purple-600 text-white',
                glass: 'bg-white/10 backdrop-blur-md border border-white/20 text-white',
            },
            size: {
                sm: 'px-2 py-0.5 text-xs',
                md: 'px-2.5 py-1 text-xs',
                lg: 'px-3 py-1.5 text-sm',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'md',
        },
    }
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
    children: ReactNode;
    icon?: ReactNode;
    className?: string;
    pulse?: boolean;
}

const Badge = ({ variant, size, children, icon, className, pulse }: BadgeProps) => {
    return (
        <span className={cn(badgeVariants({ variant, size }), className)}>
            {pulse && (
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                </span>
            )}
            {icon && <span className="flex-shrink-0">{icon}</span>}
            {children}
        </span>
    );
};

// Score Badge - for match scores
interface ScoreBadgeProps {
    score: number;
    label?: string;
    size?: 'sm' | 'md' | 'lg';
}

const ScoreBadge = ({ score, label, size = 'md' }: ScoreBadgeProps) => {
    const getVariant = () => {
        if (score >= 80) return 'success';
        if (score >= 60) return 'primary';
        if (score >= 40) return 'warning';
        return 'danger';
    };

    return (
        <Badge variant={getVariant()} size={size}>
            {score}% {label && `— ${label}`}
        </Badge>
    );
};

// Status Badge
type StatusType = 'active' | 'inactive' | 'pending' | 'completed' | 'failed';

interface StatusBadgeProps {
    status: StatusType;
    size?: 'sm' | 'md' | 'lg';
}

const statusConfig: Record<StatusType, { variant: 'success' | 'danger' | 'warning' | 'primary' | 'default'; label: string }> = {
    active: { variant: 'success', label: 'Active' },
    inactive: { variant: 'default', label: 'Inactive' },
    pending: { variant: 'warning', label: 'Pending' },
    completed: { variant: 'primary', label: 'Completed' },
    failed: { variant: 'danger', label: 'Failed' },
};

const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
    const config = statusConfig[status];
    return (
        <Badge variant={config.variant} size={size} pulse={status === 'active' || status === 'pending'}>
            {config.label}
        </Badge>
    );
};

export { Badge, ScoreBadge, StatusBadge, badgeVariants };
