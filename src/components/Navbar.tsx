import Link from 'next/link';
import { Github } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 dark:border-gray-800 backdrop-blur-sm sticky top-0 z-50 bg-white/80 dark:bg-black/80">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl hover:text-blue-600 transition-colors">
          Hudson Gouge
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">
            Portfolio
          </Link>
          <Link href="/blog" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">
            Blog
          </Link>
          <a 
            href="https://github.com/hg0428" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
}

