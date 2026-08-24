const express = require("express");

const Note = require("../models/Note");
const verifyToken = require("../middleware/authMiddleware");
const uploadNote = require("../middleware/uploadMiddleware");
const cloudinary = require("../config/cloudinary");

const router = express.Router();


// =====================================================
// UPLOAD NOTE
// =====================================================

router.post(
  "/notes/upload",
  verifyToken,
  uploadNote.single("pdf"),

  async (req, res) => {
    try {
      const {
        title,
        subject,
        description,
      } = req.body;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "PDF file is required",
        });
      }

      const note = await Note.create({
        userId: req.user.id,

        title: title?.trim(),

        subject: subject?.trim(),

        description: description?.trim() || "",

        // Cloudinary public ID
        fileName: req.file.filename,

        // Original local filename
        originalName: req.file.originalname,

        // Cloudinary URL
        fileUrl: req.file.path,

        // Cloudinary public ID
        cloudinaryPublicId: req.file.filename,

        fileSize: req.file.size || 0,

        fileType:
          req.file.mimetype || "application/pdf",
      });

      console.log(
        "Cloudinary Upload Successful ✅"
      );

      console.log(
        "File URL:",
        req.file.path
      );

      return res.status(201).json({
        success: true,
        message: "Note uploaded successfully",
        note,
      });

    } catch (error) {
      console.error(
        "Note Upload Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Failed to upload note",
        error: error.message,
      });
    }
  }
);


// =====================================================
// DOWNLOAD / OPEN NOTE
// =====================================================

router.get(
  "/notes/download/:id",
  verifyToken,

  async (req, res) => {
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

      if (!note.fileUrl) {
        return res.status(404).json({
          success: false,
          message: "File URL not found",
        });
      }

      return res.redirect(note.fileUrl);

    } catch (error) {
      console.error(
        "Note Download Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Unable to open note",
      });
    }
  }
);


// =====================================================
// NOTE COUNT
// =====================================================

router.get(
  "/notes/count",
  verifyToken,

  async (req, res) => {
    try {
      const totalNotes =
        await Note.countDocuments({
          userId: req.user.id,
        });

      return res.json({
        success: true,
        totalNotes,
      });

    } catch (error) {
      console.error(
        "Note Count Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Unable to count notes",
      });
    }
  }
);


// =====================================================
// MY NOTES
// =====================================================

router.get(
  "/MyNotes",
  verifyToken,

  async (req, res) => {
    try {
      const notes =
        await Note.find({
          userId: req.user.id,
        }).sort({
          createdAt: -1,
        });

      return res.json({
        success: true,
        notes,
      });

    } catch (error) {
      console.error(
        "My Notes Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Unable to fetch notes",
      });
    }
  }
);


// =====================================================
// GET SINGLE NOTE
// =====================================================

router.get(
  "/notes/:id",
  verifyToken,

  async (req, res) => {
    try {
      const note =
        await Note.findOne({
          _id: req.params.id,
          userId: req.user.id,
        });

      if (!note) {
        return res.status(404).json({
          success: false,
          message: "Note not found",
        });
      }

      return res.json({
        success: true,
        note,
      });

    } catch (error) {
      console.error(
        "Get Note Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  }
);


// =====================================================
// ALTERNATIVE SINGLE NOTE
// /note/:id
// =====================================================

router.get(
  "/note/:id",
  verifyToken,

  async (req, res) => {
    try {
      const note =
        await Note.findOne({
          _id: req.params.id,
          userId: req.user.id,
        });

      if (!note) {
        return res.status(404).json({
          success: false,
          message: "Note not found",
        });
      }

      return res.json({
        success: true,
        note,
      });

    } catch (error) {
      console.error(
        "Get Note Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  }
);


// =====================================================
// UPDATE NOTE
// =====================================================

router.put(
  "/notes/:id",
  verifyToken,

  async (req, res) => {
    try {
      const {
        title,
        subject,
        description,
      } = req.body;

      const updatedNote =
        await Note.findOneAndUpdate(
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

      return res.json({
        success: true,
        note: updatedNote,
      });

    } catch (error) {
      console.error(
        "Update Note Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  }
);

 router.get(
  "/notes/view/:id",
  verifyToken,
  async (req, res) => {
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

      if (!note.fileUrl) {
        return res.status(404).json({
          success: false,
          message: "PDF URL not found",
        });
      }

      const response = await fetch(note.fileUrl);

      if (!response.ok) {
        return res.status(500).json({
          success: false,
          message: "Unable to fetch PDF from Cloudinary",
        });
      }

      res.setHeader(
        "Content-Type",
        "application/pdf"
      );

      res.setHeader(
        "Content-Disposition",
        `inline; filename="${note.originalName || "note.pdf"}"`
      );

      const arrayBuffer = await response.arrayBuffer();

      res.send(Buffer.from(arrayBuffer));

    } catch (error) {
      console.error(
        "PDF View Error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Unable to open PDF",
      });
    }
  }
);



// =====================================================
// DELETE NOTE
// =====================================================

router.delete(
  "/notes/:id",
  verifyToken,

  async (req, res) => {
    try {
      const note =
        await Note.findOne({
          _id: req.params.id,
          userId: req.user.id,
        });

      if (!note) {
        return res.status(404).json({
          success: false,
          message: "Note not found",
        });
      }

      // Delete PDF from Cloudinary
      if (note.cloudinaryPublicId) {
        try {
          await cloudinary.uploader.destroy(
            note.cloudinaryPublicId,
            {
              resource_type: "raw",
            }
          );

          console.log(
            "Cloudinary file deleted ✅"
          );

        } catch (cloudinaryError) {
          console.error(
            "Cloudinary Delete Error:",
            cloudinaryError
          );
        }
      }


     
      // Delete MongoDB document
      await Note.deleteOne({
        _id: note._id,
      });

      return res.json({
        success: true,
        message: "Note deleted successfully",
      });

    } catch (error) {
      console.error(
        "Delete Note Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message: "Unable to delete note",
      });
    }
  }
);


module.exports = router;