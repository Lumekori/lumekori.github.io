/* Default to light unless the visitor has explicitly saved dark or light. */
(()=>{try{const t=localStorage.getItem("lumekori-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})();
