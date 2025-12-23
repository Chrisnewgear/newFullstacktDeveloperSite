import { motion } from 'framer-motion';
import { Code, Database, Layout, Server, Smartphone, Terminal } from 'lucide-react';

const skills = [
    {
        category: "Frontend",
        icon: <Layout className="w-8 h-8 text-blue-400" />,
        items: ["React", "SASS", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion"]
    },
    {
        category: "Backend",
        icon: <Server className="w-8 h-8 text-green-400" />,
        items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Firebase"]
    },
    {
        category: "Mobile",
        icon: <Smartphone className="w-8 h-8 text-purple-400" />,
        items: ["React Native", "Expo", "iOS", "Android"]
    },
    {
        category: "Tools & DevOps",
        icon: <Terminal className="w-8 h-8 text-orange-400" />,
        items: ["Git", "Docker", "AWS", "CI/CD", "Vite"]
    }
];

export const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center"><span className="border-b-4 border-blue-500 pb-2">Technical Skills</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors hover:shadow-lg hover:shadow-blue-500/10"
                        >
                            <div className="mb-4">{skill.icon}</div>
                            <h3 className="text-xl font-bold mb-4 text-gray-200">{skill.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item, i) => (
                                    <span key={i} className="px-3 py-1 bg-slate-700/50 text-blue-300 rounded-full text-sm border border-slate-600">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
