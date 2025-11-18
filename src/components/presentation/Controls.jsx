import usePresentationStore from '../../store/presentationStore';

const Controls = () => {
  const {
    previousEra,
    nextEra,
    currentEra,
    eras,
    toggleTimeline,
    showTimeline,
    toggleAudio,
    audioEnabled,
    toggleInfo,
    showInfo,
  } = usePresentationStore();

  return (
    <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-auto">
      <div className="flex flex-col gap-3">
        {/* Navigation Controls */}
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-lg p-2 shadow-xl">
          {/* Previous Era */}
          <button
            onClick={previousEra}
            disabled={currentEra === 0}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all mb-2 ${
              currentEra === 0
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
            title="Previous Era"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>

          {/* Next Era */}
          <button
            onClick={nextEra}
            disabled={currentEra === eras.length - 1}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all ${
              currentEra === eras.length - 1
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
            title="Next Era"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* View Controls */}
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-lg p-2 shadow-xl space-y-2">
          {/* Toggle Timeline */}
          <button
            onClick={toggleTimeline}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all ${
              showTimeline
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
            title="Toggle Timeline"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>

          {/* Toggle Audio */}
          <button
            onClick={toggleAudio}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all ${
              audioEnabled
                ? 'bg-green-600 text-white'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
            title="Toggle Audio"
          >
            {audioEnabled ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                />
              </svg>
            )}
          </button>

          {/* Info Button */}
          <button
            onClick={toggleInfo}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all ${
              showInfo
                ? 'bg-purple-600 text-white'
                : 'bg-gray-700 text-white hover:bg-gray-600'
            }`}
            title="Information"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        </div>

        {/* Help Text */}
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-lg p-3 shadow-xl max-w-xs">
          <p className="text-gray-300 text-xs leading-relaxed">
            <span className="font-semibold text-white">Controls:</span><br />
            • Drag to rotate<br />
            • Scroll to zoom<br />
            • Click hotspots for info
          </p>
        </div>
      </div>
    </div>
  );
};

export default Controls;
