"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
let allSockets = [];
const wss = new ws_1.WebSocketServer({ port: 8080 });
wss.on("connection", (socket) => {
    console.log("user connected");
    socket.on("message", (message) => {
        const parsedMessage = JSON.parse(message.toString());
        if (parsedMessage.type === "join") {
            allSockets.push({
                socket: socket,
                room: parsedMessage.payload.room
            });
        }
        if (parsedMessage.type === "chat") {
            let room;
            for (let i = 0; i < allSockets.length; i++) {
                if (allSockets[i]?.socket === socket) {
                    room = allSockets[i]?.room;
                }
            }
            if (!room)
                return;
            for (let i = 0; i < allSockets.length; i++) {
                if (allSockets[i]?.room === room) {
                    allSockets[i]?.socket.send(parsedMessage.payload.message);
                }
            }
        }
    });
    socket.on("close", () => {
        allSockets = allSockets.filter(x => x.socket !== socket);
    });
});
//# sourceMappingURL=index.js.map