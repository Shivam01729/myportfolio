import { Briefcase, Award } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Experience & Achievements</h2>
                    <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 relative">
                    {/* Timeline Line (Center) - visible on desktop */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2"></div>

                    {/* Left Side: Work Experience */}
                    <div className="relative group">
                        <div className="md:text-right pr-8 md:pr-12">
                            <div className="bg-white/10 dark:bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-blue-500/50 transition-all shadow-xl hover:shadow-blue-500/10">
                                <div className="inline-flex items-center justify-center p-3 bg-blue-500/10 rounded-xl mb-4 text-blue-500">
                                    <Briefcase size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white">AI Trainer</h3>
                                <div className="text-purple-600 dark:text-purple-400 font-medium mb-2">Outlier</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 mb-4">Sept 2024 – Oct 2025</div>
                                <p className="text-slate-600 dark:text-slate-300">
                                    Fine-tuning LLMs in mathematics, coding, and physics. Enhancing AI model accuracy through rigorous evaluation and training datasets.
                                </p>
                            </div>
                        </div>
                        {/* Dot */}
                        <div className="hidden md:block absolute top-8 right-0 translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-slate-900 z-10 shadow-lg glow-blue"></div>
                    </div>

                    {/* Right Side: Hackathon */}
                    <div className="relative md:mt-32 group">
                        {/* Spacing to create stagger effect */}
                        <div className="pl-8 md:pl-12">
                            <div className="bg-white/10 dark:bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-purple-500/50 transition-all shadow-xl hover:shadow-purple-500/10">
                                <div className="inline-flex items-center justify-center p-3 bg-purple-500/10 rounded-xl mb-4 text-purple-500">
                                    <Award size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 dark:text-white">CipherThon 2.0</h3>
                                <div className="text-blue-600 dark:text-blue-400 font-medium mb-2">National Hackathon</div>
                                <div className="text-sm text-slate-500 dark:text-slate-400 mb-4">Jan 2024</div>
                                <p className="text-slate-600 dark:text-slate-300">
                                    Secured <span className="font-bold text-yellow-500">3rd Rank</span>. Demonstrated problem-solving skills and rapid prototyping under time constraints.
                                </p>
                            </div>
                        </div>
                        {/* Dot */}
                        <div className="hidden md:block absolute top-8 left-0 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-white dark:border-slate-900 z-10 shadow-lg glow-purple"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
