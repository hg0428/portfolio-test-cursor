import { Github, Code, Brain, Terminal } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="py-20 flex flex-col items-center text-center space-y-6">
        <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full">
          <Terminal size={48} className="text-blue-600 dark:text-blue-400" />
        </div>
        <h1 className="text-5xl font-bold tracking-tight">
          Hudson Gouge
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg">
          Web Developer & AI Developer building the future of intelligent interfaces.
        </p>
        
        <div className="flex gap-4 pt-4">
          <a
            href="https://github.com/hg0428"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-colors"
          >
            <Github size={20} />
            GitHub
          </a>
          <a
            href="https://huggingface.co/hudsongouge"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-500 text-white hover:bg-yellow-600 transition-colors"
          >
            <span>🤗</span>
            HuggingFace
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            I am a passionate developer bridging the gap between traditional web development and cutting-edge artificial intelligence. 
            My work focuses on creating intuitive, high-performance applications that leverage the power of AI to solve real-world problems.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
              <Code className="text-blue-500 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">Web Development</h3>
                <p className="text-gray-600 dark:text-gray-400">Full-stack expertise with modern frameworks like Next.js, React, and Node.js.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
              <Brain className="text-purple-500 mt-1" />
              <div>
                <h3 className="font-semibold text-lg">AI Engineering</h3>
                <p className="text-gray-600 dark:text-gray-400">Building and deploying machine learning models, working with LLMs, and AI integration.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 space-y-6">
          <h3 className="text-xl font-bold">Connect</h3>
          <ul className="space-y-4">
             <li>
                <span className="font-medium text-gray-500 dark:text-gray-400 block text-sm">GitHub</span>
                <a href="https://github.com/hg0428" className="hover:underline text-lg">github.com/hg0428</a>
             </li>
             <li>
                <span className="font-medium text-gray-500 dark:text-gray-400 block text-sm">HuggingFace</span>
                <a href="https://huggingface.co/hudsongouge" className="hover:underline text-lg">huggingface.co/hudsongouge</a>
             </li>
          </ul>
          
          <div className="pt-4">
            <Link 
              href="/blog"
              className="inline-block w-full text-center px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Read my Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
