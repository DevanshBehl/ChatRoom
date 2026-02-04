import websocket from "ws";
const wss = new websocket.WebSocketServer({port:8080});
wss.on("connection",function(socket){
    console.log("hi");
    socket.on("message",(e)=>{
        socket.send(e.toString());
    })
 })