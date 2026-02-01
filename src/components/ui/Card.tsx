'use client';

import { forwardRef, HTMLAttributes, ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

const cardVariants = cva(
    'rounded-2xl transition-all duration-300',
    {
        variants: {
            variant: {
                default:
                    'bg-white border border-slate-200/60 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 dark:bg-slate-900 dark:border-slate-800 dark:shadow-slate-900/50',
                elevated:
                    'bg-white border border-slate-100 shadow-xl shadow-slate-300/30 hover:shadow-2xl hover:-translate-y-1 dark:bg-slate-900 dark:border-slate-800',
                glass:
                    'bg-white/60 backdrop-blur-xl border border-white/50 shadow-lg dark:bg-slate-900/60 dark:border-slate-700/50',
                gradient:
                    'bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 text-white shadow-xl shadow-violet-500/30',
                outlined:
                    'bg-transparent border-2 border-slate-200 hover:border-violet-300 dark:border-slate-700 dark:hover:border-violet-600',
                accent:
                    'bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200/50 shadow-lg shadow-violet-100/50 dark:from-violet-950 dark:to-purple-950 dark:border-violet-800/50',
                interactive:
                    'bg-white border border-slate-200/60 shadow-lg cursor-pointer hover:shadow-xl hover:border-violet-300 hover:-translate-y-1 dark:bg-slate-900 dark:border-slate-800 dark:hover:border-violet-600',
            },
            padding: {
                none: 'p-0',
                sm: 'p-4',
                md: 'p-6',
                lg: 'p-8',
                xl: 'p-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            padding: 'md',
        },
    }
);

interface CardProps
    extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'>,
    VariantProps<typeof cardVariants> {
    hover?: boolean;
    children: ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant, padding, hover = false, children, ...props }, ref) => {
        const MotionDiv = motion.div;

        return (
            <MotionDiv
                ref={ref as React.Ref<HTMLDivElement>}
                className={cn(cardVariants({ variant, padding, className }))}
                whileHover={hover ? { scale: 1.02 } : undefined}
                {...(props as HTMLMotionProps<'div'>)}
            >
                {children}
            </MotionDiv>
        );
    }
);

Card.displayName = 'Card';

// Card Header
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn('flex flex-col space-y-1.5 mb-4', className)}
                {...props}
            >
                {children}
            </div>
        );
    }
);

CardHeader.displayName = 'CardHeader';

// Card Title
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
    children: ReactNode;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
    ({ className, as: Tag = 'h3', children, ...props }, ref) => {
        return (
            <Tag
                ref={ref}
                className={cn(
                    'text-xl font-bold tracking-tight text-slate-900 dark:text-white',
                    className
                )}
                {...props}
            >
                {children}
            </Tag>
        );
    }
);

CardTitle.displayName = 'CardTitle';

// Card Description
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
    children: ReactNode;
}

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <p
                ref={ref}
                className={cn('text-sm text-slate-500 dark:text-slate-400', className)}
                {...props}
            >
                {children}
            </p>
        );
    }
);

CardDescription.displayName = 'CardDescription';

// Card Content
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div ref={ref} className={cn('', className)} {...props}>
                {children}
            </div>
        );
    }
);

CardContent.displayName = 'CardContent';

// Card Footer
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn('flex items-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-800', className)}
                {...props}
            >
                {children}
            </div>
        );
    }
);

CardFooter.displayName = 'CardFooter';

// Feature Card (for landing page)
interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
    className?: string;
    delay?: number;
}

const FeatureCard = ({ icon, title, description, className, delay = 0 }: FeatureCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={cn(
                'group relative p-6 rounded-2xl bg-white border border-slate-200/60 shadow-lg hover:shadow-xl hover:border-violet-200 transition-all duration-300',
                'dark:bg-slate-900 dark:border-slate-800 dark:hover:border-violet-700',
                className
            )}
        >
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {description}
            </p>

            {/* Hover gradient */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.div>
    );
};

// Stats Card
interface StatCardProps {
    value: string;
    label: string;
    icon?: ReactNode;
    trend?: { value: number; isPositive: boolean };
    className?: string;
}

const StatCard = ({ value, label, icon, trend, className }: StatCardProps) => {
    return (
        <Card variant="default" className={cn('relative overflow-hidden', className)}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
                        {label}
                    </p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white">
                        {value}
                    </p>
                    {trend && (
                        <div className={cn(
                            'flex items-center mt-2 text-sm font-medium',
                            trend.isPositive ? 'text-emerald-600' : 'text-rose-600'
                        )}>
                            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
                            <span className="text-slate-400 ml-1">vs last month</span>
                        </div>
                    )}
                </div>
                {icon && (
                    <div className="p-3 rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
                        {icon}
                    </div>
                )}
            </div>

            {/* Decorative gradient */}
            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-full blur-2xl" />
        </Card>
    );
};

export {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
    FeatureCard,
    StatCard,
    cardVariants,
};
