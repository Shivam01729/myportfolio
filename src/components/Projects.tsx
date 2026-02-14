import { motion } from 'framer-motion';

const projects = [
    {
        title: 'CareerWay.AI',
        description: 'A full-stack AI interview preparation platform with real-time feedback.',
        tech: ['React', 'Node.js', 'AI'],
        period: 'June–July 2025',
        color: 'from-blue-500 to-cyan-500',
        link: 'https://github.com/Shivam01729/CareerAi',
        live: 'https://career-ai-liard.vercel.app/'
    },
    {
        title: 'Word Woven',
        description: 'A document management system featuring Dockerized CI/CD pipelines.',
        tech: ['Docker', 'CI/CD', 'MERN'],
        period: 'June-July 2025',
        color: 'from-emerald-500 to-teal-500',
        link: 'https://github.com/Shivam01729/Wordwoven',
        live: 'https://wordwoven-3ve3.vercel.app/'
    },
    {
        title: 'LocknLink',
        description: 'A secure URL shortener with JWT authentication and protected analytics.',
        tech: ['MERN', 'JWT', 'Security'],
        period: '2024',
        color: 'from-red-500 to-orange-500',
        link: 'https://github.com/Shivam01729/Locknlink'
    },
    {
        title: 'Mentor Connect',
        description: 'A real-time mentorship platform connecting students with experts.',
        tech: ['React', 'Socket.io', 'MongoDB'],
        period: 'Aug–Sept 2024',
        color: 'from-purple-500 to-pink-500',
        link: 'https://github.com/Shivam01729/Mentor-Connect'
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
                    <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={index}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white/10 dark:bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 block"
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>
                            <div className="p-8 h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">{project.title}</h3>
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{project.period}</span>
                                    </div>
                                </div>

                                <p className="text-slate-600 dark:text-slate-300 mb-6 flex-grow">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                            {t}
                                        </span>
                                    ))}
                                    {/* @ts-ignore */}
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-3 py-1 text-xs font-bold rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border border-green-200 dark:border-green-700 hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors z-20 relative"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
