const express = require("express");
const router = express.Router();

const ai = require("../AI/groq");
const User = require("../models/User");

const verifyToken = require("../middleware/authMiddleware");
const chatLimiter = require("../middleware/chatLimiter");

// ============================================================
// NORMAL AI CHAT
// ============================================================

router.post(
    "/chat",
    verifyToken,
    chatLimiter,
    async (req, res) => {

        try {

            let {
                message,
                history = []
            } = req.body;

            if (!message || !message.trim()) {

                return res.status(400).json({
                    success: false,
                    message: "Message is required"
                });

            }

            history = Array.isArray(history)
                ? history.slice(-20)
                : [];

            const systemPrompt = `
You are BrainBoost AI.

Rules:

- Give direct answers.
- Keep replies under 120 words unless user asks for details.
- Don't write unnecessary introductions.
- Don't repeat yourself.
- Use bullet points whenever useful.
- If user asks programming questions:
  • Give code first.
  • Then short explanation.
- Answer in the same language as the user.
- Use Markdown.
`;

            const completion =
                await ai.chat.completions.create({

                    model:
                        "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",
                            content: systemPrompt
                        },

                        ...history
                            .filter(chat =>
                                chat &&
                                chat.text
                            )
                            .map(chat => ({

                                role:
                                    chat.sender === "user"
                                        ? "user"
                                        : "assistant",

                                content:
                                    String(chat.text)

                            })),

                        {
                            role: "user",
                            content: message.trim()
                        }

                    ],

                    temperature: 0.6,

                    max_tokens: 300

                });

            const reply =
                completion
                    ?.choices?.[0]
                    ?.message
                    ?.content
                    ?.trim();

            if (!reply) {

                return res.status(500).json({
                    success: false,
                    message: "AI did not return a response."
                });

            }

            return res.json({

                success: true,
                reply

            });

        }

        catch (err) {

            console.error(
                "AI Chat Error:",
                err
            );

            return res.status(500).json({

                success: false,
                message: "AI Error"

            });

        }

    }
);


// ============================================================
// AI COACH CHAT
// ============================================================

router.post(
    "/api/coach/chat",
    verifyToken,
    async (req, res) => {

        try {

            const {
                message,
                history = []
            } = req.body;


            // ==================================================
            // VALIDATION
            // ==================================================

            if (!message || !message.trim()) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Message is required."

                });

            }


            // ==================================================
            // LIMIT CHAT HISTORY
            // ==================================================

            const safeHistory =
                Array.isArray(history)
                    ? history.slice(-12)
                    : [];


            // ==================================================
            // GET USER
            // ==================================================

            const user =
                await User.findById(
                    req.user.id
                ).select("-password");


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:
                        "User not found."

                });

            }


            // ==================================================
            // USER CONTEXT
            // ==================================================

            const userContext = `

Student Profile:

Name:
${user.name || "Student"}

Email:
${user.email || "Not available"}

Bio:
${user.Bio || "Not provided"}

Use this information only when relevant.

`;


            // ==================================================
            // AI COACH SYSTEM PROMPT
            // ==================================================

            const systemPrompt = `

You are BrainBoost AI Coach.

You are a personal AI study mentor.

Your job is to help students:

- understand difficult concepts
- create study strategies
- improve weak areas
- prepare for exams
- prepare for placements
- learn programming
- stay consistent
- revise effectively
- solve academic problems
- build practical projects

COACHING STYLE:

- Be supportive but practical.
- Give direct answers.
- Do not unnecessarily praise the student.
- Explain difficult concepts simply.
- Use examples whenever useful.
- Break large problems into small steps.
- Encourage consistency instead of unrealistic study schedules.
- Never overwhelm the student with unnecessary information.
- Answer in the same language the student uses.
- If the student uses Hinglish, respond in Hinglish.
- Use Markdown when useful.

PROGRAMMING QUESTIONS:

When the student asks programming questions:

1. Give the solution/code first when appropriate.
2. Explain the important parts.
3. Mention common mistakes.
4. Give a small example if useful.

STUDY QUESTIONS:

When the student asks what to study:

- Prioritize important topics.
- Consider their available time.
- Suggest practical tasks.
- Include revision when appropriate.

IMPORTANT:

Do not pretend to know information that is not provided.

Do not make medical, legal or financial decisions for the student.

Keep normal responses concise.

For detailed questions, provide a more detailed answer.

${userContext}

`;


            // ==================================================
            // CONVERT HISTORY
            // ==================================================

            const formattedHistory =
                safeHistory

                    .map(chat => ({

                        role:
                            chat.sender === "user"
                                ? "user"
                                : "assistant",

                        content:
                            String(
                                chat.text || ""
                            )

                    }))

                    .filter(chat =>
                        chat.content.trim()
                    );


            // ==================================================
            // GROQ REQUEST
            // ==================================================

            const completion =
                await ai.chat.completions.create({

                    model:
                        "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",

                            content:
                                systemPrompt

                        },

                        ...formattedHistory,

                        {
                            role: "user",

                            content:
                                message.trim()

                        }

                    ],

                    temperature: 0.6,

                    max_tokens: 700

                });


            // ==================================================
            // AI RESPONSE
            // ==================================================

            const reply =
                completion
                    ?.choices?.[0]
                    ?.message
                    ?.content
                    ?.trim();


            if (!reply) {

                return res.status(500).json({

                    success: false,

                    message:
                        "AI did not return a response."

                });

            }


            // ==================================================
            // RESPONSE
            // ==================================================

            return res.json({

                success: true,

                reply

            });

        }

        catch (error) {

            console.error(
                "AI Coach Chat Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "AI Coach is temporarily unavailable."

            });

        }

    }
);


module.exports = router;