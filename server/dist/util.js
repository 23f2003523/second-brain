"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashlink = hashlink;
function hashlink(len) {
    const length = len;
    let hash = "";
    const options = "hello123iamroshanpandit611";
    for (let i = 0; i < len; i++) {
        hash = hash + options[Math.floor(Math.random() * options.length)];
    }
    return hash;
}
