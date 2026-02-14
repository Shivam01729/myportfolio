import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white/5 dark:bg-black/20 backdrop-blur-md border-t border-white/10 dark:border-white/5 py-8 mt-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                        © {new Date().getFullYear()} Shivam. All rights reserved.
                    </p>
                    <p className="text-slate-500 dark:text-slate-500 text-xs mt-1">
                        Built with React, Tailwind & Gravity.
                    </p>
                </div>

                <div className="flex space-x-6">
                    <a href="https://github.com/Shivam01729" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/shivam-raj" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="mailto:shivamsingh97719@gmail.com" className="text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
