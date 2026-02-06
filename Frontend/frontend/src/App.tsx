import { useEffect, useRef, useState } from "react";

function App(){
  const [messages, setMessages]=useState(["hi there","Devansh Behl","Aditi Bambal"]);
  const inputRef=useRef<HTMLInputElement>(null);
  const wsRef = useRef<WebSocket >(null);
  useEffect(()=>{
    const ws =new WebSocket("ws://localhost:8080");

    ws.onmessage=(event)=>{
      setMessages(m=>[...m,event.data])
    }
    wsRef.current=ws;
    ws.onopen=()=>{
      ws.send(JSON.stringify({
        "type":"join",
        "payload":{
          "room":"213"
        }
      }))
    }
    return () => {
    console.log("cleanup");
    ws.close();
  };

    
  },[])

  return <div className="h-screen  bg-black flex flex-col justify-between">
    <div className="text-white p-5 m-3 flex flex-col">
      {messages.map(message => <span className="bg-white text-black flex inline-flex w-fit m-3  border-white border-1 px-6 py-2  rounded-2xl">{message}</span>)}
    </div>
    <div className="text-white w-full flex ">
      <input ref={inputRef} type="text" placeholder="message..." className=" rounded-full w-full border-white border-1 m-3 px-5 py-3 "></input>
      <button className="bg-slate-300 rounded-3xl text-black px-5 m-3 py-3 cursor-pointer hover:bg-white" onClick={()=>{
        if(!wsRef.current) return;
        if(!inputRef.current) return;
        wsRef.current.send(JSON.stringify({
          "type":"chat",
          "payload":{
            "message":inputRef.current.value
          }
        })) 
      }}>Send</button>
    </div>
    
  </div>
}
export default App;