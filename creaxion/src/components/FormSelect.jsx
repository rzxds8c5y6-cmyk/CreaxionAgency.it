import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./ui.jsx";

// Select-only listbox with the same visual language as the form fields.
export function FormSelect({label,value,onChange,options,className=""}) {
  const id = useId();
  const root = useRef(null);
  const trigger = useRef(null);
  const choices = useRef([]);
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState(0);
  const selected = Math.max(0, options.findIndex(item => item.value === value));
  const openMenu = (index=selected) => { setActive(index); setOpen(true); };
  const closeMenu = (restore=false) => { setOpen(false); if (restore) trigger.current?.focus(); };
  const choose = index => { onChange(options[index].value); closeMenu(true); };
  useEffect(()=>{
    if (!open) return;
    const onOutside = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown",onOutside,{passive:true});
    return ()=>document.removeEventListener("pointerdown",onOutside);
  },[open]);
  useEffect(()=>{
    if (!open) return;
    const item = choices.current[active];
    if (item) { item.focus({preventScroll:true}); item.scrollIntoView({block:"nearest",inline:"nearest"}); }
  },[open,active]);
  const handleKeys = event => {
    const key = event.key;
    if (key==="Escape") { event.preventDefault(); closeMenu(true); return; }
    if (key==="Tab") { setOpen(false); return; }
    if (key==="ArrowDown" || key==="ArrowUp" || key==="Home" || key==="End") {
      event.preventDefault();
      if (key==="Home") setActive(0);
      else if (key==="End") setActive(options.length-1);
      else setActive(i=>(i+(key==="ArrowDown"?1:-1)+options.length)%options.length);
    } else if (key==="Enter" || key===" ") { event.preventDefault(); choose(active); }
    else if (key.length===1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const match = Array.from({length:options.length},(_,i)=>(active+1+i)%options.length).find(i=>options[i].label.toLocaleLowerCase().startsWith(key.toLocaleLowerCase()));
      if (match!==undefined) { event.preventDefault(); setActive(match); }
    }
  };
  return <div ref={root} className={"relative min-w-0 "+className} onBlur={event=>{if(event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false);}}>
    <span id={id+"-label"} className="block text-sm text-white/70">{label}</span>
    <button ref={trigger} type="button" aria-labelledby={id+"-label "+id+"-value"} aria-haspopup="listbox" aria-expanded={open} aria-controls={open?id+"-list":undefined}
      className={"mt-2 flex w-full min-w-0 items-center justify-between gap-3 rounded-2xl border bg-black/40 px-5 py-4 text-left text-sm text-white outline-none transition-colors duration-200 focus-visible:border-cyan-400/60 "+(open?"border-cyan-400/60":"border-white/10 hover:border-white/25")}
      onClick={()=>open?closeMenu():openMenu()}
      onKeyDown={event=>{if(event.key==="ArrowDown"||event.key==="ArrowUp"||event.key==="Home"||event.key==="End"){event.preventDefault();openMenu(event.key==="Home"?0:event.key==="End"?options.length-1:selected);}}}>
      <span id={id+"-value"} className="min-w-0 break-words">{options[selected]?.label}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={"h-4 w-4 shrink-0 text-cyan-400 transition-transform duration-200 "+(open?"rotate-180":"")}><path d="m6 9 6 6 6-6"/></svg>
    </button>
    {open && <div id={id+"-list"} role="listbox" aria-labelledby={id+"-label"} onKeyDown={handleKeys} className="relative z-10 mt-2 max-h-64 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#111316] p-1.5 shadow-lg shadow-black/20">
      {options.map((item,index)=><button key={item.value} ref={node=>{choices.current[index]=node;}} type="button" role="option" aria-selected={item.value===value} tabIndex={-1}
        onClick={()=>choose(index)} className={"flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm outline-none transition-colors duration-150 focus:bg-white/10 hover:bg-white/10 "+(item.value===value?"bg-cyan-400/10 text-cyan-300":"text-white/75")}>
        <span className="min-w-0 break-words">{item.label}</span>{item.value===value&&<span className="shrink-0"><Icon name="check" size={16}/></span>}
      </button>)}
    </div>}
  </div>;
}
