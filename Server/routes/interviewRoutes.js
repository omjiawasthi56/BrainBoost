const express = require("express");
const ai = require("../AI/groq");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();


// ======================================================
// GENERATE INTERVIEW
// ======================================================

router.post(
    "/generate-interview",
    verifyToken,
    async (req, res) => {

        try {

            const {
                role,
                experience,
                interviewType,
                difficulty,
                questions
            } = req.body;


            // ==========================================
            // VALIDATION
            // ==========================================

            if (
                !role ||
                !experience ||
                !interviewType ||
                !difficulty ||
                !questions
            ) {

                return res.status(400).json({
                    success: false,
                    message: "All interview details are required."
                });

            }


            // ==========================================
            // AI PROMPT
            // ==========================================

            const prompt = `
You are BrainBoost AI.

Generate a professional mock interview.

Candidate Role:
${role}

Experience:
${experience}

Interview Type:
${interviewType}

Difficulty:
${difficulty}

Number of Questions:
${questions}

Rules:

Return ONLY valid JSON.

Format:

{
  "role": "${role}",
  "difficulty": "${difficulty}",
  "type": "${interviewType}",
  "questions": [
    {
      "question": "Question here"
    }
  ]
}

Don't write markdown.

Don't write explanation.

Don't write \`\`\`json.

Only return JSON.
`;


            // ==========================================
            // GROQ AI REQUEST
            // ==========================================

            const completion =
                await ai.chat.completions.create({

                    model: "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",

                            content:
                                "You are BrainBoost Interview Generator."
                        },

                        {
                            role: "user",

                            content: prompt
                        }

                    ],

                    temperature: 0.6,

                    max_tokens: 2000

                });


            // ==========================================
            // AI RESPONSE
            // ==========================================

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
                        "AI did not return an interview."
                });

            }


            // ==========================================
            // REMOVE JSON MARKDOWN IF AI ADDS IT
            // ==========================================

            aiReply = aiReply
                .replace(/^```json/i, "")
                .replace(/^```/i, "")
                .replace(/```$/i, "")
                .trim();


            // ==========================================
            // PARSE JSON
            // ==========================================

            let interview;

            try {

                interview =
                    JSON.parse(aiReply);

            }

            catch (error) {

                console.error(
                    "Interview JSON Parse Error:",
                    error
                );

                console.error(
                    "AI Response:",
                    aiReply
                );

                return res.status(500).json({

                    success: false,

                    message:
                        "Invalid AI interview response."
                });

            }


            // ==========================================
            // RESPONSE
            // ==========================================

            return res.json({

                success: true,

                interview

            });

        }

        catch (error) {

            console.error(
                "Interview Generation Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Interview Generation Failed"

            });

        }

    }
);



// ======================================================
// EVALUATE INTERVIEW ANSWER
// ======================================================

router.post(
    "/evaluate-answer",
    verifyToken,
    async (req, res) => {

        try {

            const {
                question,
                answer,
                role,
                difficulty,
                interviewType
            } = req.body;


            // ==========================================
            // VALIDATION
            // ==========================================

            if (!question || !answer) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Question and answer are required."

                });

            }


            // ==========================================
            // AI EVALUATION PROMPT
            // ==========================================

            const prompt = `
You are BrainBoost AI, a professional interview evaluator.

Your job is to evaluate ONLY the candidate's answer to the CURRENT QUESTION.

IMPORTANT:

Do NOT use information from any previous question.

Do NOT reuse feedback from another question.

The feedback MUST be specifically related to the CURRENT QUESTION.

Candidate Role:
${role || "Not specified"}

Interview Type:
${interviewType || "Not specified"}

Difficulty:
${difficulty || "Not specified"}

CURRENT QUESTION:
${question}

CANDIDATE ANSWER:
${answer}

Evaluate the candidate's answer based ONLY on the CURRENT QUESTION.

Return ONLY valid JSON.

Required format:

{
  "score": 1,
  "strength": "Short specific strength related to this question.",
  "improvement": "Specific improvement related to this question.",
  "idealAnswer": "Correct concise answer to THIS question."
}

Rules:

1. Score must be an integer from 1 to 10.

2. Evaluate ONLY the candidate answer above.

3. The improvement MUST refer to the CURRENT QUESTION.

4. The idealAnswer MUST answer the CURRENT QUESTION.

5. NEVER copy an ideal answer from another question.

6. If the candidate gives an irrelevant answer such as "hello", "I don't know", or random text:

   - give a low score
   - explain that the answer does not address the question
   - provide the correct ideal answer for THIS QUESTION.

7. Strength must be specific to the candidate's actual answer.

8. Improvement must be specific to the candidate's actual answer.

9. Do NOT return markdown.

10. Do NOT return \`\`\`json.

11. Return ONLY JSON.
`;


            // ==========================================
            // GROQ AI REQUEST
            // ==========================================

            const completion =
                await ai.chat.completions.create({

                    model:
                        "llama-3.3-70b-versatile",

                    messages: [

                        {
                            role: "system",

                            content:
                                "You are BrainBoost AI Interview Evaluator. Always evaluate only the current question and never reuse previous question feedback."
                        },

                        {
                            role: "user",

                            content: prompt
                        }

                    ],

                    temperature: 0.2,

                    max_tokens: 1200

                });


            // ==========================================
            // AI RESPONSE
            // ==========================================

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
                        "AI did not return evaluation."

                });

            }


            console.log(
                "AI RAW EVALUATION:",
                aiReply
            );


            // ==========================================
            // REMOVE JSON MARKDOWN
            // ==========================================

            aiReply = aiReply
                .replace(/^```json/i, "")
                .replace(/^```/i, "")
                .replace(/```$/i, "")
                .trim();


            // ==========================================
            // PARSE JSON
            // ==========================================

            let feedback;

            try {

                feedback =
                    JSON.parse(aiReply);

            }

            catch (parseError) {

                console.error(
                    "AI JSON Parse Error:",
                    parseError
                );

                return res.status(500).json({

                    success: false,

                    message:
                        "Invalid AI evaluation response."

                });

            }


            // ==========================================
            // NORMALIZE SCORE
            // ==========================================

            let score =
                Number(feedback.score);


            if (!Number.isFinite(score)) {

                score = 1;

            }


            score =
                Math.min(
                    10,
                    Math.max(
                        1,
                        Math.round(score)
                    )
                );


            // ==========================================
            // FINAL FEEDBACK
            // ==========================================

            const finalFeedback = {

                score,

                strength:
                    feedback.strength ||
                    "No specific strength identified.",

                improvement:
                    feedback.improvement ||
                    "Try to provide a more relevant and detailed answer.",

                idealAnswer:
                    feedback.idealAnswer ||
                    "No ideal answer available."

            };


            console.log(
                "FINAL FEEDBACK:",
                finalFeedback
            );


            // ==========================================
            // RESPONSE
            // ==========================================

            return res.json({

                success: true,

                feedback:
                    finalFeedback

            });

        }

        catch (error) {

            console.error(
                "Interview Evaluation Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Interview Evaluation Failed"

            });

        }

    }
);


module.exports = router;