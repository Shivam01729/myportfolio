
const skills = [
    { category: 'DevOps', items: ['Docker', 'Kubernetes', 'CI/CD'] },
    { category: 'Languages', items: ['C++ ', 'Java', 'JavaScript/TypeScript'] },
    { category: 'Development', items: ['MERN Stack', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'] },
    { category: 'Specialized', items: ['LLM Fine-tuning', 'HCI (Human-Computer Interaction)', 'AI Training'] },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Skills</h2>
                    <div className="w-24 h-1 bg-teal-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skillGroup, index) => (
                        <div key={index} className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-md rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg hover:bg-white/80 dark:hover:bg-slate-800 transition-colors">
                            <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-4">{skillGroup.category}</h3>
                            <ul className="space-y-2">
                                {skillGroup.items.map((item, i) => (
                                    <li key={i} className="flex items-center text-slate-700 dark:text-slate-300">
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-2"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
