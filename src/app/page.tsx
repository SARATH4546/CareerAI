'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  GraduationCap,
  Building2,
  Briefcase,
  FileText,
  Target,
  Users,
  Trophy,
  BookOpen,
  TrendingUp,
  CheckCircle,
  Star,
  ChevronRight,
  Play
} from 'lucide-react';
import { Button, FeatureCard, Card, Badge } from '@/components/ui';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Stats data
const stats = [
  { value: '50,000+', label: 'Students Guided', icon: Users },
  { value: '500+', label: 'Colleges Covered', icon: Building2 },
  { value: '95%', label: 'Satisfaction Rate', icon: Trophy },
  { value: '24/7', label: 'AI Support', icon: Sparkles },
];

// Features data
const features = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'AI Career Assessment',
    description: 'Take our smart assessment to discover careers perfectly matched to your interests, skills, and goals.',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Stream Selection Guide',
    description: 'Confused about MPC vs BiPC? Get AI-powered recommendations based on your marks and interests.',
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: 'College Finder',
    description: 'Find the best colleges matching your rank, budget, and location preferences across India.',
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Exam Preparation',
    description: 'Complete guides for JEE, NEET, UPSC, and 100+ competitive exams with free resources.',
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: 'Government Jobs',
    description: 'Discover government job opportunities matching your qualification and prepare strategically.',
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: 'PDF Roadmap',
    description: 'Get a personalized career roadmap PDF with 30/90/365 day action plans.',
  },
];

// Testimonials data
const testimonials = [
  {
    name: 'Priya Sharma',
    role: '12th Student, Delhi',
    content: 'CareerAI helped me choose the right stream after 10th. The AI understood my interests perfectly and now I am confident about my IIT JEE preparation.',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Rahul Kumar',
    role: 'UPSC Aspirant, Bihar',
    content: 'The UPSC module is incredibly detailed. The daily schedule and free resources list saved me months of confusion. Highly recommended!',
    rating: 5,
    avatar: 'RK',
  },
  {
    name: 'Ananya Reddy',
    role: 'B.Tech Graduate, Hyderabad',
    content: 'I was confused about career options after graduation. CareerAI showed me paths I never knew existed and helped me land my dream internship.',
    rating: 5,
    avatar: 'AR',
  },
];

// Journey steps
const journeySteps = [
  { step: '01', title: 'Take Assessment', description: 'Answer smart questions about your goals, interests, and academic background.' },
  { step: '02', title: 'Get AI Analysis', description: 'Our AI analyzes your responses and matches you with ideal career paths and colleges.' },
  { step: '03', title: 'Explore Options', description: 'Browse personalized recommendations for streams, colleges, and exams.' },
  { step: '04', title: 'Download Roadmap', description: 'Get your personalized PDF with complete action plan and resources.' },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-violet-50/50 to-purple-50/30 dark:from-slate-950 dark:via-violet-950/20 dark:to-purple-950/10" />

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-violet-500/5 to-purple-500/5 rounded-full" />

          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        <div className="container-main relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={stagger}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeInUp}>
                <Badge variant="primary" size="lg" className="mb-6">
                  <Sparkles className="w-4 h-4" />
                  AI-Powered Career Guidance
                </Badge>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight"
              >
                Your Personal{' '}
                <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  AI Career Mentor
                </span>{' '}
                for Every Step
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0"
              >
                From 10th class stream selection to UPSC preparation — get personalized guidance,
                college recommendations, and a complete career roadmap powered by AI.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link href="/assessment">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Start Free Assessment
                  </Button>
                </Link>
                <Button variant="secondary" size="lg" leftIcon={<Play className="w-5 h-5" />}>
                  Watch Demo
                </Button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                variants={fadeInUp}
                className="mt-10 flex flex-wrap items-center gap-6 justify-center lg:justify-start"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['RK', 'PS', 'AM', 'VK'].map((initials, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-white"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-900 dark:text-white">50,000+</strong> students guided
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-sm text-slate-600 ml-1">4.9/5 rating</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content - Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Main card */}
                <div className="relative bg-white rounded-3xl shadow-2xl shadow-violet-500/10 p-8 border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Career Assessment</h3>
                      <p className="text-sm text-slate-500">Personalized for you</p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="space-y-4">
                    {['Stream Match', 'College Fit', 'Career Clarity'].map((item, i) => (
                      <div key={item}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">{item}</span>
                          <span className="font-semibold text-violet-600">{85 + i * 5}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${85 + i * 5}%` }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                            className="h-full bg-gradient-to-r from-violet-600 to-purple-600 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">IIT Delhi</p>
                      <p className="text-xs text-slate-500">95% Match</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">₹25 LPA</p>
                      <p className="text-xs text-slate-500">Avg. Package</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400 mb-4">
                  <stat.icon className="w-7 h-7" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-slate-50/50 dark:bg-slate-950/50">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Badge variant="primary" className="mb-4">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything You Need for{' '}
              <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Career Success
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Our AI-powered platform provides comprehensive guidance at every stage of your educational journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Badge variant="accent" className="mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Your Journey to{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                Career Clarity
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Four simple steps to get your personalized career roadmap
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {journeySteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {/* Connector line */}
                {index < journeySteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-violet-300 to-transparent" />
                )}

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 text-white text-2xl font-bold mb-4 shadow-lg shadow-violet-500/30">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/assessment">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Start Your Journey Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gradient-to-br from-violet-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="container-main relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <Badge variant="glass" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by{' '}
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Students Across India
              </span>
            </h2>
            <p className="text-lg text-slate-300">
              See how CareerAI has helped thousands of students find their path
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card variant="glass" className="h-full bg-white/5 backdrop-blur-xl border-white/10">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {`"`}{testimonial.content}{`"`}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-slate-400">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-main">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-12 md:p-16 text-center text-white overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Ready to Discover Your Perfect Career Path?
              </h2>
              <p className="text-xl text-violet-100 mb-8">
                Join 50,000+ students who have found clarity with CareerAI.
                Take the free assessment and get your personalized roadmap today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/assessment">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="bg-white text-violet-700 hover:bg-violet-50"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    Start Free Assessment
                  </Button>
                </Link>
                <Link href="/guidance/10th">
                  <Button
                    variant="glass"
                    size="lg"
                    rightIcon={<ChevronRight className="w-5 h-5" />}
                  >
                    Explore Guidance
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
