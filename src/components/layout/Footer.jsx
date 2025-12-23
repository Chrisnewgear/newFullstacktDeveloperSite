import { Github, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-slate-900 py-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="#" className="hover:text-blue-400 transition-colors"><Github size={24} /></a>
                    <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin size={24} /></a>
                    <a href="mailto:email@example.com" className="hover:text-blue-400 transition-colors"><Mail size={24} /></a>
                </div>
                <p>© {new Date().getFullYear()} Developer Portfolio. All rights reserved.</p>
            </div>
        </footer>
    );
};
