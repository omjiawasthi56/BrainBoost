const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"
  },

  title: {
    type: String,
    required: true
  },

  subject: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  fileName: {
    type: String,
    required: true
  },

  originalName: {
    type: String,
    required: true
},

  fileType: {
    type: String
  },
summary: {
    type: String,
    default: ""
},
  createdAt: {
    type: Date,
    default: Date.now
  },
     fileSize:Number,

    fileType:String



},{
  timestamps:true
});

module.exports = mongoose.model("Note", noteSchema);