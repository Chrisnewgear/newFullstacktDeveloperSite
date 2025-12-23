import { motion } from 'framer-motion';

export const About = () => {
    return (
        <section id="about" className="py-20 bg-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center"><span className="border-b-4 border-blue-500 pb-2">About Me</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 font-mono text-sm text-gray-300 shadow-xl">
                            <div className="flex space-x-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <p><span className="text-purple-400">const</span> <span className="text-yellow-400">developer</span> = &#123;</p>
                            <p className="pl-4">name: <span className="text-green-400">'Christian'</span>,</p>
                            <p className="pl-4">role: <span className="text-green-400">'Full Stack Engineer'</span>,</p>
                            <p className="pl-4">skills: [</p>
                            <p className="pl-8"><span className="text-green-400">'React'</span>, <span className="text-green-400">'React Native'</span>,</p>
                            <p className="pl-8"><span className="text-green-400">'Node.js'</span>, <span className="text-green-400">'Tailwind'</span></p>
                            <p className="pl-4">],</p>
                            <p className="pl-4">hardWorker: <span className="text-blue-400">true</span></p>
                            <p>&#125;;</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            I am a passionate developer with a knack for creating seamless digital experiences. With a strong foundation in modern web technologies and a keen eye for design, I enjoy tackling complex problems and turning ideas into reality.
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed">
                            My journey began with a curiosity for how things work on the internet, which quickly evolved into a career building robust applications. Whether it's a mobile app for iOS/Android or a responsive web dashboard, I bring dedication and attention to detail to every project.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
