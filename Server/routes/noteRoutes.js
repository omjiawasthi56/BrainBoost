const express = require("express");
const path = require("path");
const Note = require("../models/Note");
const verifyToken = require("../middleware/authMiddleware");
const uploadNote = require("../middleware/uploadMiddleware");

const router = express.Router();

// ================================
// Upload Note
// ================================

router.post(
  "/notes/upload",
  verifyToken,
  uploadNote.single("pdf"),
  async (req, res) => {
    try {
      const { title, subject, description } = req.body;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "PDF file is required",
        });
      }

      const note = await Note.create({
        userId: req.user.id,
        title,
        subject,
        description,
        fileName: req.file.filename,
        originalName: req.file.originalname,
        fileSize: req.file.size,
        fileType: req.file.mimetype,
      });

      console.log(note);

      res.json({
        success: true,
        note,
      });
    } catch (err) {
      console.error("Note Upload Error:", err);

      res.status(500).json({
        success: false,
        message: "Failed to upload note",
      });
    }
  }
);

// ================================
// Download Note
// ================================

router.get("/notes/download/:originalName", (req, res) => {
  try {
    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      req.params.originalName
    );

    res.download(filePath, (err) => {
      if (err) {
        console.error("Note Download Error:", err);

        if (!res.headersSent) {
          res.status(404).json({
            success: false,
            message: "File not found",
          });
        }
      }
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Unable to download note",
    });
  }
});

// ================================
// Note Count
// ================================

router.get("/notes/count", verifyToken, async (req, res) => {
  try {
    const totalNotes = await Note.countDocuments({
      userId: req.user.id,
    });

    res.json({
      success: true,
      totalNotes,
    });
  } catch (err) {
    console.error("Note Count Error:", err);

    res.status(500).json({
      success: false,
      message: "Unable to count notes",
    });
  }
});

// ================================
// My Notes
// ================================

router.get("/MyNotes", verifyToken, async (req, res) => {
  try {
    const notes = await Note.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      notes,
    });
  } catch (err) {
    console.error("My Notes Error:", err);

    res.status(500).json({
      success: false,
      message: "Unable to fetch notes",
    });
  }
});

// ================================
// Delete Note
// ================================

router.delete("/notes/:id", verifyToken, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (err) {
    console.error("Delete Note Error:", err);

    res.status(500).json({
      success: false,
      message: "Unable to delete note",
    });
  }
});

// ================================
// Get Single Note
// ================================

router.get("/notes/:id", verifyToken, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.json({
      success: true,
      note,
    });
  } catch (err) {
    console.error("Get Note Error:", err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ================================
// Update Note
// ================================

router.put("/notes/:id", verifyToken, async (req, res) => {
  try {
    const {
      title,
      subject,
      description,
    } = req.body;

    const updatedNote = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title,
        subject,
        description,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedNote) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.json({
      success: true,
      note: updatedNote,
    });
  } catch (err) {
    console.error("Update Note Error:", err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// ================================
// Alternative Single Note Route
// /note/:id
// ================================

router.get("/note/:id", verifyToken, async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.json({
      success: true,
      note,
    });
  } catch (err) {
    console.error("Get Note Error:", err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;