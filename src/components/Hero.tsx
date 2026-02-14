import { motion, AnimatePresence } from 'framer-motion';
import { Code, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import profilePic from '../assets/profile.jpg';

interface HeroProps {
    onContactClick: () => void;
}

const Hero = ({ onContactClick }: HeroProps) => {
    const roles = ["Full-Stack Developer", "Software Developer"];
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative pt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 text-center md:text-left z-10"
                >
                    <h2 className="text-xl md:text-2xl font-semibold text-blue-500 mb-2">Hello, I'm</h2>
                    <motion.h1
                        className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-400 mb-4 flex justify-center md:justify-start flex-wrap"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                    >
                        {"Shivam Raj".split("").map((char, index) => (
                            <motion.span
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0 }
                                }}
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </motion.h1>
                    <h3 className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 mb-6 h-10">
                        <span className="text-purple-500">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={roleIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className="inline-block"
                                >
                                    {roles[roleIndex]}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                    </h3>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto md:mx-0">
                        Hi, I'm Shivam Raj, a Computer Science Engineering student at Lovely Professional University specializing in Full-Stack Development and AI. With experience as an AI Trainer at outliar and a strong background in the MERN stack, I build scalable, intelligent web applications that solve real-world problems.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
                        <a href="#projects" className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all shadow-lg hover:shadow-blue-500/25">
                            View Work
                        </a>
                        <button onClick={onContactClick} className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all text-slate-900 dark:text-white">
                            Contact Me
                        </button>
                    </div>

                    <div className="flex gap-6 justify-center md:justify-start">
                        <a href="https://leetcode.com/u/Coder__1972/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors">
                            <Code size={24} />
                            <span className="font-medium">LeetCode</span>
                        </a>
                        <a href="https://codeforces.com/profile/Shivam01729" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
                            <Terminal size={24} />
                            <span className="font-medium">CodeForces</span>
                        </a>
                    </div>
                </motion.div>

                {/* Animation/Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center"
                >
                    {/* Glass card container */}
                    <div className="relative w-72 h-72 md:w-96 md:h-96 group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse group-hover:opacity-40 transition-opacity duration-500"></div>
                        <div className="relative w-full h-full bg-white/10 dark:bg-white/5 backdrop-blur-2xl rounded-full border border-white/20 shadow-2xl flex items-center justify-center overflow-hidden">
                            {/* Profile Pic */}
                            <img
                                src={profilePic}
                                alt="Shivam Raj"
                                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                                    const span = document.createElement('span');
                                    span.innerHTML = '🚀';
                                    span.className = 'text-6xl';
                                    e.currentTarget.parentElement!.appendChild(span);
                                }}
                            />
                        </div>

                        {/* Floating elements around */}
                        <motion.div
                            animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 z-20 flex items-center justify-center"
                        >
                            <span className="text-2xl">💻</span>
                        </motion.div>
                        <motion.div
                            animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-8 -left-8 w-20 h-20 bg-blue-500/20 backdrop-blur-md rounded-full border border-white/10 z-20 flex items-center justify-center"
                        >
                            <span className="text-3xl">🤖</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
