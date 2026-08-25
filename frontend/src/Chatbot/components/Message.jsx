import "../Css/Message.css";

import { FaRobot } from "react-icons/fa";
import { FiUser } from "react-icons/fi";
import { MdContentCopy } from "react-icons/md";

export default function Message({ message }) {

    const isUser = message.sender === "user";

    const copyMessage = async () => {

        try{

            await navigator.clipboard.writeText(message.text);

        }
        catch(err){

            console.log(err);

        }

    };

    return (

        <div className={`message-row ${isUser ? "user" : "bot"}`}>

            {!isUser && (

                <div className="message-avatar bot-avatar">

                    <FaRobot />

                </div>

            )}

            <div className="message-content">

                <div className={`message-bubble ${isUser ? "user-bubble" : "bot-bubble"}`}>

                    <p>{message.text}</p>

                </div>

                <div className="message-footer">

                    <span className="message-time">

                        {message.timestamp}

                    </span>

                    {!isUser && (

                        <button
                            className="copy-btn"
                            onClick={copyMessage}
                            title="Copy"
                        >

                            <MdContentCopy />

                        </button>

                    )}

                </div>

            </div>

            {isUser && (

                <div className="message-avatar user-avatar">

                    <FiUser />

                </div>

            )}

        </div>

    );

}