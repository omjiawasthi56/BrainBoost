import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiDownload,
  FiFileText,
  FiExternalLink,
} from "react-icons/fi";        

import "../Notes/NoteViewer.css";
const API_URL = " https://brainboost-backend-xh86.onrender.com";

export default function NoteViewer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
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
      }
    } catch (error) {
      console.error(
        "Note Viewer Error:",
        error
      );

      navigate("/MyNotes");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="noteViewerLoading">
        <div className="viewerSpinner"></div>
        <p>Opening note...</p>
      </div>
    );
  }

  if (!note) {
    return null;
  }

  /*
   * Your server already exposes:
   *
   * /uploads
   *
   * so PDF URL becomes:
   *
   *  https://brainboost-backend-xh86.onrender.com/uploads/fileName
   */

  const pdfUrl =
    `${API_URL}/uploads/${encodeURIComponent(
      note.fileName
    )}`;

  const downloadUrl =
    `${API_URL}/notes/download/${encodeURIComponent(
      note.originalName
    )}`;

  return (
    <div className="noteViewerPage">

      {/* HEADER */}

      <header className="noteViewerHeader">

        <button
          className="backNoteBtn"
          onClick={() =>
            navigate("/MyNotes")
          }
        >
          <FiArrowLeft />
          <span>My Notes</span>
        </button>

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

        <div className="viewerActions">

          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="viewerOpenBtn"
          >
            <FiExternalLink />
            Open
          </a>

          <a
            href={downloadUrl}
            className="viewerDownloadBtn"
          >
            <FiDownload />
            Download
          </a>

        </div>

      </header>

      {/* PDF */}

      <main className="pdfViewerContainer">

        <iframe
          src={pdfUrl}
          title={note.title}
          className="pdfViewer"
        />

      </main>

    </div>
  );
}