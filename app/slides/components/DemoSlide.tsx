export default function DemoSlide() {
  return (
    <div className="slide-content">
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-900 dark:text-white">
          Demo Time!
        </h1>
        
        <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-8 mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
            Live Demo
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
            Let's see View Transitions in action with our slide navigation
          </p>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Notice the smooth transitions between slides
          </div>
        </div>
        
        <div className="text-lg text-gray-500 dark:text-gray-400">
          Use arrow keys or navigation buttons to see transitions
        </div>
      </div>
    </div>
  );
}

