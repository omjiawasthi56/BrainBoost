import { useState } from "react";

export default function SpeechTest() {

    const [text, setText] = useState("");
    const [listening, setListening] = useState(false);

    const start = () => {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech Recognition not supported");
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = true;

        recognition.onstart = () => {
            console.log("STARTED");
            setListening(true);
        };

        recognition.onresult = (event) => {

            let result = "";

            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {

                result +=
                    event.results[i][0].transcript;
            }

            console.log("RESULT:", result);

            setText(result);
        };

        recognition.onerror = (event) => {

            console.log(
                "ERROR:",
                event.error
            );

        };

        recognition.onend = () => {

            console.log("ENDED");

            setListening(false);

        };

        recognition.start();
    };


    return (

        <div style={{ padding: 40 }}>

            <button onClick={start}>

                🎤
                {listening
                    ? " Listening..."
                    : " Start Speaking"
                }

            </button>

            <h3>Recognized Text:</h3>

            <p>{text}</p>

        </div>

    );
}