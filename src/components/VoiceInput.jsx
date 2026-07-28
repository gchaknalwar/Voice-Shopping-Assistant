import { useState, useEffect } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import voiceService from "../services/voiceService";
import nlpService from "../services/nlpService";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
import {
  getSelectedLanguage,
  saveSelectedLanguage,
} from "../utils/localStorage";

const VoiceInput = ({ onCommandReceived }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState(
    getSelectedLanguage(),
  );
  const [error, setError] = useState("");

  useEffect(() => {
    voiceService.setLanguage(selectedLanguage);
  }, [selectedLanguage]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    saveSelectedLanguage(newLang);
    voiceService.setLanguage(newLang);
  };

  const startListening = () => {
    if (!voiceService.isSupported()) {
      setError(
        "Voice recognition isn't supported in this browser. Try Chrome, Edge, or Safari.",
      );
      return;
    }

    setError("");
    setTranscript("");
    setInterimTranscript("");

    voiceService.startListening(
      (result) => {
        if (result.isFinal) {
          setTranscript(result.transcript);
          setInterimTranscript("");
          const parsedCommand = nlpService.parseCommand(result.transcript);
          onCommandReceived(parsedCommand);
          setTimeout(() => setTranscript(""), 2000);
        } else {
          setInterimTranscript(result.interim);
        }
      },
      (err) => {
        console.error("Voice error:", err);
        setError(`Error: ${err}`);
        setIsListening(false);
      },
      () => setIsListening(false),
    );

    setIsListening(true);
  };

  const stopListening = () => {
    voiceService.stopListening();
    setIsListening(false);
  };

  const toggleListening = () =>
    isListening ? stopListening() : startListening();

  return (
    <div className="card mb-6">
      {/* Language selector */}
      <div className="mb-5">
        <label
          className="flex items-center gap-1.5 text-[13px] font-medium mb-1.5"
          style={{ color: "var(--ink-dim)" }}
        >
          <Volume2 className="w-3.5 h-3.5" />
          Language
        </label>
        <select
          value={selectedLanguage}
          onChange={handleLanguageChange}
          className="input-field"
          style={{ color: "var(--ink)" }}
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      {/* Voice button */}
      <div className="flex flex-col items-center justify-center">
        <div className="relative">
          {isListening && (
            <span
              className="absolute inset-0 rounded-full pulse-ring"
              style={{ background: "#ff3b30" }}
            />
          )}
          <button
            onClick={toggleListening}
            disabled={error && !isListening}
            className="relative w-24 h-24 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95"
            style={{
              background: isListening ? "#ff3b30" : "var(--accent)",
              boxShadow: isListening
                ? "0 8px 24px rgba(255, 59, 48, 0.35)"
                : "0 8px 24px rgba(0, 113, 227, 0.3)",
            }}
          >
            {isListening ? (
              <MicOff className="w-9 h-9 text-white" strokeWidth={1.75} />
            ) : (
              <Mic className="w-9 h-9 text-white" strokeWidth={1.75} />
            )}
          </button>
        </div>

        <p
          className="mt-4 text-[15px] font-medium"
          style={{ color: "var(--ink)" }}
        >
          {isListening ? "Listening…" : "Tap to speak"}
        </p>

        {/* Transcript */}
        {(transcript || interimTranscript) && (
          <div
            className="mt-4 w-full rounded-xl p-3.5 fade-in"
            style={{ background: "var(--surface-dim)" }}
          >
            <p className="text-center text-[14px]">
              {transcript && (
                <span className="font-medium" style={{ color: "var(--ink)" }}>
                  {transcript}
                </span>
              )}
              {interimTranscript && (
                <span className="italic" style={{ color: "var(--ink-dim)" }}>
                  {" "}
                  {interimTranscript}
                </span>
              )}
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="mt-4 w-full rounded-xl p-3.5"
            style={{ background: "rgba(255, 59, 48, 0.08)" }}
          >
            <p
              className="text-center text-[13px] font-medium"
              style={{ color: "#d70015" }}
            >
              {error}
            </p>
          </div>
        )}

        {/* Instructions */}
        <div
          className="mt-5 w-full rounded-xl p-4"
          style={{ background: "var(--surface-dim)" }}
        >
          <h3
            className="text-[13px] font-semibold text-center mb-2"
            style={{ color: "var(--ink)" }}
          >
            Voice commands
          </h3>
          <ul
            className="text-[13px] space-y-1"
            style={{ color: "var(--ink-dim)" }}
          >
            <li>"Add milk" — add an item</li>
            <li>"Add 2 bottles of water" — add with quantity</li>
            <li>"Remove bread" — remove an item</li>
            <li>"Search for apples" — search products</li>
            <li>"Clear list" — clear everything</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VoiceInput;
