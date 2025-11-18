import { useEffect, useRef } from 'react';
import { Howl } from 'howler';
import usePresentationStore from '../../store/presentationStore';

const AudioManager = () => {
  const { audioEnabled, audioVolume, currentEra } = usePresentationStore();
  const soundRef = useRef(null);

  useEffect(() => {
    // Create ambient industrial sound using Web Audio API
    const createAmbientSound = () => {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create oscillators for industrial hum
      const oscillator1 = audioContext.createOscillator();
      const oscillator2 = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator1.type = 'sawtooth';
      oscillator2.type = 'sine';
      oscillator1.frequency.setValueAtTime(60, audioContext.currentTime);
      oscillator2.frequency.setValueAtTime(120, audioContext.currentTime);
      
      gainNode.gain.setValueAtTime(audioEnabled ? audioVolume * 0.1 : 0, audioContext.currentTime);
      
      oscillator1.connect(gainNode);
      oscillator2.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator1.start();
      oscillator2.start();
      
      return { audioContext, oscillator1, oscillator2, gainNode };
    };

    if (audioEnabled && !soundRef.current) {
      soundRef.current = createAmbientSound();
    }

    return () => {
      if (soundRef.current) {
        const { oscillator1, oscillator2, audioContext } = soundRef.current;
        oscillator1.stop();
        oscillator2.stop();
        audioContext.close();
        soundRef.current = null;
      }
    };
  }, [audioEnabled, audioVolume, currentEra]);

  useEffect(() => {
    if (soundRef.current && soundRef.current.gainNode) {
      soundRef.current.gainNode.gain.setValueAtTime(
        audioEnabled ? audioVolume * 0.1 : 0,
        soundRef.current.audioContext.currentTime
      );
    }
  }, [audioEnabled, audioVolume]);

  return null;
};

export default AudioManager;
