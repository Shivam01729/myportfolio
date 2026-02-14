import { motion } from 'framer-motion';

const FloatingShape = ({ className, delay }: { className: string, delay: number }) => (
    <motion.div
        className={`absolute rounded-full opacity-20 blur-xl ${className}`}
        animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1],
        }}
        transition={{
            duration: 10,
            ease: "easeInOut",
            repeat: Infinity,
            delay: delay,
        }}
    />
);

export const Background = () => {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden transition-colors duration-700">
            {/* Dark Mode Background */}
            <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 transition-colors duration-700">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            </div>

            {/* Floating Shapes */}
            <FloatingShape className="w-64 h-64 bg-purple-500 top-[-10%] left-[-10%]" delay={0} />
            <FloatingShape className="w-96 h-96 bg-blue-500 bottom-[-20%] right-[-10%]" delay={2} />
            <FloatingShape className="w-48 h-48 bg-teal-500 top-[40%] left-[20%]" delay={4} />

            {/* Code Symbols (Optional - SVG or text) */}
            <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">

            </div>
        </div>
    );
};
