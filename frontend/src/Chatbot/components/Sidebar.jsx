import { Link } from "react-router-dom";
import "../Css/Sidebar.css";
import { FiTrash2 } from "react-icons/fi";
import {
  FiMenu,
  FiPlus,
  FiSearch,
} from "react-icons/fi";

import { BsChatLeftText } from "react-icons/bs";

import {
  FaRegUserCircle
} from "react-icons/fa";

export default function Sidebar({

   chats=[],

    activeChat,

    onSelectChat,

    onNewChat,

    onDeleteChat,

    isOpen,
}) {

  return (

    <aside  className={`ai-sidebar ${isOpen ? "open" : "close"}`}>

      {/* Top */}

      <div className="ai-sidebar-top">

        <button className="ai-menu-btn">

          <FiMenu />

        </button>

        <button

          className="ai-new-chat-btn"

          onClick={onNewChat}

        >

          <FiPlus />

          <span>New Chat</span>

        </button>

        <div className="ai-search-box">

          <FiSearch />

          <input

            type="text"

            placeholder="Search chats..."

          />

        </div>

      </div>

      {/* Chat List */}

      <div className="ai-chat-list">

        <p className="ai-chat-title">

          Recent Chats

        </p>

        {

          chats.length === 0

            ?

            <div className="ai-empty-history">

              No conversations yet

            </div>

            :

           chats.map((chat) => (

  <div
    key={chat.id}
    className={`ai-chat-item ${
      activeChat === chat.id ? "active" : ""
    }`}
  >

    <button
      className="chat-btn"
      onClick={() => onSelectChat(chat.id)}
    >
      <BsChatLeftText />

      <span>{chat.title}</span>

    </button>

    <button
    className="delete-chat"
    onClick={(e) => {
        e.stopPropagation();
        onDeleteChat(chat.id);
    }}
>
    <FiTrash2 />
</button>

  </div>

))

        }

      </div>

      {/* Bottom */}

      <div className="ai-sidebar-bottom">

        <button className="ai-profile-btn">

          <FaRegUserCircle />

          <Link to="/profile" className="ProLink1"> My Profile</Link>

         

        </button>

      </div>

    </aside>

  );

}