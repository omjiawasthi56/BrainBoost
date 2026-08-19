import React, { useEffect, useRef, useState } from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios";

import {
  FiUploadCloud,
  FiHome,
  FiSearch,
  FiFileText,
  FiTrash2,
  FiExternalLink,
  FiBookOpen,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import "./myNotes.css"

const API_URL = " https://brainboost-backend-xh86.onrender.com";

export default function MyNotes() {
  // const navigate = useNavigate();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    subject: "",
    description: "",
    pdf: null,
  });

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  // =====================================================
  // FETCH NOTES
  // =====================================================

  const fetchNotes = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        `${API_URL}/MyNotes`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setNotes(response.data.notes || []);
      }
    } catch (error) {
      console.error("Fetch Notes Error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        showMessage(
          "error",
          "Unable to load your notes."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // =====================================================
  // MESSAGE
  // =====================================================

  const showMessage = (type, text) => {
    setMessage({
      type,
      text,
    });

    setTimeout(() => {
      setMessage({
        type: "",
        text: "",
      });
    }, 3000);
  };

  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================================
  // FILE CHANGE
  // =====================================================

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      showMessage(
        "error",
        "Only PDF files are allowed."
      );

      e.target.value = "";
      return;
    }

    setForm((prev) => ({
      ...prev,
      pdf: file,
    }));
  };

  // =====================================================
  // UPLOAD
  // =====================================================

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      showMessage(
        "error",
        "Please enter note title."
      );
      return;
    }

    if (!form.subject.trim()) {
      showMessage(
        "error",
        "Please enter subject."
      );
      return;
    }

    if (!form.pdf) {
      showMessage(
        "error",
        "Please select a PDF file."
      );
      return;
    }

    try {
      setUploading(true);

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append(
        "title",
        form.title.trim()
      );

      formData.append(
        "subject",
        form.subject.trim()
      );

      formData.append(
        "description",
        form.description.trim()
      );

      formData.append(
        "pdf",
        form.pdf
      );

      const response = await axios.post(
        `${API_URL}/notes/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        showMessage(
          "success",
          "Note uploaded successfully!"
        );

        setForm({
          title: "",
          subject: "",
          description: "",
          pdf: null,
        });

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        setShowUpload(false);

        fetchNotes();
      }
    } catch (error) {
      console.error(
        "Upload Note Error:",
        error
      );

      showMessage(
        "error",
        error.response?.data?.message ||
          "Failed to upload note."
      );
    } finally {
      setUploading(false);
    }
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `${API_URL}/notes/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setNotes((prev) =>
          prev.filter(
            (note) => note._id !== id
          )
        );

        showMessage(
          "success",
          "Note deleted successfully."
        );
      }
    } catch (error) {
      console.error(
        "Delete Note Error:",
        error
      );

      showMessage(
        "error",
        "Unable to delete note."
      );
    }
  };

  // =====================================================
  // OPEN NOTE
  // =====================================================

  const openNote = (note) => {
    navigate(`/notes/${note._id}`);
  };

  // =====================================================
  // FORMAT FILE SIZE
  // =====================================================

  const formatFileSize = (bytes) => {
    if (!bytes) return "Unknown size";

    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(
      bytes /
      (1024 * 1024)
    ).toFixed(1)} MB`;
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =====================================================
  // FILTER
  // =====================================================

  const filteredNotes = notes.filter(
    (note) => {
      const query =
        search.toLowerCase();

      return (
        note.title
          ?.toLowerCase()
          .includes(query) ||
        note.subject
          ?.toLowerCase()
          .includes(query) ||
        note.originalName
          ?.toLowerCase()
          .includes(query)
      );
    }
  );

  return (
    <div className="myNotesPage">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="notesHeader">

        <div className="notesHeaderText">
          <div className="notesTitleRow">
            <div className="notesMainIcon">
              <FiBookOpen />
            </div>

            <div>
              <h1>My Notes</h1>

              <p>
                All your study material in one place.
              </p>
            </div>
          </div>
        </div>

        <button
          className="uploadNotesBtn"
          onClick={() =>
            setShowUpload(true)
          }
        >
          <FiUploadCloud />
          Upload Notes
        </button>
        <button
          className="HomeBtn"
          onClick={() =>  navigate("/")          }
        >
           <FiHome />
         Home 
        </button>

      </div>

      {/* =================================================
          MESSAGE
      ================================================= */}

      {message.text && (
        <div
          className={`notesMessage ${message.type}`}
        >
          {message.type === "success" ? (
            <FiCheckCircle />
          ) : (
            <FiAlertCircle />
          )}

          <span>
            {message.text}
          </span>
        </div>
      )}

      {/* =================================================
          SEARCH + COUNT
      ================================================= */}

      <div className="notesToolbar">

        <div className="notesSearch">
          <FiSearch />

          <input
            type="text"
            placeholder="Search notes, subjects..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="notesCount">
          <strong>
            {filteredNotes.length}
          </strong>

          <span>
            {filteredNotes.length === 1
              ? "Note"
              : "Notes"}
          </span>
        </div>

      </div>

      {/* =================================================
          NOTES
      ================================================= */}

      <div className="notesContainer">

        {loading ? (
          <div className="notesLoading">

            <div className="loadingSpinner"></div>

            <p>
              Loading your notes...
            </p>

          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="emptyNotes">

            <div className="emptyNotesIcon">
              <FiFileText />
            </div>

            <h2>
              {search
                ? "No notes found"
                : "No notes yet"}
            </h2>

            <p>
              {search
                ? "Try searching with another keyword."
                : "Upload your first study note to get started."}
            </p>

            {!search && (
              <button
                onClick={() =>
                  setShowUpload(true)
                }
              >
                <FiUploadCloud />
                Upload Your First Note
              </button>
            )}

          </div>
        ) : (
          <div className="notesList">

            {filteredNotes.map((note) => (
              <div
                className="noteRow"
                key={note._id}
                onClick={() =>
                  openNote(note)
                }
              >

                {/* Icon */}

                <div className="noteFileIcon">
                  <FiFileText />
                </div>

                {/* Main information */}

                <div className="noteMainInfo">

                  <h3>
                    {note.title}
                  </h3>

                  <div className="noteMeta">

                    <span className="subjectTag">
                      {note.subject}
                    </span>

                    <span>
                      {formatFileSize(
                        note.fileSize
                      )}
                    </span>

                    <span>
                      {formatDate(
                        note.createdAt
                      )}
                    </span>

                  </div>

                  {note.description && (
                    <p>
                      {note.description}
                    </p>
                  )}

                </div>

                {/* File name */}

                <div className="noteFileName">
                  <span>
                    {note.originalName}
                  </span>
                </div>

                {/* Actions */}

                <div
                  className="noteActions"
                  onClick={(e) =>
                    e.stopPropagation()
                  }
                >

                  <button
                    title="Open note"
                    onClick={() =>
                      openNote(note)
                    }
                  >
                    <FiExternalLink />
                  </button>

                  <button
                    className="deleteNoteBtn"
                    title="Delete note"
                    onClick={() =>
                      handleDelete(note._id)
                    }
                  >
                    <FiTrash2 />
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* =================================================
          UPLOAD MODAL
      ================================================= */}

      {showUpload && (
        <div className="uploadOverlay">

          <div className="uploadModal">

            <div className="uploadModalHeader">

              <div>
                <h2>
                  Upload Study Note
                </h2>

                <p>
                  Add a new PDF to your notes.
                </p>
              </div>

              <button
                onClick={() =>
                  setShowUpload(false)
                }
              >
                <FiX />
              </button>

            </div>

            <form
              onSubmit={handleUpload}
            >

              <div className="formGroup">

                <label>
                  Note Title
                </label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Java OOP Concepts"
                />

              </div>

              <div className="formGroup">

                <label>
                  Subject
                </label>

                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Java"
                />

              </div>

              <div className="formGroup">

                <label>
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Short description of this note..."
                  rows="3"
                />

              </div>

              <div className="formGroup">

                <label>
                  PDF File
                </label>

                <div
                  className="fileUploadBox"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                >

                  <FiUploadCloud />

                  {form.pdf ? (
                    <div>
                      <strong>
                        {form.pdf.name}
                      </strong>

                      <span>
                        {formatFileSize(
                          form.pdf.size
                        )}
                      </span>
                    </div>
                  ) : (
                    <div>
                      <strong>
                        Choose PDF file
                      </strong>

                      <span>
                        Click to browse
                      </span>
                    </div>
                  )}

                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  hidden
                />

              </div>

              <div className="uploadModalActions">

                <button
                  type="button"
                  className="cancelUploadBtn"
                  onClick={() =>
                    setShowUpload(false)
                  }
                  disabled={uploading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submitUploadBtn"
                  disabled={uploading}
                >
                  {uploading ? (
                    <>
                      <span className="smallSpinner"></span>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <FiUploadCloud />
                      Upload Note
                    </>
                  )}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
}