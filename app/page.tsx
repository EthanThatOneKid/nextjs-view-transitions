import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center px-4">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Next.js View Transitions Demo
          </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          A presentation system with smooth slide transitions and semantic URLs
        </p>
        
        <div className="space-y-4">
          <Link
            href="/slides"
            className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
          >
            View Slide Deck
          </Link>
          
          <div className="text-sm text-gray-500 dark:text-gray-400">
            <p>Features: Semantic URLs • Keyboard Navigation • View Transitions</p>
          </div>
        </div>
      </div>
    </div>
  );
}
