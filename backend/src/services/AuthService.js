const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserRepository = require("../repositories/UserRepository");

class AuthService {
    constructor() {
        this.repo = new UserRepository();
    }

    async register(data) {
        const exists = await this.repo.findByEmail(data.email);
        if (exists) throw new Error("Email already exists");

        const hash = await bcrypt.hash(data.password, 10);
        data.password = hash;

        const user = await this.repo.create(data);

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        const { password, ...safeUser } = user.toObject();

        return { user: safeUser, token };
    }

    async login(email, password) {
        const user = await this.repo.findByEmail(email);
        if (!user) throw new Error("User not found");

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) throw new Error("Wrong password");

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return { user, token };
    }
}

module.exports = AuthService;
