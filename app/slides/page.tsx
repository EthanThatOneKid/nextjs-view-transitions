import Link from 'next/link';
import { slides, getTotalSlides } from '@/lib/slides';

export default function SlidesIndexPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Slide Deck
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            A presentation about Next.js View Transitions
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {slides.map((slide, index) => (
            <Link
              key={slide.slug}
              href={`/slides/${slide.slug}`}
              className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {index + 1}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {slide.slug}
                </span>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {slide.title}
              </h2>
              
              {slide.description && (
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {slide.description}
                </p>
              )}
              
              <div className="mt-4 text-blue-600 dark:text-blue-400 text-sm font-medium">
                View slide →
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/slides/intro"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Start Presentation
          </Link>
        </div>

        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Total slides: {getTotalSlides()}</p>
          <p className="mt-2">
            Use keyboard arrows (← →) to navigate during presentation
          </p>
        </div>
      </div>
    </div>
  );
}

