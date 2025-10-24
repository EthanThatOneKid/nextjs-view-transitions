export default function OutroSlide() {
  return (
    <div className="slide-content">
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-900 dark:text-white">
          Thank You!
        </h1>
        
        <div className="space-y-6 max-w-2xl">
          <p className="text-2xl text-gray-600 dark:text-gray-300">
            Questions & Discussion
          </p>
          
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
              Key Takeaways
            </h2>
            <ul className="text-lg text-gray-600 dark:text-gray-300 space-y-2 text-left">
              <li>• View Transitions API is powerful and easy to use</li>
              <li>• Great for improving user experience</li>
              <li>• Works well with Next.js and React</li>
              <li>• Semantic URLs make slides reorderable</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

