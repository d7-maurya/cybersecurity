import { useState, useCallback, useRef } from 'react';

export const useVoiceInput = (onResult) => {
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef(null);

  const startRecording = useCallback(() => {
    // If already recording, stop it
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onend = () => {
        setIsRecording(false);
        recognitionRef.current = null;
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
        recognitionRef.current = null;
        
        if (event.error === 'not-allowed') {
          alert("Microphone access was denied. Please allow microphone permission in your browser settings.");
        } else if (event.error === 'no-speech') {
          // Silently handle no-speech — user just didn't say anything
        } else if (event.error === 'network') {
          alert("Voice input requires an internet connection.");
        }
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (onResult) onResult(transcript);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Failed to start speech recognition:", err);
      alert("Could not start voice input. Please ensure microphone access is allowed.");
      setIsRecording(false);
    }
  }, [onResult]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      setIsRecording(false);
    }
  }, []);

  return { isRecording, startRecording, stopRecording };
};
