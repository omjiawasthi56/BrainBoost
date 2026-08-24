import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiDownload,
  FiFileText,
  FiExternalLink,
  FiAlertCircle,
} from "react-icons/fi";

import "../Notes/NoteViewer.css";

const API_URL = "https://brainboost-backend-xh86.onrender.com";

export default function NoteViewer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        `${API_URL}/notes/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setNote(response.data.note);
      } else {
        throw new Error(
          response.data.message || "Unable to load note"
        );
      }
    } catch (error) {
      console.error("Note Viewer Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to open this note."
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // LOADING
  // ============================

  if (loading) {
    return (
      <div className="noteViewerLoading">
        <div className="viewerSpinner"></div>
        <p>Opening note...</p>
      </div>
    );
  }

  // ============================
  // ERROR
  // ============================

  if (error || !note) {
    return (
      <div className="noteViewerError">
        <FiAlertCircle />

        <h2>Unable to open note</h2>

        <p>
          {error || "Note not found."}
        </p>

        <button
          onClick={() => navigate("/MyNotes")}
        >
          <FiArrowLeft />
          Back to My Notes
        </button>
      </div>
    );
  }

  // ==========================================
  // CLOUDINARY URL
  // ==========================================

const pdfUrl = `${API_URL}/notes/view/${note._id}`;
  
  console.log(pdfUrl)
  

  return (
    <div className="noteViewerPage">

      {/* ================= HEADER ================= */}

      <header className="noteViewerHeader">

        <button
          className="backNoteBtn"
          onClick={() => navigate("/MyNotes")}
        >
          <FiArrowLeft />
          <span>My Notes</span>
        </button>

        <div className="viewerTitle">

          <div className="viewerFileIcon">
            <FiFileText />
          </div>

          <div>
            <h1>{note.title}</h1>

            <p>
              {note.subject}

              {note.originalName
                ? ` • ${note.originalName}`
                : ""}
            </p>
          </div>

        </div>

        <div className="viewerActions">

          {/* OPEN ORIGINAL */}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="viewerOpenBtn"
          >
            <FiExternalLink />
            Open
          </a>

          {/* DOWNLOAD */}
          <a
            href={pdfUrl}
            className="viewerDownloadBtn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiDownload />
            Download
          </a>

        </div>

      </header>


      {/* ================= PDF ================= */}

   <main className="pdfViewerContainer">
  {pdfUrl ? (
    <iframe
      src={pdfUrl}
      title={note.title}
      className="pdfViewer"
      frameBorder="0"
    />
  ) : (
    <div className="pdfError">
      <FiFileText />

      <h2>PDF unavailable</h2>

      <p>
        This note does not have a valid file URL.
      </p>
    </div>
  )}
</main>

    </div>
  );
}