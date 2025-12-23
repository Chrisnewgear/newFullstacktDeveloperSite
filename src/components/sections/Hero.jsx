import { ArrowRight, Code, Database, Smartphone, Globe } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scaleAvatar = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
    const yAvatar = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section ref={ref} id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
            {/* Background gradient blob - slower parallax */}
            <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] -z-10"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center relative z-10">
                <div className="md:w-1/2 text-center md:text-left z-10">
                    <motion.div
                        style={{ y: yText, opacity: opacityText }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Hi, I'm <span className="text-blue-500">Christian</span> <br />
                            <span className="text-3xl md:text-5xl text-gray-300">Web & Mobile Developer</span>
                        </h1>
                        <p className="text-xl text-gray-400 mb-8 max-w-lg mx-auto md:mx-0">
                            I build modern, performant, and beautiful applications using React, React Native, and Node.js.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <a href="#projects" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-500/30">
                                View Work
                            </a>
                            <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 border border-gray-700 text-base font-medium rounded-md text-gray-300 hover:bg-gray-800 transition-colors">
                                Contact Me <ArrowRight className="ml-2" size={20} />
                            </a>
                        </div>
                    </motion.div>
                </div>
                <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center relative">
                    <motion.div
                        style={{ scale: scaleAvatar, y: yAvatar }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative w-80 h-80 flex items-center justify-center"
                    >
                        {/* Floating Animation Wrapper */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-full h-full flex items-center justify-center"
                        >
                            {/* Background Glow */}
                            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

                            {/* Rotating Orbit Ring 1 */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute w-64 h-64 border border-blue-500/30 rounded-full"
                            >
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-blue-400 p-2 rounded-full border border-blue-500/50 shadow-lg shadow-blue-500/20">
                                    <Globe size={20} />
                                </div>
                                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-900 text-purple-400 p-2 rounded-full border border-purple-500/50 shadow-lg shadow-purple-500/20">
                                    <Database size={20} />
                                </div>
                            </motion.div>

                            {/* Rotating Orbit Ring 2 (Counter Clockwise) */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                className="absolute w-48 h-48 border border-cyan-500/30 rounded-full"
                            >
                                <div className="absolute top-1/2 -right-3 -translate-y-1/2 bg-slate-900 text-cyan-400 p-2 rounded-full border border-cyan-500/50 shadow-lg shadow-cyan-500/20">
                                    <Smartphone size={18} />
                                </div>
                            </motion.div>

                            {/* Central Core */}
                            <div className="relative w-32 h-32 bg-slate-800 rounded-full border-4 border-slate-700 flex items-center justify-center shadow-2xl shadow-blue-500/50 z-10 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20"></div>
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <Code size={48} className="text-white drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                </motion.div>
                            </div>

                            {/* Decorative Floating Particles */}
                            <motion.div
                                animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                className="absolute top-10 right-16 w-2 h-2 bg-blue-400 rounded-full"
                            />
                            <motion.div
                                animate={{ y: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                                className="absolute bottom-12 left-16 w-3 h-3 bg-cyan-400 rounded-full"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
