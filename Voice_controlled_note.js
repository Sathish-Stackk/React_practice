
import { useState, useRef } from "react";

function VoiceNotes() {
  const [note, setNote] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = event => {
      let finalText = "";

      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalText += event.results[i][0].transcript + " ";
        }
      }

      if (finalText) {
        setNote(prev => prev + finalText);
      }
    };

    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  return (
    <div>
      <h2>Voice Notes</h2>

      <button onClick={listening ? stopListening : startListening}>
        {listening ? "Stop Recording" : "Start Speaking"}
      </button>

      <textarea
        rows="8"
        value={note}
        onChange={e => setNote(e.target.value)}
        placeholder="Your voice notes appear here..."
      />

      <button onClick={() => setNote("")}>Clear Notes</button>
    </div>
  );
}

export default VoiceNotes;
