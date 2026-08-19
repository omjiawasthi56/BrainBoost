const userLimits = {};

const LIMIT = 20;
const WINDOW = 60 * 60 * 1000;

function chatLimiter(req, res, next) {

    const userId = req.user.id;
    const now = Date.now();

    if (!userLimits[userId]) {

        userLimits[userId] = {
            count: 0,
            startTime: now
        };

    }

    const user = userLimits[userId];

    if (now - user.startTime > WINDOW) {

        user.count = 0;
        user.startTime = now;

    }

    if (user.count >= LIMIT) {

        return res.status(429).json({
            success: false,
            message: "You have reached your AI limit."
        });

    }

    user.count++;

    next();
}

module.exports = chatLimiter;