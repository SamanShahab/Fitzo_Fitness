import { useState } from "react";

export default function Voice() {
  const [text, setText] = useState("");

  const startListening = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      setText(event.results[0][0].transcript);
    };
    recognition.start();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🗣 Voice Commands</h1>

      <div className="card">
        <button onClick={startListening}>🎙 Start Listening</button>
        <p><strong>Recognized:</strong> {text}</p>
        <p>Example: "Add 20 push-ups to today’s workout"</p>
      </div>
    </div>
  );
}
