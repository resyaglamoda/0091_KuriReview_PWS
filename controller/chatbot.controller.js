const chatbotService = require("../services/chatbot.service");

exports.chat = async (req, res, next) => {
    try {
        const result = await chatbotService.getRecommendation(
            req.body.message
        );

        res.json({
            success: true,
            assistant: "KuriAI",
            data: result
        });
    } catch (error) {
        next(error);
    }
};