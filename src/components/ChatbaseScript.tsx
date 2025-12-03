
import { useEffect } from 'react';

// Extend the Window interface to include chatbase
declare global {
  interface Window {
    chatbase: any;
  }
}

const ChatbaseScript = () => {
  useEffect(() => {
    // Only add the script if we're not on login/register pages
    const currentPath = window.location.pathname;
    if (currentPath === '/login' || currentPath === '/register' || currentPath === '/') {
      return;
    }

    // Chatbase integration script
    (function(){
      if(!window.chatbase || window.chatbase("getState")!=="initialized"){
        window.chatbase=(...args: any[])=>{
          if(!window.chatbase.q){window.chatbase.q=[]}
          window.chatbase.q.push(args)
        };
        window.chatbase=new Proxy(window.chatbase,{
          get(target: any, prop: string){
            if(prop==="q"){return target.q}
            return(...args: any[])=>target(prop,...args)
          }
        })
      }
      const onLoad=function(){
        const script=document.createElement("script");
        script.src="https://www.chatbase.co/embed.min.js";
        script.id="N--Gf5PTxb_iM_eBa4iVH";
        (script as any).domain="www.chatbase.co";
        document.body.appendChild(script)
      };
      if(document.readyState==="complete"){onLoad()}
      else{window.addEventListener("load",onLoad)}
    })();

    // Cleanup function to remove script when component unmounts
    return () => {
      const existingScript = document.getElementById("N--Gf5PTxb_iM_eBa4iVH");
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return null;
};

export default ChatbaseScript;
