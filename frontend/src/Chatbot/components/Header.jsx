import "../Css/Header.css";
import { FiMenu } from "react-icons/fi";

export default function Header({ toggleSidebar, onNewChat }) {

    return (

        <header className="header">

            <div className="header-left">

                <button
    className="menu-toggle"
    onClick={() => {
       
        toggleSidebar();
    }}
>
    <FiMenu color="black" />
</button>

                <div className="logo">
                    🤖 BrainBoost
                </div>

            </div>

            {/* <button
                className="new-chat-header"
                onClick={onNewChat}
            >
                New Chat
            </button> */}

        </header>

    );

}