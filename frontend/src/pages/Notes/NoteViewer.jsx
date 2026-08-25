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
  const [pdfUrl, setPdfUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNote();

    // Cleanup Blob URL
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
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

      // ==========================================
      // 1. GET NOTE INFORMATION
      // ==========================================

      const response = await axios.get(
        `${API_URL}/notes/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Unable to load note"
        );
      }

      const noteData = response.data.note;

      setNote(noteData);

      // ==========================================
      // 2. GET PDF FROM PROTECTED BACKEND ROUTE
      // ==========================================

      const pdfResponse = await axios.get(
        `${API_URL}/notes/view/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },

          // VERY IMPORTANT
          responseType: "blob",
        }
      );

      // ==========================================
      // 3. CREATE BROWSER BLOB URL
      // ==========================================

      const blob = new Blob(
        [pdfResponse.data],
        {
          type: "application/pdf",
        }
      );

      const objectUrl = URL.createObjectURL(blob);

      setPdfUrl(objectUrl);

    } catch (error) {
      console.error(
        "Note Viewer Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          error.message ||
          "Unable to open this note."
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="noteViewerLoading">

        <div className="viewerSpinner"></div>

        <p>
          Opening note...
        </p>

      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !note) {
    return (
      <div className="noteViewerError">

        <FiAlertCircle />

        <h2>
          Unable to open note
        </h2>

        <p>
          {error || "Note not found."}
        </p>

        <button
          onClick={() =>
            navigate("/MyNotes")
          }
        >
          <FiArrowLeft />
          Back to My Notes
        </button>

      </div>
    );
  }

  // ==========================================
  // DOWNLOAD FUNCTION
  // ==========================================

  const downloadNote = () => {
    if (!pdfUrl) return;

    const link = document.createElement("a");

    link.href = pdfUrl;

    link.download =
      note.originalName || "note.pdf";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <div className="noteViewerPage">

      {/* ======================================
          HEADER
      ====================================== */}

      <header className="noteViewerHeader">

        {/* BACK */}

        <button
          className="backNoteBtn"
          onClick={() =>
            navigate("/MyNotes")
          }
        >
          <FiArrowLeft />

          <span>
            My Notes
          </span>
        </button>


        {/* TITLE */}

        <div className="viewerTitle">

          <div className="viewerFileIcon">
            <FiFileText />
          </div>

          <div>

            <h1>
              {note.title}
            </h1>

            <p>
              {note.subject}

              {note.originalName
                ? ` • ${note.originalName}`
                : ""}
            </p>

          </div>

        </div>


        {/* ACTIONS */}

        <div className="viewerActions">

          {/* OPEN IN NEW TAB */}

          <button
            className="viewerOpenBtn"
            onClick={() => {

              if (pdfUrl) {
                window.open(
                  pdfUrl,
                  "_blank",
                  "noopener,noreferrer"
                );
              }

            }}
          >
            <FiExternalLink />
            Open
          </button>


          {/* DOWNLOAD */}

          <button
            className="viewerDownloadBtn"
            onClick={downloadNote}
          >
            <FiDownload />
            Download
          </button>

        </div>

      </header>


      {/* ======================================
          PDF VIEWER
      ====================================== */}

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

            <h2>
              PDF unavailable
            </h2>

            <p>
              Unable to load PDF.
            </p>

          </div>

        )}

      </main>

    </div>
  );
}