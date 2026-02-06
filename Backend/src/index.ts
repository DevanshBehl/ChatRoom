import { WebSocket, WebSocketServer } from "ws";

interface User{
    socket:WebSocket;
    room:string 
}

let allSockets:User[]=[];

const wss = new WebSocketServer({port:8080});

wss.on("connection",(socket)=>{
    console.log("user connected");
    socket.on("message",(message)=>{
        const parsedMessage=JSON.parse(message.toString());
        if(parsedMessage.type==="join"){
            allSockets.push({
                socket:socket,
                room:parsedMessage.payload.room
            })
        }
        if(parsedMessage.type==="chat"){
            let room:string | undefined;
            for(let i=0;i<allSockets.length;i++){
                if(allSockets[i]?.socket===socket){
                    room=allSockets[i]?.room;
                }
            }
            if (!room) return
            for(let i=0;i<allSockets.length;i++){
                if(allSockets[i]?.room===room){
                    allSockets[i]?.socket.send(parsedMessage.payload.message)
                }
            }
        }
    })
    socket.on("close",()=>{
        allSockets=allSockets.filter(x=> x.socket !==socket)
    })
})