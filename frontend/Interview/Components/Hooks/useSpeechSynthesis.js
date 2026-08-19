import { useCallback, useEffect, useRef, useState } from "react";

export default function useSpeechSynthesis() {

    const utteranceRef = useRef(null);

    const [isSpeaking, setIsSpeaking] = useState(false);

    const [isSupported, setIsSupported] = useState(true);

    const [error, setError] = useState(null);


    // ==========================================
    // CHECK SUPPORT
    // ==========================================

    useEffect(() => {

        if (!("speechSynthesis" in window)) {

            setIsSupported(false);

            setError(
                "Text-to-speech is not supported."
            );

        }

    }, []);


    // ==========================================
    // GET BEST AVAILABLE VOICE
    // ==========================================

    const getVoice = () => {

        const voices =
            window.speechSynthesis.getVoices();

        console.log(
            "Available voices:",
            voices
        );


        // Prefer natural English voices

        const preferredVoices = [

            "Microsoft Aria Online (Natural)",
            "Microsoft Jenny Online (Natural)",
            "Microsoft Guy Online (Natural)",
            "Google UK English Female",
            "Google US English",
            "Samantha"

        ];


        for (const preferred of preferredVoices) {

            const voice = voices.find(
                v => v.name
                    .toLowerCase()
                    .includes(
                        preferred.toLowerCase()
                    )
            );

            if (voice) {

                return voice;

            }

        }


        // Prefer English India

        const indianVoice =
            voices.find(
                voice =>
                    voice.lang === "en-IN"
            );

        if (indianVoice) {

            return indianVoice;

        }


        // Fallback English

        return voices.find(
            voice =>
                voice.lang.startsWith("en")
        ) || voices[0];

    };


    // ==========================================
    // SPEAK
    // ==========================================

    const speak = useCallback((text) => {

        if (!text?.trim()) {

            return;

        }


        if (
            !("speechSynthesis" in window)
        ) {

            setIsSupported(false);

            return;

        }


        // Stop previous speech

        window.speechSynthesis.cancel();


        setError(null);


        const utterance =
            new SpeechSynthesisUtterance(
                text.trim()
            );


        // ==========================================
        // HUMAN-LIKE SETTINGS
        // ==========================================

        utterance.rate = 0.88;

        utterance.pitch = 1.02;

        utterance.volume = 1;


        // English India

        utterance.lang = "en-IN";


        // Select voice

        const voice = getVoice();


        if (voice) {

            utterance.voice = voice;

            console.log(
                "Selected voice:",
                voice.name,
                voice.lang
            );

        }


        // ==========================================
        // START
        // ==========================================

        utterance.onstart = () => {

            console.log(
                "🔊 AI interviewer started"
            );

            setIsSpeaking(true);

        };


        // ==========================================
        // END
        // ==========================================

        utterance.onend = () => {

            console.log(
                "🔊 AI interviewer finished"
            );

            setIsSpeaking(false);

            utteranceRef.current = null;

        };


        // ==========================================
        // ERROR
        // ==========================================

        utterance.onerror = (event) => {

            console.error(
                "TTS error:",
                event.error
            );

            setIsSpeaking(false);

            setError(event.error);

            utteranceRef.current = null;

        };


        utteranceRef.current =
            utterance;


        window.speechSynthesis.speak(
            utterance
        );

    }, []);


    // ==========================================
    // STOP
    // ==========================================

    const stop = useCallback(() => {

        if (
            "speechSynthesis" in window
        ) {

            window.speechSynthesis.cancel();

        }

        setIsSpeaking(false);

        utteranceRef.current = null;

    }, []);


    // ==========================================
    // CLEANUP
    // ==========================================

    useEffect(() => {

        const loadVoices = () => {

            window.speechSynthesis
                .getVoices();

        };


        loadVoices();


        window.speechSynthesis
            .addEventListener(
                "voiceschanged",
                loadVoices
            );


        return () => {

            window.speechSynthesis
                .removeEventListener(
                    "voiceschanged",
                    loadVoices
                );

            window.speechSynthesis.cancel();

        };

    }, []);


    return {

        speak,

        stop,

        isSpeaking,

        isSupported,

        error

    };

}