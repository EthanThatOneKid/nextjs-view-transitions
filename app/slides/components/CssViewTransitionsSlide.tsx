export default function CssViewTransitionsSlide() {
  return (
    <div className="slide-content">
      <div className="flex flex-col h-full">
        <h1 className="text-5xl font-bold mb-8 text-gray-900 dark:text-white">
          CSS View Transitions
        </h1>
        
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-200">
              What are they?
            </h2>
            <ul className="text-lg text-gray-600 dark:text-gray-300 space-y-3">
              <li>• Native browser API for smooth transitions</li>
              <li>• No JavaScript libraries required</li>
              <li>• Works with any framework</li>
              <li>• Hardware accelerated</li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-200">
              Key Benefits
            </h2>
            <ul className="text-lg text-gray-600 dark:text-gray-300 space-y-3">
              <li>• Smooth page transitions</li>
              <li>• Element morphing</li>
              <li>• Automatic animations</li>
              <li>• Better UX</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

