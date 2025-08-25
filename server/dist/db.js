"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.linkmodel = exports.contentmodel = exports.Usermodel = void 0;
const mongoose_1 = require("mongoose");
const mongoose_2 = require("mongoose");
const userschema = new mongoose_2.Schema({
    username: { type: String, unique: true },
    password: String
});
const contenttype = ["tweeter", "youtube", "linkedin"];
const contentschema = new mongoose_2.Schema({
    link: { type: String, require: true },
    type: { type: String, enum: contenttype, require: true },
    title: { type: String, require: true },
    userId: { type: mongoose_2.Schema.ObjectId, ref: "user", require: true }
});
const linksschema = new mongoose_2.Schema({
    hash: String,
    userId: { type: mongoose_1.Types.ObjectId, ref: "user", require: true, unique: true }
});
exports.Usermodel = (0, mongoose_1.model)('user', userschema);
exports.contentmodel = (0, mongoose_1.model)('content', contentschema);
exports.linkmodel = (0, mongoose_1.model)("links", linksschema);
