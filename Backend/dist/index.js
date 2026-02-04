"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = __importDefault(require("ws"));
const wss = new ws_1.default.WebSocketServer({ port: 8080 });
wss.on("connection", function (socket) {
    console.log("hi");
    socket.on("message", (e) => {
        socket.send(e.toString());
    });
});
//# sourceMappingURL=index.js.map