const express = require("express");

const router = express.Router();

const ai = require("../AI/groq");

const User = require("../models/User");
const Note = require("../models/Note");
const Performance = require("../models/Performance");

const verifyToken = require("../middleware/authMiddleware");
const chatLimiter = require("../middleware/chatLimiter");


// ============================================================
// AI CHAT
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

                        ...history.map(chat => ({

                            role:
                                chat.sender === "user"
                                    ? "user"
                                    : "assistant",

                            content:
                                String(chat.text || "")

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

                    message:
                        "AI did not return a response."

                });

            }


            return res.json({

                success: true,

                reply

            });

        }

        catch (error) {

            console.error(
                "AI Chat Error:",
                error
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
    "/chat",
    verifyToken,
    async (req, res) => {

        try {

            const {
                message,
                history = []
            } = req.body;


            if (!message || !message.trim()) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Message is required."

                });

            }


            const safeHistory =
                Array.isArray(history)
                    ? history.slice(-12)
                    : [];


            const user =
                await User.findById(req.user.id)
                    .select("-password");


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:
                        "User not found."

                });

            }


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


            const formattedHistory =
                safeHistory
                    .map(chat => ({

                        role:
                            chat.sender === "user"
                                ? "user"
                                : "assistant",

                        content:
                            String(chat.text || "")

                    }))
                    .filter(chat =>
                        chat.content.trim()
                    );


            const completion =
                await ai.chat.completions.create({

                    model:
                        "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",
                            content: systemPrompt
                        },

                        ...formattedHistory,

                        {
                            role: "user",
                            content: message.trim()
                        }

                    ],

                    temperature: 0.6,

                    max_tokens: 700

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

                    message:
                        "AI did not return a response."

                });

            }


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



// ============================================================
// STUDY PLAN
// ============================================================

router.post(
    "/study-plan",
    verifyToken,
    async (req, res) => {

        try {

            const {
                goal,
                subjects,
                dailyTime,
                duration,
                level
            } = req.body;


            if (!goal || !subjects) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Learning goal and subjects are required."

                });

            }


            const prompt = `
You are BrainBoost AI Study Coach.

Create a personalized study plan for a student.

Student Information:

Learning Goal:
${goal}

Subjects / Topics:
${subjects}

Current Level:
${level || "Beginner"}

Daily Study Time:
${dailyTime} hours

Plan Duration:
${duration} days


IMPORTANT RULES:

1. Create a realistic and practical study plan.
2. Do not overload the student.
3. Divide topics logically.
4. Include revision and practice.
5. Include projects or practical exercises when appropriate.
6. Keep daily tasks achievable.
7. Adapt the difficulty according to the student's level.
8. Return ONLY valid JSON.
9. Do NOT use markdown.
10. Do NOT write anything outside JSON.

Return exactly this structure:

{
  "title": "Personalized Study Plan",
  "overview": "Short explanation of the strategy",
  "days": [
    {
      "title": "Day 1 - Topic",
      "duration": 120,
      "description": "What the student should learn today",
      "tasks": [
        "Task 1",
        "Task 2",
        "Task 3"
      ]
    }
  ]
}

The "days" array should contain a practical roadmap covering the requested duration.

Duration should be in minutes.

Make the plan suitable for a real student.
`;


            const completion =
                await ai.chat.completions.create({

                    model:
                        "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",

                            content:
                                "You are BrainBoost AI Study Coach. Return only valid JSON."

                        },

                        {
                            role: "user",

                            content: prompt

                        }

                    ],

                    temperature: 0.6,

                    max_tokens: 5000

                });


            let aiReply =
                completion
                    ?.choices?.[0]
                    ?.message
                    ?.content
                    ?.trim();


            if (!aiReply) {

                return res.status(500).json({

                    success: false,

                    message:
                        "AI did not return a study plan."

                });

            }


            aiReply = aiReply
                .replace(/^```json/i, "")
                .replace(/^```/i, "")
                .replace(/```$/i, "")
                .trim();


            let plan;

            try {

                plan = JSON.parse(aiReply);

            }

            catch (parseError) {

                console.error(
                    "Study Plan JSON Error:",
                    parseError
                );

                console.error(
                    "AI Response:",
                    aiReply
                );

                return res.status(500).json({

                    success: false,

                    message:
                        "AI generated an invalid study plan."

                });

            }


            return res.json({

                success: true,

                plan

            });

        }

        catch (error) {

            console.error(
                "Study Plan Generation Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to generate AI study plan."

            });

        }

    }
);



// ============================================================
// GET WEAKNESSES
// ============================================================

router.get(
    "/weakness",
    verifyToken,
    async (req, res) => {

        try {

            return res.json({

                success: true,

                weaknesses: []

            });

        }

        catch (error) {

            console.error(
                "Weakness Fetch Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to fetch weaknesses."

            });

        }

    }
);



// ============================================================
// SAVE PERFORMANCE
// ============================================================

router.post(
    "/performance",
    verifyToken,
    async (req, res) => {

        try {

            const {
                type,
                topic,
                score,
                totalQuestions = 0,
                correctAnswers = 0,
                difficulty = "Medium",
                metadata = {}
            } = req.body;


            if (
                !type ||
                !topic ||
                score === undefined
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Type, topic and score are required."

                });

            }


            const allowedTypes = [
                "quiz",
                "interview",
                "practice"
            ];


            if (!allowedTypes.includes(type)) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Invalid performance type."

                });

            }


            const numericScore =
                Number(score);


            if (
                Number.isNaN(numericScore) ||
                numericScore < 0 ||
                numericScore > 100
            ) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Score must be between 0 and 100."

                });

            }


            const performance =
                await Performance.create({

                    userId: req.user.id,

                    type,

                    topic:
                        String(topic).trim(),

                    score:
                        numericScore,

                    totalQuestions:
                        Number(totalQuestions) || 0,

                    correctAnswers:
                        Number(correctAnswers) || 0,

                    difficulty,

                    metadata

                });


            return res.status(201).json({

                success: true,

                message:
                    "Performance saved successfully.",

                performance

            });

        }

        catch (error) {

            console.error(
                "Performance Save Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to save performance."

            });

        }

    }
);



// ============================================================
// GET PERFORMANCE
// ============================================================

router.get(
    "/performance",
    verifyToken,
    async (req, res) => {

        try {

            const performances =
                await Performance.find({

                    userId: req.user.id

                })
                .sort({
                    createdAt: -1
                })
                .limit(100);


            return res.json({

                success: true,

                performances

            });

        }

        catch (error) {

            console.error(
                "Performance Fetch Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to fetch performance."

            });

        }

    }
);



// ============================================================
// ANALYZE WEAKNESS
// ============================================================

router.post(
    "/weakness/analyze",
    verifyToken,
    async (req, res) => {

        try {

            const userId =
                req.user.id;


            const user =
                await User.findById(userId)
                    .select("name Bio");


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:
                        "User not found."

                });

            }


            const performances =
                await Performance.find({
                    userId
                })
                .sort({
                    createdAt: -1
                })
                .limit(100);


            if (!performances.length) {

                return res.json({

                    success: true,

                    weaknesses: [],

                    message:
                        "Complete some quizzes or interviews first."

                });

            }


            const performanceContext =
                performances
                    .map((item, index) => {

                        return `
Performance ${index + 1}:

Type:
${item.type || "Unknown"}

Topic:
${item.topic || "Unknown"}

Score:
${item.score ?? 0}/100

Difficulty:
${item.difficulty || "Medium"}

Questions:
${item.totalQuestions || 0}

Correct Answers:
${item.correctAnswers || 0}

Date:
${item.createdAt}
`;

                    })
                    .join("\n");


            const prompt = `
You are BrainBoost AI Weakness Detection Engine.

Analyze the student's ACTUAL performance data.

Student:
Name: ${user.name || "Student"}

Bio:
${user.Bio || "Not provided"}


ACTUAL PERFORMANCE DATA:

${performanceContext}


IMPORTANT RULES:

1. Use ONLY the performance data provided above.
2. Identify topics where the student is performing poorly.
3. Group similar topics when appropriate.
4. Give higher priority to consistently low scores.
5. If a topic has a score below 50:
   level = "High"
6. If score is between 50 and 74:
   level = "Medium"
7. If score is 75 or above:
   level = "Low"
8. The "score" field represents the student's performance score from 0-100.
9. Do NOT invent performance scores.
10. Maximum 6 weaknesses.
11. If all performance is strong, return fewer weaknesses or an empty array.
12. Return ONLY valid JSON.
13. Do NOT use Markdown.
14. Do NOT write anything outside JSON.

Return EXACTLY:

{
  "weaknesses": [
    {
      "topic": "JavaScript",
      "level": "High",
      "score": 45,
      "reason": "Recent performance shows difficulty with JavaScript concepts.",
      "recommendation": "Revise core JavaScript concepts and complete practice questions."
    }
  ]
}
`;


            const completion =
                await ai.chat.completions.create({

                    model:
                        "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",

                            content:
                                "You are BrainBoost AI Weakness Analyzer. Return ONLY valid JSON."

                        },

                        {
                            role: "user",

                            content: prompt

                        }

                    ],

                    temperature: 0.3,

                    max_tokens: 2500

                });


            let aiReply =
                completion
                    ?.choices?.[0]
                    ?.message
                    ?.content
                    ?.trim();


            if (!aiReply) {

                return res.status(500).json({

                    success: false,

                    message:
                        "AI did not return weakness analysis."

                });

            }


            aiReply = aiReply
                .replace(/^```json/i, "")
                .replace(/^```/i, "")
                .replace(/```$/i, "")
                .trim();


            let result;

            try {

                result =
                    JSON.parse(aiReply);

            }

            catch (error) {

                console.error(
                    "Weakness JSON Parse Error:",
                    error
                );

                console.error(
                    "Raw AI Response:",
                    aiReply
                );

                return res.status(500).json({

                    success: false,

                    message:
                        "AI returned invalid weakness data."

                });

            }


            const weaknesses =
                Array.isArray(result.weaknesses)

                    ? result.weaknesses
                        .filter(item =>
                            item &&
                            item.topic
                        )
                        .slice(0, 6)

                    : [];


            return res.json({

                success: true,

                weaknesses,

                performanceCount:
                    performances.length

            });

        }

        catch (error) {

            console.error(
                "Weakness Analysis Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to analyze weaknesses."

            });

        }

    }
);



// ============================================================
// AI COACH DASHBOARD
// ============================================================

router.get(
    "/dashboard",
    verifyToken,
    async (req, res) => {

        try {

            const userId =
                req.user.id;


            const user =
                await User.findById(userId)
                    .select("name email image Bio");


            if (!user) {

                return res.status(404).json({

                    success: false,

                    message:
                        "User not found"

                });

            }


            const totalNotes =
                await Note.countDocuments({
                    userId
                });


            const performances =
                await Performance.find({
                    userId
                })
                .sort({
                    createdAt: -1
                })
                .limit(100);


            const completedActivities =
                performances.length;


            const totalLessons = 20;


            const completedLessons =
                Math.min(
                    completedActivities,
                    totalLessons
                );


            const progress =
                totalLessons > 0
                    ? Math.round(
                        (
                            completedLessons /
                            totalLessons
                        ) * 100
                    )
                    : 0;


            let averageScore = 0;


            if (performances.length > 0) {

                const totalScore =
                    performances.reduce(
                        (sum, item) =>
                            sum +
                            Number(
                                item.score || 0
                            ),
                        0
                    );


                averageScore =
                    Math.round(
                        (
                            totalScore /
                            performances.length
                        ) / 10 * 10
                    ) / 10;

            }


            // ------------------------------------------------
            // STREAK
            // ------------------------------------------------

            let streak = 0;


            if (performances.length > 0) {

                const getIndiaDate =
                    (date) => {

                        return new Intl.DateTimeFormat(
                            "en-CA",
                            {
                                timeZone:
                                    "Asia/Kolkata",

                                year:
                                    "numeric",

                                month:
                                    "2-digit",

                                day:
                                    "2-digit"

                            }
                        ).format(
                            new Date(date)
                        );

                    };


                const activityDates =
                    new Set();


                performances.forEach(
                    performance => {

                        if (
                            performance.createdAt
                        ) {

                            activityDates.add(
                                getIndiaDate(
                                    performance.createdAt
                                )
                            );

                        }

                    }
                );


                const todayString =
                    getIndiaDate(
                        new Date()
                    );


                const yesterday =
                    new Date();


                yesterday.setDate(
                    yesterday.getDate() - 1
                );


                const yesterdayString =
                    getIndiaDate(
                        yesterday
                    );


                let checkDate = null;


                if (
                    activityDates.has(
                        todayString
                    )
                ) {

                    checkDate =
                        new Date();

                }

                else if (
                    activityDates.has(
                        yesterdayString
                    )
                ) {

                    checkDate =
                        yesterday;

                }


                if (checkDate) {

                    while (true) {

                        const dateString =
                            getIndiaDate(
                                checkDate
                            );


                        if (
                            activityDates.has(
                                dateString
                            )
                        ) {

                            streak++;

                            checkDate.setDate(
                                checkDate.getDate() - 1
                            );

                        }

                        else {

                            break;

                        }

                    }

                }

            }


            // ------------------------------------------------
            // PERFORMANCE BREAKDOWN
            // ------------------------------------------------

            const quizCount =
                performances.filter(
                    item =>
                        item.type === "quiz"
                ).length;


            const interviewCount =
                performances.filter(
                    item =>
                        item.type === "interview"
                ).length;


            const practiceCount =
                performances.filter(
                    item =>
                        item.type === "practice"
                ).length;


            // ------------------------------------------------
            // COACH MESSAGE
            // ------------------------------------------------

            let coachMessage =
                "Welcome to BrainBoost AI! Start learning and your AI Coach will track your progress.";


            if (
                performances.length === 0 &&
                totalNotes === 0
            ) {

                coachMessage =
                    "Start your first learning session. Your AI Coach will analyze your activity and build your learning profile.";

            }

            else if (
                performances.length === 0 &&
                totalNotes > 0
            ) {

                coachMessage =
                    `You have uploaded ${totalNotes} ${
                        totalNotes === 1
                            ? "study note"
                            : "study notes"
                    }. Start practicing from your study material to build your learning progress.`;

            }

            else if (
                averageScore >= 8
            ) {

                coachMessage =
                    `Excellent work! Your average score is ${averageScore}/10. Keep practicing and challenge yourself with harder topics.`;

            }

            else if (
                averageScore >= 6
            ) {

                coachMessage =
                    `You're making steady progress with an average score of ${averageScore}/10. Focus on reviewing mistakes and practicing weak topics.`;

            }

            else {

                coachMessage =
                    `Your current average score is ${averageScore}/10. Review your mistakes and practice your weak topics regularly.`;

            }


            // ------------------------------------------------
            // NEXT LESSON
            // ------------------------------------------------

            let nextLesson = {

                title:
                    "Start Your First Learning Session",

                duration: 30,

                route:
                    "/quiz"

            };


            if (
                totalNotes > 0 &&
                performances.length === 0
            ) {

                nextLesson = {

                    title:
                        "Practice From Your Study Notes",

                    duration: 30,

                    route:
                        "/quiz"

                };

            }

            else if (
                averageScore < 6 &&
                performances.length > 0
            ) {

                nextLesson = {

                    title:
                        "Review Your Weak Topics",

                    duration: 20,

                    route:
                        "/ai-coach/weakness"

                };

            }

            else if (
                averageScore >= 8
            ) {

                nextLesson = {

                    title:
                        "Challenge Yourself With Advanced Topics",

                    duration: 45,

                    route:
                        "/quiz"

                };

            }

            else {

                nextLesson = {

                    title:
                        "Continue Your Learning Practice",

                    duration: 30,

                    route:
                        "/quiz"

                };

            }


            return res.json({

                success: true,

                user: {

                    name:
                        user.name,

                    email:
                        user.email,

                    image:
                        user.image,

                    Bio:
                        user.Bio

                },

                stats: {

                    streak,

                    progress,

                    completed:
                        `${completedLessons}/${totalLessons}`,

                    score:
                        `${averageScore}/10`

                },

                coachMessage,

                nextLesson,

                activity: {

                    notes:
                        totalNotes,

                    lessons:
                        completedLessons,

                    quizzes:
                        quizCount,

                    interviews:
                        interviewCount,

                    practices:
                        practiceCount,

                    totalActivities:
                        completedActivities

                },

                performance: {

                    total:
                        performances.length,

                    averageScore,

                    latestScore:
                        performances.length > 0
                            ? performances[0].score
                            : 0,

                    latestTopic:
                        performances.length > 0
                            ? performances[0].topic
                            : null

                }

            });

        }

        catch (error) {

            console.error(
                "AI Coach Dashboard Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to load AI Coach dashboard"

            });

        }

    }
);



// ============================================================
// AI COACH PROGRESS
// ============================================================

router.get(
    "/progress",
    verifyToken,
    async (req, res) => {

        try {

            const userId =
                req.user.id;


            const performances =
                await Performance.find({
                    userId
                })
                .sort({
                    createdAt: 1
                })
                .limit(100);


            const totalActivities =
                performances.length;


            const quizzes =
                performances.filter(
                    item =>
                        item.type === "quiz"
                );


            const interviews =
                performances.filter(
                    item =>
                        item.type === "interview"
                );


            const practices =
                performances.filter(
                    item =>
                        item.type === "practice"
                );


            const totalScore =
                performances.reduce(
                    (sum, item) =>
                        sum +
                        Number(
                            item.score || 0
                        ),
                    0
                );


            const averageScore =
                totalActivities > 0
                    ? Math.round(
                        (
                            totalScore /
                            totalActivities
                        ) * 10
                    ) / 10
                    : 0;


            const totalLessons = 20;


            const completedLessons =
                Math.min(
                    totalActivities,
                    totalLessons
                );


            const progress =
                totalLessons > 0
                    ? Math.round(
                        (
                            completedLessons /
                            totalLessons
                        ) * 100
                    )
                    : 0;


            const scoreTrend =
                performances.map(item => ({

                    date:
                        item.createdAt,

                    score:
                        Number(
                            item.score || 0
                        ),

                    type:
                        item.type || "activity",

                    topic:
                        item.topic || "General"

                }));


            const topicMap = {};


            performances.forEach(item => {

                const topic =
                    item.topic || "General";


                if (!topicMap[topic]) {

                    topicMap[topic] = {

                        topic,

                        totalScore: 0,

                        attempts: 0

                    };

                }


                topicMap[topic].totalScore +=
                    Number(
                        item.score || 0
                    );


                topicMap[topic].attempts++;

            });


            const topicPerformance =
                Object.values(topicMap)
                    .map(item => ({

                        topic:
                            item.topic,

                        attempts:
                            item.attempts,

                        score:
                            Math.round(
                                (
                                    item.totalScore /
                                    item.attempts
                                ) * 10
                            ) / 10

                    }))
                    .sort(
                        (a, b) =>
                            b.score - a.score
                    );


            const recentActivity =
                performances
                    .slice(-10)
                    .reverse()
                    .map(item => ({

                        type:
                            item.type || "activity",

                        topic:
                            item.topic || "General",

                        score:
                            Number(
                                item.score || 0
                            ),

                        date:
                            item.createdAt

                    }));


            let improvement = 0;


            if (performances.length >= 2) {

                const firstScore =
                    Number(
                        performances[0].score || 0
                    );


                const latestScore =
                    Number(
                        performances[
                            performances.length - 1
                        ].score || 0
                    );


                improvement =
                    Math.round(
                        (
                            latestScore -
                            firstScore
                        ) * 10
                    ) / 10;

            }


            let insight =
                "Start completing quizzes and interviews to build your learning profile.";


            if (
                totalActivities === 0
            ) {

                insight =
                    "No performance data yet. Complete your first quiz or interview and your AI Coach will start tracking your progress.";

            }

            else if (
                averageScore >= 8
            ) {

                insight =
                    `Excellent progress! Your average score is ${averageScore}/10. Keep challenging yourself with harder topics.`;

            }

            else if (
                averageScore >= 6
            ) {

                insight =
                    `You're making good progress with an average score of ${averageScore}/10. Review your mistakes to improve further.`;

            }

            else {

                insight =
                    `Your current average is ${averageScore}/10. Focus on your weak topics and practice regularly to improve.`;

            }


            return res.json({

                success: true,

                stats: {

                    averageScore,

                    totalActivities,

                    quizzes:
                        quizzes.length,

                    interviews:
                        interviews.length,

                    practices:
                        practices.length,

                    progress,

                    completed:
                        `${completedLessons}/${totalLessons}`

                },

                trend:
                    scoreTrend,

                topics:
                    topicPerformance,

                activity:
                    recentActivity,

                insight,

                summary: {

                    totalActivities,

                    averageScore,

                    improvement

                },

                activityBreakdown: {

                    quizzes:
                        quizzes.length,

                    interviews:
                        interviews.length,

                    practices:
                        practices.length

                },

                performance: {

                    latestScore:
                        performances.length > 0
                            ? Number(
                                performances[
                                    performances.length - 1
                                ].score || 0
                            )
                            : 0,

                    improvement

                }

            });

        }

        catch (error) {

            console.error(
                "Progress Tracking Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to load progress data"

            });

        }

    }
);



// ============================================================
// EXPORT
// ============================================================

module.exports = router;