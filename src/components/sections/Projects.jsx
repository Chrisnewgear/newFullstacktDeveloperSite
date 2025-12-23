import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive analytics dashboard for online retailers. Features real-time data visualization, inventory management, and order tracking.",
        tech: ["React", "Chart.js", "Tailwind", "Node.js"],
        liveUrl: "#",
        githubUrl: "#",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2426&q=80"
    },
    {
        title: "Travel Companion App",
        description: "Mobile application for planning trips, storing itineraries, and discovering local attractions. Built with React Native.",
        tech: ["React Native", "Expo", "Firebase", "Google Maps API"],
        liveUrl: "#",
        githubUrl: "#",
        image: "https://images.unsplash.com/photo-1512470876302-ac687c606160?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2370&q=80"
    },
    {
        title: "Task Management System",
        description: "Collaborative project management tool with Kanban boards, real-time updates, and team chat features.",
        tech: ["Next.js", "TypeScript", "Socket.io", "Prisma"],
        liveUrl: "#",
        githubUrl: "#",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2455&q=80"
    }
];

export const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center"><span className="border-b-4 border-blue-500 pb-2">Featured Projects</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500/50 transition-all hover:-translate-y-2"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                                <p className="text-gray-400 mb-4 text-sm line-clamp-3">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="text-xs font-medium text-blue-400 bg-blue-900/30 px-2 py-1 rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center">
                                    <a href={project.githubUrl} className="flex items-center text-gray-400 hover:text-white transition-colors text-sm">
                                        <Github size={18} className="mr-1" /> Code
                                    </a>
                                    <a href={project.liveUrl} className="flex items-center text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium">
                                        <ExternalLink size={18} className="mr-1" /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
