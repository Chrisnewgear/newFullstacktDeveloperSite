import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <a href="#" className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                            Portfolio
                        </a>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <a href="#home" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
                            <a href="#about" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">About</a>
                            <a href="#skills" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Skills</a>
                            <a href="#projects" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Projects</a>
                            <a href="#contact" className="hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
                        </div>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-900 border-b border-slate-800">
                        <a href="#home" className="block hover:text-blue-400 px-3 py-2 rounded-md text-base font-medium">Home</a>
                        <a href="#about" className="block hover:text-blue-400 px-3 py-2 rounded-md text-base font-medium">About</a>
                        <a href="#skills" className="block hover:text-blue-400 px-3 py-2 rounded-md text-base font-medium">Skills</a>
                        <a href="#projects" className="block hover:text-blue-400 px-3 py-2 rounded-md text-base font-medium">Projects</a>
                        <a href="#contact" className="block hover:text-blue-400 px-3 py-2 rounded-md text-base font-medium">Contact</a>
                    </div>
                </div>
            )}
        </nav>
    );
};
