// ======================================================
// ENVIRONMENT VARIABLES
// ======================================================

// require("dotenv").config();


// ======================================================
// IMPORTS
// ======================================================

const express = require("express");
const cors = require("cors");
// const mongoose = require("mongoose");


const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);




dns.setDefaultResultOrder("ipv4first");

require("dotenv").config();

const mongoose = require("mongoose");

// ======================================================
// EXPRESS APP
// ======================================================

const app = express();


// ======================================================
// MIDDLEWARE
// ======================================================

// CORS
app.use(cors());

// JSON body parser
app.use(express.json());

// URL encoded data
app.use(express.urlencoded({ extended: true }));


// ======================================================
// UPLOADS STATIC FOLDER
// ======================================================

// Makes uploaded files accessible
// Example:
// http://localhost:5000/uploads/filename.pdf


app.get("/test-cloudinary", (req, res) => {
    res.json({
        success: true,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME
            ? "Loaded"
            : "Missing",
        apiKey: process.env.CLOUDINARY_API_KEY
            ? "Loaded"
            : "Missing",
        apiSecret: process.env.CLOUDINARY_API_SECRET
            ? "Loaded"
            : "Missing"
    });
});

// ======================================================
// DATABASE CONNECTION
// ======================================================
const MONGO_URI = process.env.MONGO_URI;

async function connectDB() {
    try {

        if (!MONGO_URI) {
            throw new Error("MONGO_URI is not defined in .env");
        }

        await mongoose.connect(MONGO_URI);

        console.log("MongoDB Atlas Connected ✅");

    } catch (error) {

        console.error(
            "MongoDB Atlas Connection Error:",
            error.message
        );

        process.exit(1);
    }
}
// ======================================================
// ROUTES
// ======================================================

// ------------------------------
// Authentication Routes
// ------------------------------

const authRoutes =
    require("./routes/authRoutes");


// ------------------------------
// Chat Routes
// ------------------------------

const chatRoutes =
    require("./routes/chatRoutes");


// ------------------------------
// AI Coach Routes
// ------------------------------

const coachRoutes =
    require("./routes/coachRoutes");

    


// ------------------------------
// Interview Routes
// ------------------------------

const interviewRoutes =
    require("./routes/interviewRoutes");


// ------------------------------
// Notes Routes
// ------------------------------

const noteRoutes =
    require("./routes/noteRoutes");


// ------------------------------
// Quiz Routes
// ------------------------------

const quizRoutes =
    require("./routes/quizRoutes");


// ======================================================
// REGISTER ROUTES
// ======================================================

app.use(
    "/",
    authRoutes
);

app.get("/test-ai", async (req, res) => {
    try {
        const ai = require("./AI/groq");

        const completion = await ai.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "user",
                    content: "Say hello in one short sentence."
                }
            ],
            max_tokens: 50
        });

        res.json({
            success: true,
            reply: completion.choices[0].message.content
        });

    } catch (error) {
        console.error("TEST AI ERROR:", error);

        res.status(500).json({
            success: false,
            error: error.message,
            code: error.code,
            type: error.type
        });
    }
});

app.use(
    "/",
    chatRoutes
);

app.use(
    "/",
    coachRoutes
);

app.use("/api/coach", coachRoutes);

app.use(
    "/",
    interviewRoutes
);

app.use(
    "/",
    noteRoutes
);

app.use(
    "/",
    quizRoutes
);


// ======================================================
// HEALTH CHECK
// ======================================================

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "BrainBoost Backend is Running"
    });

});


// ======================================================
// 404 HANDLER
// ======================================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message:
            `Route ${req.method} ${req.originalUrl} not found`

    });

});


// ======================================================
// GLOBAL ERROR HANDLER
// ======================================================

app.use((err, req, res, next) => {

    console.error(
        "Global Server Error:",
        err
    );

    res.status(
        err.status || 500
    ).json({

        success: false,

        message:
            err.message ||
            "Internal Server Error"

    });

});



const PORT =
    process.env.PORT || 5000;


async function startServer() {

    await connectDB();

    app.listen(
        PORT,
        () => {

            console.log(
                `Server Running on port ${PORT}`
            );

        }
    );

}


startServer();