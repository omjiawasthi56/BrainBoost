import React, { useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FiUploadCloud,
  FiFileText,
  FiX,
  FiCheckCircle,
  FiArrowLeft,
  FiBookOpen,
  FiFile,
} from "react-icons/fi";
import "./NotesUpload.css";

export default function NotesUpload({ setCountNotes }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =========================
  // FILE VALIDATION
  // =========================

  const validateFile = (selectedFile) => {
    setError("");

    if (!selectedFile) return false;

    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return false;
    }

    
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      return false;
    }

    return true;
  };

  // =========================
  // SELECT FILE
  // =========================

  const handleFile = (selectedFile) => {
    if (!validateFile(selectedFile)) {
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setError("");
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  // =========================
  // DRAG & DROP
  // =========================

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setDragActive(false);

    const droppedFile = e.dataTransfer.files?.[0];

    if (droppedFile) {
      handleFile(droppedFile);
    }
  };

  // =========================
  // REMOVE FILE
  // =========================

  const removeFile = () => {
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =========================
  // FORMAT FILE SIZE
  // =========================

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 KB";

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // =========================
  // UPLOAD
  // =========================

  const handleUpload = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!title.trim()) {
      setError("Please enter a note title.");
      return;
    }

    if (!subject.trim()) {
      setError("Please enter a subject.");
      return;
    }

    if (!file) {
      setError("Please select a PDF file.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before uploading notes.");
      return;
    }

    try {
      setUploading(true);
      setProgress(0);

      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("subject", subject.trim());
      formData.append("description", description.trim());
      formData.append("pdf", file);

      const response = await axios.post(
        " https://brainboost-backend-xh86.onrender.com/notes/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },

          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percent = Math.round(
                (progressEvent.loaded * 100) /
                  progressEvent.total
              );

              setProgress(percent);
            }
          },
        }
      );

      if (response.data?.success) {
        setProgress(100);
        setSuccess("Note uploaded successfully!");

        // Update note count immediately
        if (setCountNotes) {
          setCountNotes((prev) => Number(prev || 0) + 1);
        }

        // Reset form
        setTitle("");
        setSubject("");
        setDescription("");
        setFile(null);

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }

        // Redirect after short delay
        setTimeout(() => {
          navigate("/MyNotes");
        }, 900);
      } else {
        setError(
          response.data?.message ||
            "Unable to upload note."
        );
      }
    } catch (err) {
      console.error("Note Upload Error:", err);

      if (err.response?.status === 401) {
        setError(
          "Your session has expired. Please login again."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Something went wrong while uploading the note."
        );
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="notes-upload-page">

      {/* ================= HEADER ================= */}


      <div className="upload-header">

        <button
          className="back-button"
          onClick={() => navigate("/MyNotes")}
        >
          <FiArrowLeft />
          <span>My Notes</span>
        </button>

        <div className="header-content">
          <div className="header-icon">
            <FiBookOpen />
          </div>

          <div>
            <h1>Upload Study Note</h1>

            <p>
              Add your study material to BrainBoost
              and keep everything organized in one place.
            </p>
          </div>
        </div>

      </div>

      {/* ================= MAIN ================= */}

      <div className="upload-container">

        <form
          className="upload-card"
          onSubmit={handleUpload}
        >

          {/* ================= LEFT ================= */}

          <div className="upload-left">

            <div className="section-heading">
              <span>01</span>

              <div>
                <h2>Note Information</h2>
                <p>
                  Tell us a little about your study material.
                </p>
              </div>
            </div>

            {/* TITLE */}

            <div className="form-group">

              <label>
                Note Title
                <span>*</span>
              </label>

              <input
                type="text"
                placeholder="e.g. Java OOP Concepts"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                disabled={uploading}
              />

            </div>

            {/* SUBJECT */}

            <div className="form-group">

              <label>
                Subject
                <span>*</span>
              </label>

              <input
                type="text"
                placeholder="e.g. Java Programming"
                value={subject}
                onChange={(e) =>
                  setSubject(e.target.value)
                }
                disabled={uploading}
              />

            </div>

            {/* DESCRIPTION */}

            <div className="form-group">

              <label>
                Description
                <small>Optional</small>
              </label>

              <textarea
                placeholder="Add a short description about these notes..."
                rows="5"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                disabled={uploading}
              />

              <div className="character-count">
                {description.length}/500
              </div>

            </div>

          </div>

          {/* ================= RIGHT ================= */}

          <div className="upload-right">

            <div className="section-heading">

              <span>02</span>

              <div>
                <h2>Study Material</h2>

                <p>
                  Upload your PDF document.
                </p>
              </div>

            </div>

            {/* DROPZONE */}

            {!file ? (
              <div
                className={`drop-zone ${
                  dragActive
                    ? "drag-active"
                    : ""
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >

                <div className="upload-icon">
                  <FiUploadCloud />
                </div>

                <h3>
                  Drop your PDF here
                </h3>

                <p>
                  or click to browse from your computer
                </p>

                <span className="file-limit">
                  PDF only • Maximum 10 MB
                </span>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  hidden
                />

              </div>
            ) : (

              /* ================= FILE PREVIEW ================= */

              <div className="selected-file">

                <div className="file-icon">
                  <FiFileText />
                </div>

                <div className="file-details">

                  <h3>
                    {file.name}
                  </h3>

                  <p>
                    {formatFileSize(file.size)}
                    {" • "}
                    PDF Document
                  </p>

                  {uploading && (
                    <div className="progress-wrapper">

                      <div className="progress-track">

                        <div
                          className="progress-bar"
                          style={{
                            width: `${progress}%`,
                          }}
                        />

                      </div>

                      <span>
                        {progress}%
                      </span>

                    </div>
                  )}

                </div>

                {!uploading && (
                  <button
                    type="button"
                    className="remove-file"
                    onClick={removeFile}
                  >
                    <FiX />
                  </button>
                )}

              </div>
            )}

            {/* ================= FILE INFO ================= */}

            <div className="upload-info">

              <div>
                <FiFile />
              </div>

              <p>
                Your PDF will be securely associated
                with your account and available from
                <strong> My Notes</strong>.
              </p>

            </div>

          </div>

          {/* ================= MESSAGES ================= */}

          {error && (
            <div className="message error-message">
              <FiX />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="message success-message">
              <FiCheckCircle />
              <span>{success}</span>
            </div>
          )}

          {/* ================= ACTIONS ================= */}

          <div className="upload-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={() =>
                navigate(-1)
              }
              disabled={uploading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="upload-submit"
              disabled={uploading}
            >
              {uploading ? (
                <>
                  <span className="spinner" />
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
  );
}