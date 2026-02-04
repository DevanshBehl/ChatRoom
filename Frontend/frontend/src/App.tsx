import { useEffect, useState,useRef } from "react";


function App(){
  const [socket,setSocket]=useState();
  //@ts-ignore
  const inputref=useRef<HTMLInputElement>();
  const sendMessage=()=>{
    if(!socket){
      return;
    }
    //@ts-ignore
    const message=inputref.current.value.toString();
    //@ts-ignore
    socket.send(message)

  }
  useEffect(()=>{
    const ws = new WebSocket("ws://localhost:8080");
    //@ts-ignore
    setSocket(ws);
    ws.onmessage=(ev)=>{
      alert(ev.data);
    }
  },[])
  
  return(<div>
    
    <input ref={inputref} type="text" placeholder="enter message..."></input>
    <button onClick={sendMessage}>Send</button>
  </div>)
}
export default App;