import { useCallback, useEffect, useRef, useState } from "react";

export default function useSpeechRecognition({
    language = "en-IN",
    continuous = true,
    interimResults = true
} = {}) {

    const recognitionRef = useRef(null);

    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [interimTranscript, setInterimTranscript] = useState("");
    const [error, setError] = useState(null);
    const [isSupported, setIsSupported] = useState(true);


    // ==========================================
    // CHECK BROWSER SUPPORT
    // ==========================================

    useEffect(() => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            setIsSupported(false);

            setError(
                "Speech recognition is not supported in this browser."
            );

        }

    }, []);


    // ==========================================
    // START LISTENING
    // ==========================================

    const startListening = useCallback(() => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            setError(
                "Speech recognition is not supported."
            );

            return;

        }


        // Prevent multiple recognition instances

        if (recognitionRef.current) {

            return;

        }


        setError(null);

        setTranscript("");

        setInterimTranscript("");


        const recognition =
            new SpeechRecognition();


        recognitionRef.current = recognition;


        // Configuration

        recognition.lang = language;

        recognition.continuous = continuous;

        recognition.interimResults = interimResults;

        recognition.maxAlternatives = 1;


        // ==========================================
        // START
        // ==========================================

        recognition.onstart = () => {

            console.log(
                "🎤 Speech recognition started"
            );

            setIsListening(true);

        };


        // ==========================================
        // AUDIO START
        // ==========================================

        recognition.onaudiostart = () => {

            console.log(
                "🎙️ Microphone audio started"
            );

        };


        // ==========================================
        // SOUND START
        // ==========================================

        recognition.onsoundstart = () => {

            console.log(
                "🔊 Sound detected"
            );

        };


        // ==========================================
        // SPEECH START
        // ==========================================

        recognition.onspeechstart = () => {

            console.log(
                "🗣️ Speech detected"
            );

        };


        // ==========================================
        // RESULT
        // ==========================================

        recognition.onresult = (event) => {

            let finalText = "";

            let temporaryText = "";


            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                const result =
                    event.results[i];

                const text =
                    result[0].transcript;


                if (result.isFinal) {

                    finalText += text;

                } else {

                    temporaryText += text;

                }

            }


            // Final transcript

            if (finalText.trim()) {

                console.log(
                    "🎤 Final:",
                    finalText
                );

                setTranscript(prev => {

                    const previous =
                        prev.trim();

                    if (!previous) {

                        return finalText.trim();

                    }

                    return (
                        previous +
                        " " +
                        finalText.trim()
                    );

                });

            }


            // Temporary/interim transcript

            if (temporaryText.trim()) {

                console.log(
                    "🎤 Interim:",
                    temporaryText
                );

                setInterimTranscript(
                    temporaryText
                );

            } else {

                setInterimTranscript("");

            }

        };


        // ==========================================
        // SPEECH END
        // ==========================================

        recognition.onspeechend = () => {

            console.log(
                "🗣️ Speech ended"
            );

        };


        // ==========================================
        // SOUND END
        // ==========================================

        recognition.onsoundend = () => {

            console.log(
                "🔇 Sound ended"
            );

        };


        // ==========================================
        // AUDIO END
        // ==========================================

        recognition.onaudioend = () => {

            console.log(
                "🎙️ Microphone audio ended"
            );

        };


        // ==========================================
        // ERROR
        // ==========================================

        recognition.onerror = (event) => {

            console.error(
                "🎤 Speech error:",
                event.error
            );


            setError(event.error);

            setIsListening(false);


            if (event.error === "no-speech") {

                console.log(
                    "No speech was detected."
                );

            }


            if (event.error === "not-allowed") {

                console.log(
                    "Microphone permission denied."
                );

            }


            if (event.error === "audio-capture") {

                console.log(
                    "Microphone could not be accessed."
                );

            }

        };


        // ==========================================
        // END
        // ==========================================

        recognition.onend = () => {

            console.log(
                "🎤 Speech recognition ended"
            );


            setIsListening(false);

            recognitionRef.current = null;

            setInterimTranscript("");

        };


        // ==========================================
        // START RECOGNITION
        // ==========================================

        try {

            recognition.start();

        }

        catch (err) {

            console.error(
                "Unable to start recognition:",
                err
            );

            recognitionRef.current = null;

            setIsListening(false);

            setError("start-error");

        }

    }, [
        language,
        continuous,
        interimResults
    ]);


    // ==========================================
    // STOP LISTENING
    // ==========================================

    const stopListening = useCallback(() => {

        if (!recognitionRef.current) {

            return;

        }


        console.log(
            "🛑 Stopping speech recognition..."
        );


        recognitionRef.current.stop();

    }, []);


    // ==========================================
    // CLEAR TRANSCRIPT
    // ==========================================

    const clearTranscript = useCallback(() => {

        setTranscript("");

        setInterimTranscript("");

        setError(null);

    }, []);


    // ==========================================
    // CLEANUP
    // ==========================================

    useEffect(() => {

        return () => {

            if (recognitionRef.current) {

                recognitionRef.current.abort();

                recognitionRef.current = null;

            }

        };

    }, []);


    return {

        isListening,

        transcript,

        interimTranscript,

        error,

        isSupported,

        startListening,

        stopListening,

        clearTranscript

    };

}