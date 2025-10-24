export default function IntroSlide() {
  return (
    <div className="slide-content">
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-900 dark:text-white">
          Welcome
        </h1>
        <p className="text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
          A presentation about Next.js View Transitions
        </p>
        <div className="text-lg text-gray-500 dark:text-gray-400">
          Press → to continue
        </div>
      </div>
    </div>
  );
}

