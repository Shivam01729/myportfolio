import { useState, useRef, FormEvent } from 'react';
import { X, Phone, Mail, Linkedin, ArrowLeft, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
    const [view, setView] = useState<'options' | 'email'>('options');
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const formRef = useRef<HTMLFormElement>(null);

    const handleSendEmail = (e: FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        setIsLoading(true);
        // REPLACE WITH YOUR EMAILJS CREDENTIALS
        // Create an account at https://www.emailjs.com/
        const SERVICE_ID = 'service_ievioll';
        const TEMPLATE_ID = 'template_xq34nof';
        const PUBLIC_KEY = 'uLDjUT3ESzqEZHYOi'; // User still needs to provide this

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
            .then(() => {
                setStatus('success');
                setTimeout(() => {
                    onClose();
                    setView('options');
                    setStatus('idle');
                }, 2000);
            })
            .catch((error) => {
                console.error('EmailJS Error:', error);
                setStatus('error');
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    const handleClose = () => {
        onClose();
        setTimeout(() => setView('options'), 300); // Reset view after close animation
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden pointer-events-auto relative flex flex-col max-h-[90vh]">
                            {/* Header */}
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50 shrink-0">
                                <div className="flex items-center gap-2">
                                    {view === 'email' && (
                                        <button
                                            onClick={() => setView('options')}
                                            className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors mr-2"
                                        >
                                            <ArrowLeft size={20} className="text-slate-500" />
                                        </button>
                                    )}
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                        {view === 'options' ? 'Get in Touch' : 'Send Message'}
                                    </h2>
                                </div>
                                <button
                                    onClick={handleClose}
                                    className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-500"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Body - Scrollable if needed */}
                            <div className="p-6 overflow-y-auto">
                                <AnimatePresence mode="wait">
                                    {view === 'options' ? (
                                        <motion.div
                                            key="options"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-4"
                                        >
                                            <p className="text-slate-600 dark:text-slate-300 mb-4 text-center">
                                                Choose how you'd like to connect:
                                            </p>

                                            <a href="tel:79037966875" className="flex items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors group border border-slate-100 dark:border-slate-800">
                                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg group-hover:scale-110 transition-transform">
                                                    <Phone size={24} />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Phone</div>
                                                    <div className="text-slate-900 dark:text-white font-semibold">+91 79037966875</div>
                                                </div>
                                            </a>

                                            <button
                                                onClick={() => setView('email')}
                                                className="w-full flex items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors group border border-slate-100 dark:border-slate-800 text-left"
                                            >
                                                <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg group-hover:scale-110 transition-transform">
                                                    <Mail size={24} />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Gmail</div>
                                                    <div className="text-slate-900 dark:text-white font-semibold">shivamsingh97719@gmail.com</div>
                                                </div>
                                            </button>

                                            <a href="https://www.linkedin.com/in/shivam-raj-singh/" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors group border border-slate-100 dark:border-slate-800">
                                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-500 rounded-lg group-hover:scale-110 transition-transform">
                                                    <Linkedin size={24} />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">LinkedIn</div>
                                                    <div className="text-slate-900 dark:text-white font-semibold">shivam-raj-singh</div>
                                                </div>
                                            </a>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="email-form"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                        >
                                            <form ref={formRef} onSubmit={handleSendEmail} className="space-y-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                                                    <input
                                                        type="text"
                                                        name="user_name"
                                                        required
                                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                        placeholder="Your Name"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                                                    <input
                                                        type="email"
                                                        name="user_email"
                                                        required
                                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                                        placeholder="your@email.com"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                                                    <textarea
                                                        name="message"
                                                        required
                                                        rows={4}
                                                        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                                                        placeholder="How can I help you?"
                                                    />
                                                </div>

                                                {status === 'error' && (
                                                    <p className="text-red-500 text-sm">Failed to send email. Checks your connection or try again later.</p>
                                                )}
                                                {status === 'success' && (
                                                    <p className="text-green-500 text-sm">Message sent successfully!</p>
                                                )}

                                                <button
                                                    type="submit"
                                                    disabled={isLoading || status === 'success'}
                                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {isLoading ? (
                                                        <>
                                                            <Loader2 size={18} className="animate-spin" />
                                                            Sending...
                                                        </>
                                                    ) : status === 'success' ? (
                                                        'Sent!'
                                                    ) : (
                                                        <>
                                                            <Send size={18} />
                                                            Send Message
                                                        </>
                                                    )}
                                                </button>
                                            </form>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;
