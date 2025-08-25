"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const cors_1 = __importDefault(require("cors"));
const db_1 = require("./db");
const auth_1 = require("./auth");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const util_1 = require("./util");
require("dotenv/config");
const app = (0, express_1.default)();
app.use(express_1.default.json());
let corsOptions = {
    "origin": "http://localhost:5173",
    "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
    "preflightContinue": false,
    "optionsSuccessStatus": 204
};
app.use((0, cors_1.default)(corsOptions));
app.post('/api/v1/signup', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password } = req.body;
    const response = yield db_1.Usermodel.create({
        username: username,
        password: password
    });
    if (response) {
        res.json({
            message: "Signup Done"
        });
    }
}));
app.post('/api/v1/signin', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { username, password } = req.body;
    const response = yield db_1.Usermodel.findOne({
        username: username,
        password: password
    });
    if (response) {
        const JWT_SECRET = process.env.JWT_SECRET;
        const token = jsonwebtoken_1.default.sign(username, JWT_SECRET);
        res.json({
            token: token,
            message: "You are logedin"
        });
    }
    else {
        res.json({
            message: "incorrect username or password"
        });
    }
}));
app.post('/api/v1/content', auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { type, link, title } = req.body;
    //@ts-ignore
    const userId = req.userId;
    const response = yield db_1.contentmodel.create({
        type: type,
        link: link,
        title: title,
        userId: userId
    });
    if (response) {
        res.json({
            message: "Post created successfully"
        });
    }
    else {
        res.json({
            message: "something went wrong"
        });
    }
}));
app.get("/api/v1/content", auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.contentmodel.find({
        //@ts-ignore
        userId: req.userId
    }).populate("userId", "username");
    res.json({
        "contents": response
    });
}));
app.get("/api/v1/content/youtube", auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.contentmodel.find({
        //@ts-ignore
        userId: req.userId,
        type: "youtube"
    });
    if (response) {
        res.json({
            "contents": response
        });
    }
    else {
        res.json({
            message: "Unable to fetch"
        });
    }
}));
app.get("/api/v1/content/tweeter", auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.contentmodel.find({
        //@ts-ignore
        userId: req.userId,
        type: "tweeter"
    });
    if (response) {
        res.json({
            "contents": response
        });
    }
    else {
        res.json({
            message: "Unable to fetch"
        });
    }
}));
app.get("/api/v1/content/linkedin", auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const response = yield db_1.contentmodel.find({
        //@ts-ignore
        userId: req.userId,
        type: "linkedin"
    });
    if (response) {
        res.json({
            "contents": response
        });
    }
    else {
        res.json({
            message: "Unable to fetch"
        });
    }
}));
app.delete("/api/v1/delete", auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const contentId = req.body.contentId;
    const response = yield db_1.contentmodel.deleteOne({
        _id: contentId,
        //@ts-ignore
        userId: req.userId
    });
    if (response.deletedCount) {
        res.json({
            message: "Deleted Successfully"
        });
    }
    else {
        res.json({
            message: "something went wrong"
        });
    }
}));
app.post("/api/v1/brain/share", auth_1.Authentication, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { share } = req.body;
    const hash = (0, util_1.hashlink)(10);
    if (share) {
        const findhash = yield db_1.linkmodel.findOne({
            //@ts-ignore
            userId: req.userId
        });
        if (findhash) {
            return res.json({
                hash: `${findhash.hash}`
            });
        }
        const response = yield db_1.linkmodel.create({
            //@ts-ignore
            userId: req.userId,
            hash: hash
        });
    }
    res.json({
        share: "msg link in copied",
        hash: `/api/v1/brain/${hash}`
    });
}));
app.get("/api/v1/brain/:shareLink", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const shareLink = req.params.shareLink;
    const response = yield db_1.linkmodel.findOne({
        hash: shareLink
    });
    if (!response) {
        return res.status(401).json({
            message: "Sorry Incorrect input"
        });
    }
    const content = yield db_1.contentmodel.find({
        userId: response.userId
    });
    const user = yield db_1.Usermodel.findOne({
        _id: response.userId
    });
    if (!user) {
        return res.json({
            message: "User Not Found"
        });
    }
    res.json({
        username: user.username,
        content: content
    });
}));
const MONGO_URL = process.env.MONGO_URL;
function main(PORT) {
    return __awaiter(this, void 0, void 0, function* () {
        yield mongoose_1.default.connect(MONGO_URL);
        app.listen(PORT, () => {
            console.log(`http://localhost:${PORT}`);
        });
    });
}
main(3001);
