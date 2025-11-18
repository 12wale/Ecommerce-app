import { useEffect } from 'react';
import usePresentationStore from '../../store/presentationStore';

const InfoPanel = () => {
  const { activeHotspot, setActiveHotspot } = usePresentationStore();

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setActiveHotspot(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [setActiveHotspot]);

  if (!activeHotspot) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-auto z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setActiveHotspot(null)}
      />

      {/* Panel */}
      <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden border border-gray-700">
        {/* Header */}
        <div
          className="h-2"
          style={{ backgroundColor: activeHotspot.color }}
        />
        
        <div className="p-8">
          {/* Close Button */}
          <button
            onClick={() => setActiveHotspot(null)}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
          >
            <span className="text-white text-xl">×</span>
          </button>

          {/* Icon */}
          {activeHotspot.icon && (
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center mb-4">
              <span className="text-3xl">{activeHotspot.icon}</span>
            </div>
          )}

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-3">
            {activeHotspot.title}
          </h3>

          {/* Description */}
          <p className="text-gray-300 mb-6 leading-relaxed">
            {activeHotspot.description}
          </p>

          {/* Statistics */}
          {activeHotspot.stats && activeHotspot.stats.length > 0 && (
            <div className="grid grid-cols-2 gap-4 mb-6">
              {activeHotspot.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gray-700/50 rounded-lg p-4 border border-gray-600"
                >
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Quote */}
          {activeHotspot.quote && (
            <div className="bg-gray-700/30 border-l-4 border-gray-500 p-4 rounded-r-lg">
              <p className="text-gray-300 italic mb-2">"{activeHotspot.quote}"</p>
              {activeHotspot.quoteAuthor && (
                <p className="text-gray-400 text-sm">— {activeHotspot.quoteAuthor}</p>
              )}
            </div>
          )}

          {/* Additional Info */}
          {activeHotspot.additionalInfo && (
            <div className="mt-6 space-y-2">
              {activeHotspot.additionalInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-2" />
                  <p className="text-gray-400 text-sm flex-1">{info}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-800/50 px-8 py-4 border-t border-gray-700">
          <p className="text-gray-500 text-xs">
            Click outside or press ESC to close
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;
