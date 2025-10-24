'use client';

import { useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  slides, 
  getSlideIndex, 
  getNextSlide, 
  getPrevSlide, 
  getTotalSlides,
  getSlideByIndex 
} from '@/lib/slides';
import IntroSlide from '../components/IntroSlide';
import CssViewTransitionsSlide from '../components/CssViewTransitionsSlide';
import DemoSlide from '../components/DemoSlide';
import OutroSlide from '../components/OutroSlide';

// Slide component mapping
const slideComponents = {
  'intro': IntroSlide,
  'css-view-transitions': CssViewTransitionsSlide,
  'demo': DemoSlide,
  'outro': OutroSlide,
} as const;

interface SlidePageProps {
  params: Promise<{ slug: string }>;
}

export default function SlidePage({ params }: SlidePageProps) {
  const router = useRouter();
  const { slug } = use(params);
  
  // Check if the slug is numeric (for /slides/1, /slides/2, etc.)
  const isNumericSlug = /^\d+$/.test(slug);
  
  let currentIndex: number;
  let currentSlide;
  
  if (isNumericSlug) {
    // Handle numeric slugs like /slides/1, /slides/2
    const slideNumber = parseInt(slug, 10);
    currentIndex = slideNumber - 1; // Convert to 0-based index
    currentSlide = getSlideByIndex(currentIndex);
  } else {
    // Handle semantic slugs like /slides/intro, /slides/demo
    currentIndex = getSlideIndex(slug);
    currentSlide = slides[currentIndex];
  }
  
  const nextSlide = getNextSlide(currentIndex);
  const prevSlide = getPrevSlide(currentIndex);
  
  // Handle invalid slides
  if (currentIndex === -1 || !currentSlide) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Slide not found</h1>
          <Link href="/slides" className="text-blue-600 hover:underline">
            Back to slides
          </Link>
        </div>
      </div>
    );
  }

  const SlideComponent = slideComponents[currentSlide.slug as keyof typeof slideComponents];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && nextSlide) {
        router.push(`/slides/${nextSlide.slug}`);
      } else if (event.key === 'ArrowLeft' && prevSlide) {
        router.push(`/slides/${prevSlide.slug}`);
      } else if (event.key === 'Home') {
        router.push('/slides/intro');
      } else if (event.key === 'End') {
        router.push('/slides/outro');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router, nextSlide, prevSlide]);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800 z-50">
        <div 
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / getTotalSlides()) * 100}%` }}
        />
      </div>

      {/* Slide content */}
      <div className="pt-4">
        <SlideComponent />
      </div>

      {/* Navigation */}
      <div className="fixed bottom-4 left-4 right-4 flex justify-between items-center z-40">
        <div className="flex space-x-4">
          {prevSlide ? (
            <Link 
              href={`/slides/${prevSlide.slug}`}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              ← {prevSlide.title}
            </Link>
          ) : (
            <div className="px-4 py-2 text-gray-400">← Previous</div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {currentIndex + 1} of {getTotalSlides()}
          </span>
          <Link 
            href="/slides"
            className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Overview
          </Link>
        </div>

        <div className="flex space-x-4">
          {nextSlide ? (
            <Link 
              href={`/slides/${nextSlide.slug}`}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {nextSlide.title} →
            </Link>
          ) : (
            <div className="px-4 py-2 text-gray-400">Next →</div>
          )}
        </div>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="fixed top-4 right-4 text-xs text-gray-400 dark:text-gray-500 z-30">
        Use ← → keys to navigate
      </div>
    </div>
  );
}