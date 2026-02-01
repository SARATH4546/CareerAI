'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
    ArrowRight,
    ArrowLeft,
    CheckCircle,
    Sparkles,
    Target,
    BookOpen,
    Briefcase,
    GraduationCap,
    TrendingUp,
    Download,
    Share2,
    RotateCcw,
    Loader2
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import api from '@/lib/api';
import { useAuth } from '@/store/useAuth';
import { useRouter } from 'next/navigation';

// Assessment questions
const assessmentQuestions = [
    {
        id: 'stage',
        question: 'What is your current education stage?',
        type: 'single',
        options: [
            { value: '10th', label: 'Completed 10th Class', icon: '📚' },
            { value: '12th', label: 'Completed 12th Class', icon: '🎓' },
            { value: 'degree', label: 'Pursuing/Completed Degree', icon: '🏫' },
            { value: 'pg', label: 'Post Graduate', icon: '📖' },
            { value: 'working', label: 'Working Professional', icon: '💼' }
        ]
    },
    {
        id: 'marks_10th',
        question: 'What was your 10th class percentage?',
        type: 'slider',
        min: 30,
        max: 100,
        step: 1,
        showIf: (answers: Record<string, string | number>) => true
    },
    {
        id: 'stream',
        question: 'Which stream did you choose in 11th/12th?',
        type: 'single',
        options: [
            { value: 'mpc', label: 'MPC (Maths, Physics, Chemistry)', icon: '🔬' },
            { value: 'bipc', label: 'BiPC (Biology, Physics, Chemistry)', icon: '🧬' },
            { value: 'mec', label: 'MEC (Maths, Economics, Commerce)', icon: '📊' },
            { value: 'cec', label: 'CEC (Commerce, Economics, Civics)', icon: '⚖️' },
            { value: 'arts', label: 'Arts/Humanities', icon: '🎨' },
            { value: 'diploma', label: 'Diploma/ITI', icon: '🔧' },
            { value: 'not_yet', label: 'Not decided yet (10th student)', icon: '🤔' }
        ],
        showIf: (answers: Record<string, string | number>) => answers.stage !== 'working'
    },
    {
        id: 'interests',
        question: 'What are your primary interests? (Select up to 3)',
        type: 'multiple',
        maxSelect: 3,
        options: [
            { value: 'technology', label: 'Technology & Computers', icon: '💻' },
            { value: 'science', label: 'Science & Research', icon: '🔬' },
            { value: 'medicine', label: 'Medicine & Healthcare', icon: '⚕️' },
            { value: 'engineering', label: 'Engineering & Design', icon: '⚙️' },
            { value: 'business', label: 'Business & Finance', icon: '📈' },
            { value: 'law', label: 'Law & Governance', icon: '⚖️' },
            { value: 'arts', label: 'Arts & Creativity', icon: '🎨' },
            { value: 'teaching', label: 'Teaching & Education', icon: '📚' },
            { value: 'media', label: 'Media & Communication', icon: '📺' },
            { value: 'sports', label: 'Sports & Fitness', icon: '🏆' },
            { value: 'social', label: 'Social Work & NGO', icon: '🤝' },
            { value: 'government', label: 'Government Services', icon: '🏛️' }
        ]
    },
    {
        id: 'goal',
        question: 'What is your primary career goal?',
        type: 'single',
        options: [
            { value: 'private_job', label: 'High-paying Private Job', icon: '💰' },
            { value: 'govt_job', label: 'Stable Government Job', icon: '🏛️' },
            { value: 'entrepreneurship', label: 'Start My Own Business', icon: '🚀' },
            { value: 'higher_studies', label: 'Higher Studies Abroad', icon: '🌍' },
            { value: 'research', label: 'Research & Academia', icon: '🔬' },
            { value: 'creative', label: 'Creative/Artistic Career', icon: '🎨' },
            { value: 'undecided', label: 'Not Sure Yet', icon: '🤔' }
        ]
    },
    {
        id: 'location',
        question: 'What is your preferred location for study/work?',
        type: 'single',
        options: [
            { value: 'metro', label: 'Metro Cities (Delhi, Mumbai, Bangalore)', icon: '🌆' },
            { value: 'tier2', label: 'Tier 2 Cities', icon: '🏙️' },
            { value: 'home_state', label: 'My Home State', icon: '🏠' },
            { value: 'abroad', label: 'Abroad', icon: '✈️' },
            { value: 'anywhere', label: 'Anywhere with good opportunity', icon: '🌍' }
        ]
    },
    {
        id: 'timeline',
        question: 'How much time can you dedicate to preparation?',
        type: 'single',
        options: [
            { value: '1year', label: '1 Year or Less', icon: '⏱️' },
            { value: '2years', label: '1-2 Years', icon: '📅' },
            { value: '3years', label: '2-3 Years', icon: '🗓️' },
            { value: 'flexible', label: 'Flexible/No hurry', icon: '🕐' }
        ]
    },
    {
        id: 'strength',
        question: 'What do you consider your biggest strength?',
        type: 'single',
        options: [
            { value: 'analytical', label: 'Analytical & Problem Solving', icon: '🧩' },
            { value: 'communication', label: 'Communication & Leadership', icon: '🗣️' },
            { value: 'creativity', label: 'Creativity & Innovation', icon: '💡' },
            { value: 'hardwork', label: 'Hard Work & Persistence', icon: '💪' },
            { value: 'memory', label: 'Good Memory & Learning', icon: '🧠' },
            { value: 'practical', label: 'Practical & Hands-on Skills', icon: '🔧' }
        ]
    }
];

export default function AssessmentPageClient() {
    const { isAuthenticated } = useAuth();
    const router = useRouter();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string | string[] | number>>({});
    const [isComplete, setIsComplete] = useState(false);
    const [sliderValue, setSliderValue] = useState(75);
    const [isLoading, setIsLoading] = useState(false);
    const [recommendations, setRecommendations] = useState<any>(null); // Store API response

    // Redirect if not logged in
    // Note: In production you might want to allow Assessment for guests too, and ask login at the end.
    // implementing simplicity for now.

    const activeQuestions = assessmentQuestions.filter(q =>
        !q.showIf || q.showIf(answers as Record<string, string | number>)
    );

    const question = activeQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / activeQuestions.length) * 100;

    const handleAnswer = (value: string) => {
        if (question.type === 'multiple') {
            const current = (answers[question.id] as string[]) || [];
            const maxSelect = question.maxSelect || 3;

            if (current.includes(value)) {
                setAnswers({ ...answers, [question.id]: current.filter(v => v !== value) });
            } else if (current.length < maxSelect) {
                setAnswers({ ...answers, [question.id]: [...current, value] });
            }
        } else {
            setAnswers({ ...answers, [question.id]: value });
        }
    };

    const fetchRecommendations = async (finalAnswers: any) => {
        setIsLoading(true);
        try {
            // Include slider value if last question was slider
            const response = await api.post('/ai/recommend', { assessmentResponses: finalAnswers });

            // Allow for extraction of recommendations from the response structure
            // The API returns: { analysis: string, recommendations: [] }
            // Our UI expects a slightly different structure or adaptation
            let recData = response.data;

            if (recData && recData.recommendations && recData.recommendations.length > 0) {
                const bestRec = recData.recommendations[0];
                // Map API response to UI state
                setRecommendations({
                    primaryPath: bestRec.career,
                    alternativePaths: recData.recommendations.slice(1).map((r: any) => r.career),
                    exams: bestRec.exams || [],
                    colleges: bestRec.colleges || [],
                    skills: [], // Gemini might not send this unless asked, assume empty or extract if added later
                    timeline: bestRec.description, // Using description as timeline/summary for now
                    matchScore: bestRec.matchScore
                });
            } else {
                // Fallback if AI fails or returns weird data
                setRecommendations({
                    primaryPath: "No clear path found",
                    alternativePaths: [],
                    exams: [],
                    colleges: [],
                    skills: [],
                    timeline: "Please try updating your profile for better results.",
                    matchScore: 0
                });
            }
            setIsComplete(true);
        } catch (error) {
            console.error("Failed to fetch recommendations", error);
            // Optionally show error state
        } finally {
            setIsLoading(false);
        }
    };

    const handleNext = () => {
        const updatedAnswers = { ...answers };
        if (question.type === 'slider') {
            updatedAnswers[question.id] = sliderValue;
            setAnswers(updatedAnswers);
        }

        if (currentQuestion < activeQuestions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            // Last question answered
            if (!isAuthenticated) {
                // Save progress to local storage and redirect to login
                localStorage.setItem('tempAssessment', JSON.stringify(updatedAnswers));
                router.push('/login?redirect=/assessment');
                return;
            }
            fetchRecommendations(updatedAnswers);
        }
    };

    const handleBack = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const handleRestart = () => {
        setCurrentQuestion(0);
        setAnswers({});
        setIsComplete(false);
        setSliderValue(75);
        setRecommendations(null);
    };

    const handleDownloadPdf = async () => {
        if (!recommendations) return;
        try {
            const response = await api.post('/pdf/generate', recommendations, {
                responseType: 'blob', // Important for file download
            });

            // Create blob link to download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'My_Career_Roadmap.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Failed to download PDF', error);
        }
    };

    const isCurrentAnswered = () => {
        if (question.type === 'slider') return true;
        if (question.type === 'multiple') return ((answers[question.id] as string[]) || []).length > 0;
        return !!answers[question.id];
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 dark:from-slate-950 dark:via-violet-950/20 dark:to-purple-950/10 pt-24 pb-16">
            <div className="container-main">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center min-h-[50vh]">
                        <Loader2 className="w-12 h-12 text-violet-600 animate-spin mb-4" />
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analyzing Your Profile...</h2>
                        <p className="text-slate-500">Our AI is finding the best career paths for you.</p>
                    </div>
                ) : !isComplete ? (
                    // Assessment Questions
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto"
                    >
                        {/* Header */}
                        <div className="text-center mb-8">
                            <Badge variant="primary" className="mb-4">
                                <Sparkles className="w-4 h-4" />
                                AI Career Assessment
                            </Badge>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                                Discover Your Perfect Career Path
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400">
                                Answer a few questions and get AI-powered recommendations
                            </p>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-8">
                            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 mb-2">
                                <span>Question {currentQuestion + 1} of {activeQuestions.length}</span>
                                <span>{Math.round(progress)}% Complete</span>
                            </div>
                            <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-violet-600 to-purple-600 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                        </div>

                        {/* Question Card */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={question?.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card variant="default" padding="lg" className="shadow-xl">
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                                        {question?.question}
                                    </h2>

                                    {/* Options */}
                                    {question?.type === 'single' || question?.type === 'multiple' ? (
                                        <div className="grid gap-3">
                                            {question?.options?.map((option) => {
                                                const isSelected = question.type === 'multiple'
                                                    ? ((answers[question.id] as string[]) || []).includes(option.value)
                                                    : answers[question.id] === option.value;

                                                return (
                                                    <button
                                                        key={option.value}
                                                        onClick={() => handleAnswer(option.value)}
                                                        className={`p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${isSelected
                                                            ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/30'
                                                            : 'border-slate-200 dark:border-slate-700 hover:border-violet-300'
                                                            }`}
                                                    >
                                                        <span className="text-2xl">{option.icon}</span>
                                                        <span className={`font-medium ${isSelected ? 'text-violet-700 dark:text-violet-300' : 'text-slate-700 dark:text-slate-300'}`}>
                                                            {option.label}
                                                        </span>
                                                        {isSelected && (
                                                            <CheckCircle className="w-5 h-5 text-violet-600 ml-auto" />
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ) : question?.type === 'slider' ? (
                                        <div className="py-4">
                                            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400 mb-4">
                                                <span>{question.min}%</span>
                                                <span className="text-2xl font-bold text-violet-600">{sliderValue}%</span>
                                                <span>{question.max}%</span>
                                            </div>
                                            <input
                                                type="range"
                                                min={question.min}
                                                max={question.max}
                                                step={question.step}
                                                value={sliderValue}
                                                onChange={(e) => setSliderValue(Number(e.target.value))}
                                                className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer accent-violet-600"
                                            />
                                        </div>
                                    ) : null}

                                    {/* Multiple select hint */}
                                    {question?.type === 'multiple' && (
                                        <p className="text-sm text-slate-500 mt-4">
                                            Select up to {question.maxSelect} options ({((answers[question.id] as string[]) || []).length} selected)
                                        </p>
                                    )}

                                    {/* Navigation */}
                                    <div className="flex justify-between mt-8">
                                        <Button
                                            variant="ghost"
                                            onClick={handleBack}
                                            disabled={currentQuestion === 0}
                                            leftIcon={<ArrowLeft className="w-5 h-5" />}
                                        >
                                            Back
                                        </Button>
                                        <Button
                                            variant="primary"
                                            onClick={handleNext}
                                            disabled={!isCurrentAnswered()}
                                            rightIcon={<ArrowRight className="w-5 h-5" />}
                                        >
                                            {currentQuestion === activeQuestions.length - 1 ? 'Analyze with AI' : 'Next'}
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    // Results
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-4xl mx-auto"
                    >
                        {/* Results Header */}
                        <div className="text-center mb-12">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', duration: 0.5 }}
                                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-500 text-white mb-6"
                            >
                                <CheckCircle className="w-10 h-10" />
                            </motion.div>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                                Your Career Roadmap is Ready!
                            </h1>
                            <p className="text-lg text-slate-600 dark:text-slate-400">
                                Based on your answers, here are our AI-powered recommendations
                            </p>
                        </div>

                        {/* Match Score */}
                        <Card variant="gradient" className="mb-8 text-center p-8">
                            <p className="text-violet-100 mb-2">Career Match Score</p>
                            <div className="text-6xl font-bold mb-2">{recommendations?.matchScore}%</div>
                            <p className="text-violet-200">Excellent match with recommended path!</p>
                        </Card>

                        {/* Primary Recommendation */}
                        <Card variant="accent" padding="lg" className="mb-6">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white">
                                    <Target className="w-7 h-7" />
                                </div>
                                <div>
                                    <Badge variant="success" className="mb-2">Recommended Path</Badge>
                                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                        {recommendations?.primaryPath}
                                    </h2>
                                    <p className="text-slate-600 dark:text-slate-400">
                                        {recommendations?.timeline}
                                    </p>
                                </div>
                            </div>
                        </Card>

                        {/* Details Grid */}
                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            {/* Exams */}
                            <Card variant="default">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <BookOpen className="w-5 h-5 text-violet-500" />
                                    Entrance Exams to Focus
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {recommendations?.exams.map((exam: string, i: number) => (
                                        <Badge key={i} variant="primary">{exam}</Badge>
                                    ))}
                                </div>
                            </Card>

                            {/* Colleges */}
                            <Card variant="default">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <GraduationCap className="w-5 h-5 text-violet-500" />
                                    Target Colleges
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {recommendations?.colleges.map((college: string, i: number) => (
                                        <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm">
                                            {college}
                                        </span>
                                    ))}
                                </div>
                            </Card>

                            {/* Skills */}
                            <Card variant="default">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-violet-500" />
                                    Skills to Develop
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {recommendations?.skills && recommendations.skills.length > 0 ? (
                                        recommendations.skills.map((skill: string, i: number) => (
                                            <Badge key={i} variant="accent">{skill}</Badge>
                                        ))
                                    ) : (
                                        <p className="text-sm text-slate-500">Skills analysis not available in this mode.</p>
                                    )}
                                </div>
                            </Card>

                            {/* Alternative Paths */}
                            <Card variant="default">
                                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-violet-500" />
                                    Alternative Paths
                                </h3>
                                <ul className="space-y-2">
                                    {recommendations?.alternativePaths.map((path: string, i: number) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                                            {path}
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={handleDownloadPdf}
                                rightIcon={<Download className="w-5 h-5" />}
                            >
                                Download PDF Roadmap
                            </Button>
                            <Button variant="secondary" size="lg" rightIcon={<Share2 className="w-5 h-5" />}>
                                Share Results
                            </Button>
                            <Button variant="ghost" size="lg" onClick={handleRestart} leftIcon={<RotateCcw className="w-5 h-5" />}>
                                Take Again
                            </Button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
