export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Content/Branding */}
            <div className="hidden lg:flex flex-col justify-between bg-zinc-900 p-12 relative overflow-hidden text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 opacity-90" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20" />

                <div className="relative z-10">
                    <div className="flex items-center gap-2 text-2xl font-bold">
                        <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
                            <div className="w-4 h-4 rounded-full bg-white" />
                        </div>
                        CareerCompass
                    </div>
                </div>

                <div className="relative z-10 max-w-lg">
                    <h1 className="text-4xl font-bold mb-6">
                        Chart Your Career Path with AI Precision
                    </h1>
                    <p className="text-lg text-indigo-100 mb-8">
                        Join thousands of students making informed career decisions with our advanced AI guidance platform.
                    </p>
                    <div className="flex gap-4">
                        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
                            <p className="font-bold text-2xl">95%</p>
                            <p className="text-indigo-200 text-sm">Placement Rate</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur border border-white/20">
                            <p className="font-bold text-2xl">50k+</p>
                            <p className="text-indigo-200 text-sm">Students Guided</p>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 text-sm text-indigo-200">
                    © 2026 CareerCompass AI. All rights reserved.
                </div>
            </div>

            {/* Right: Auth Forms */}
            <div className="flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-md">
                    {children}
                </div>
            </div>
        </div>
    );
}
