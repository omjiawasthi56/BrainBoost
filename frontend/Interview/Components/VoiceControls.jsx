import { useEffect } from "react";
import { toast } from "react-toastify";

import useSpeechRecognition from "../Components/Hooks/useSpeechRecognition";
import useSpeechSynthesis from "../Components/Hooks/useSpeechSynthesis";

export default function VoiceControls({
    answer,
    setAnswer,
    question
}) {

    // ==========================================
    // 🎤 SPEECH → TEXT
    // =========================================

    const {
        isListening,
        transcript,
        interimTranscript,
        error,
        isSupported,
        startListening,
        stopListening,
        clearTranscript
    } = useSpeechRecognition({
        language: "en-IN",
        continuous: true,
        interimResults: true
    });


    // ==========================================
    // 🔊 TEXT → SPEECH
    // ==========================================

    const {
        isSpeaking,
        isSupported: speechSynthesisSupported,
        speak,
        stop
    } = useSpeechSynthesis({
        language: "en-IN",
        rate: 0.9,
        pitch: 1,
        volume: 1
    });


    // ==========================================
    // ADD TRANSCRIPT TO ANSWER
    // ==========================================

    useEffect(() => {

        if (!transcript.trim()) {

            return;

        }

        setAnswer(transcript);

    }, [
        transcript,
        setAnswer
    ]);


    // ==========================================
    // HANDLE SPEECH ERROR
    // ==========================================

    useEffect(() => {

        if (!error) {

            return;

        }


        if (error === "no-speech") {

            toast.warning(
                "No speech detected. Please speak clearly."
            );

        }

        else if (error === "not-allowed") {

            toast.error(
                "Microphone permission denied."
            );

        }

        else if (error === "audio-capture") {

            toast.error(
                "Microphone could not be accessed."
            );

        }

    }, [error]);


    // ==========================================
    // START / STOP VOICE
    // ==========================================

    const handleVoiceInput = () => {

        if (!isSupported) {

            toast.error(
                "Speech recognition is not supported in this browser."
            );

            return;

        }


        if (isListening) {

            stopListening();

            return;

        }


        clearTranscript();

        startListening();

    };


    // ==========================================
    // READ QUESTION
    // ==========================================

    const handleListenQuestion = () => {

        if (!speechSynthesisSupported) {

            toast.error(
                "Text-to-speech is not supported in this browser."
            );

            return;

        }


        if (isSpeaking) {

            stop();

            return;

        }


        if (!question?.trim()) {

            return;

        }


        speak(question);

    };


    return (

        <div className="voice-controls">

            {/* =================================
                LISTEN QUESTION
            ================================= */}

            {/* <button
                type="button"
                className={
                    isSpeaking
                        ? "speak-btn speaking"
                        : "speak-btn"
                }
                onClick={handleListenQuestion}
            >

                {isSpeaking
                    ? "⏹ Stop Audio"
                    : "🔊 Listen Question"
                }

            </button> */}


            {/* =================================
                SPEAK ANSWER
            ================================= */}

            <button
                type="button"
                className={
                    isListening
                        ? "voice-btn listening"
                        : "voice-btn"
                }
                onClick={handleVoiceInput}
            >

                {isListening
                    ? "🛑 Stop Listening"
                    : "🎤 Speak Answer"
                }

            </button>


            {/* =================================
                LIVE TRANSCRIPT
            ================================= */}

            {isListening && (

                <div className="voice-status">

                    <span className="recording-dot" />

                    <span>
                        Listening...
                    </span>

                </div>

            )}


            {/* =================================
                LIVE PREVIEW
            ================================= */}

            {isListening &&
                interimTranscript && (

                <div className="voice-preview">

                    {interimTranscript}

                </div>

            )}

        </div>

    );

}