import usePresentationStore from '../../store/presentationStore';

const Timeline = () => {
  const { eras, currentEra, setCurrentEra } = usePresentationStore();

  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto">
      <div className="bg-gray-800/90 backdrop-blur-sm rounded-full px-6 py-4 shadow-2xl">
        <div className="flex items-center gap-4">
          {eras.map((era, index) => (
            <div key={era.id} className="flex items-center">
              {/* Era Node */}
              <button
                onClick={() => setCurrentEra(index)}
                className={`relative group transition-all duration-300 ${
                  currentEra === index ? 'scale-125' : 'scale-100 hover:scale-110'
                }`}
              >
                {/* Outer Ring */}
                <div
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    currentEra === index
                      ? 'border-white shadow-lg'
                      : 'border-gray-600 hover:border-gray-400'
                  }`}
                  style={{
                    backgroundColor: currentEra === index ? era.color : 'transparent',
                  }}
                >
                  {/* Inner Dot */}
                  <div
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentEra === index ? 'bg-white' : 'bg-gray-500'
                    }`}
                  />
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full mb-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-xl">
                    <div className="font-semibold">{era.name}</div>
                    <div className="text-gray-400">{era.period}</div>
                  </div>
                  <div className="w-2 h-2 bg-gray-900 transform rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1" />
                </div>
              </button>

              {/* Connector Line */}
              {index < eras.length - 1 && (
                <div
                  className={`w-16 h-0.5 transition-all duration-300 ${
                    currentEra > index ? 'bg-white' : 'bg-gray-600'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Current Era Label */}
        <div className="text-center mt-3">
          <p className="text-white text-sm font-medium">{eras[currentEra].period}</p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
