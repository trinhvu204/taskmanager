const AuthService = require("../services/AuthService");
const service = new AuthService();

exports.register = async (req, res) => {
    try {
        const result = await service.register(req.body);
        res.json(result);   // trả { user, token }
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

exports.login = async (req, res) => {
    try {
        const result = await service.login(req.body.email, req.body.password);
        res.json(result);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};
