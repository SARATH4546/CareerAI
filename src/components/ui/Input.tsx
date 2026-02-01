'use client';

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, ReactNode, useState } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';

const inputVariants = cva(
    'w-full rounded-xl border bg-white text-slate-900 transition-all duration-200 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 dark:text-white',
    {
        variants: {
            variant: {
                default:
                    'border-slate-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:focus:border-violet-500',
                filled:
                    'border-transparent bg-slate-100 focus:bg-white focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-slate-800',
                ghost:
                    'border-transparent bg-transparent focus:bg-slate-50 focus:border-slate-200 dark:focus:bg-slate-800/50',
                error:
                    'border-rose-500 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10',
                success:
                    'border-emerald-500 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10',
            },
            inputSize: {
                sm: 'px-3 py-2 text-sm',
                md: 'px-4 py-3 text-base',
                lg: 'px-5 py-4 text-lg',
            },
        },
        defaultVariants: {
            variant: 'default',
            inputSize: 'md',
        },
    }
);

// Base Input Props
interface InputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    wrapperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className,
            variant,
            inputSize,
            label,
            error,
            hint,
            leftIcon,
            rightIcon,
            wrapperClassName,
            type,
            ...props
        },
        ref
    ) => {
        return (
            <div className={cn('space-y-2', wrapperClassName)}>
                {label && (
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            {leftIcon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        type={type}
                        className={cn(
                            inputVariants({ variant: error ? 'error' : variant, inputSize }),
                            leftIcon && 'pl-12',
                            rightIcon && 'pr-12',
                            className
                        )}
                        {...props}
                    />
                    {rightIcon && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                            {rightIcon}
                        </div>
                    )}
                </div>
                {error && (
                    <p className="text-sm text-rose-500 flex items-center gap-1">
                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {error}
                    </p>
                )}
                {hint && !error && (
                    <p className="text-sm text-slate-500">{hint}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

// Password Input
interface PasswordInputProps extends Omit<InputProps, 'type' | 'rightIcon'> { }

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
    ({ ...props }, ref) => {
        const [showPassword, setShowPassword] = useState(false);

        return (
            <Input
                ref={ref}
                type={showPassword ? 'text' : 'password'}
                rightIcon={
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="focus:outline-none hover:text-slate-600 transition-colors"
                    >
                        {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                        ) : (
                            <Eye className="w-5 h-5" />
                        )}
                    </button>
                }
                {...props}
            />
        );
    }
);

PasswordInput.displayName = 'PasswordInput';

// Textarea
interface TextareaProps
    extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>,
    VariantProps<typeof inputVariants> {
    label?: string;
    error?: string;
    hint?: string;
    wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    (
        {
            className,
            variant,
            inputSize,
            label,
            error,
            hint,
            wrapperClassName,
            ...props
        },
        ref
    ) => {
        return (
            <div className={cn('space-y-2', wrapperClassName)}>
                {label && (
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    className={cn(
                        inputVariants({ variant: error ? 'error' : variant, inputSize }),
                        'min-h-[120px] resize-y',
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p className="text-sm text-rose-500 flex items-center gap-1">
                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {error}
                    </p>
                )}
                {hint && !error && (
                    <p className="text-sm text-slate-500">{hint}</p>
                )}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';

// Select
interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}

interface SelectProps
    extends Omit<InputHTMLAttributes<HTMLSelectElement>, 'size'>,
    VariantProps<typeof inputVariants> {
    label?: string;
    error?: string;
    hint?: string;
    options: SelectOption[];
    placeholder?: string;
    wrapperClassName?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
    (
        {
            className,
            variant,
            inputSize,
            label,
            error,
            hint,
            options,
            placeholder,
            wrapperClassName,
            ...props
        },
        ref
    ) => {
        return (
            <div className={cn('space-y-2', wrapperClassName)}>
                {label && (
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <select
                        ref={ref}
                        className={cn(
                            inputVariants({ variant: error ? 'error' : variant, inputSize }),
                            'appearance-none cursor-pointer pr-10',
                            className
                        )}
                        {...props}
                    >
                        {placeholder && (
                            <option value="" disabled>
                                {placeholder}
                            </option>
                        )}
                        {options.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                                disabled={option.disabled}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
                {error && (
                    <p className="text-sm text-rose-500 flex items-center gap-1">
                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {error}
                    </p>
                )}
                {hint && !error && (
                    <p className="text-sm text-slate-500">{hint}</p>
                )}
            </div>
        );
    }
);

Select.displayName = 'Select';

// Checkbox
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
    description?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, label, description, ...props }, ref) => {
        return (
            <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative">
                    <input
                        ref={ref}
                        type="checkbox"
                        className={cn(
                            'w-5 h-5 rounded border-2 border-slate-300 text-violet-600 focus:ring-violet-500 focus:ring-offset-0 transition-colors',
                            'checked:border-violet-600 checked:bg-violet-600',
                            'dark:border-slate-600 dark:checked:border-violet-500 dark:checked:bg-violet-500',
                            className
                        )}
                        {...props}
                    />
                </div>
                <div className="flex-1">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {label}
                    </span>
                    {description && (
                        <p className="text-sm text-slate-500 mt-0.5">{description}</p>
                    )}
                </div>
            </label>
        );
    }
);

Checkbox.displayName = 'Checkbox';

// Radio
interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
    description?: string;
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
    ({ className, label, description, ...props }, ref) => {
        return (
            <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                    <input
                        ref={ref}
                        type="radio"
                        className={cn(
                            'w-5 h-5 border-2 border-slate-300 text-violet-600 focus:ring-violet-500 focus:ring-offset-0 transition-colors',
                            'checked:border-violet-600',
                            'dark:border-slate-600 dark:checked:border-violet-500',
                            className
                        )}
                        {...props}
                    />
                </div>
                <div className="flex-1">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {label}
                    </span>
                    {description && (
                        <p className="text-sm text-slate-500 mt-0.5">{description}</p>
                    )}
                </div>
            </label>
        );
    }
);

Radio.displayName = 'Radio';

export { Input, PasswordInput, Textarea, Select, Checkbox, Radio, inputVariants };
