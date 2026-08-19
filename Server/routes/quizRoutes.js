const express = require("express");
const ai = require("../AI/groq");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/generate-quiz", verifyToken, async (req, res) => {
    try {
        const {
            topic,
            difficulty,
            questions,
            studyText
        } = req.body;

        const prompt = `
You are BrainBoost AI, an advanced quiz generator.

Generate a completely NEW and UNIQUE quiz.

Topic:
${topic}

Difficulty:
${difficulty}

Number of Questions:
${questions}

Study Material:
${studyText || "No study material provided."}

IMPORTANT UNIQUENESS RULES:

1. Every question must be different from the questions generated in previous quiz attempts.

2. Avoid common/repeated questions whenever possible.

3. Do NOT generate generic questions such as:
   - "What is ${topic}?"
   - "What is the definition of ${topic}?"
   unless the concept is specifically important.

4. Cover different concepts, subtopics, use cases, examples, debugging situations,
   practical scenarios and conceptual understanding.

5. If the topic is programming, mix:
   - Conceptual questions
   - Code/output questions
   - Debugging questions
   - Scenario-based questions
   - Best-practice questions

6. Do not repeat the same question with slightly different wording.

7. Questions must be appropriate for the selected difficulty.

8. Every question must have exactly 4 options.

9. Only ONE option must be correct.

10. The correctAnswer must exactly match one of the options.

11. Explanations must explain why the correct option is correct.

12. Generate exactly ${questions} questions.

13. Return ONLY valid JSON.

Return this exact structure:

{
  "title": "${topic} Quiz",
  "questions": [
    {
      "question": "Unique question here",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correctAnswer": "Exactly one option",
      "explanation": "Explanation"
    }
  ]
}

Do NOT write markdown.
Do NOT write \`\`\`json.
Do NOT write anything outside JSON.
`;

        const completion = await ai.chat.completions.create({
            model: "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "system",
                    content: "You are BrainBoost Quiz Generator."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],

            temperature: 0.5,
            max_tokens: 2500
        });

        let aiReply = completion
            ?.choices?.[0]
            ?.message
            ?.content
            ?.trim();

        if (!aiReply) {
            return res.status(500).json({
                success: false,
                message: "AI did not return a response."
            });
        }

        // Remove markdown if AI accidentally adds it
        
        let quiz;

        try {
            quiz = JSON.parse(aiReply);
        } catch (error) {
            console.error("Quiz JSON Parse Error:", error);
            console.error("AI Response:", aiReply);

            return res.status(500).json({
                success: false,
                message: "Invalid AI JSON"
            });
        }

        return res.json({
            success: true,
            quiz
        });

    } catch (err) {
        console.error("Quiz Generation Error:", err);

        return res.status(500).json({
            success: false,
            message: "Quiz Generation Failed"
        });
    }
});

module.exports = router;