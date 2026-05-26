"use client";
import { useState } from "react";

export default function Sorter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [numberAware, setNumberAware] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(true);

  const lines = input.split("\n").filter(l=>l.trim());
  const sort = (fn: (a:string,b:string)=>number) => {
    const cmp = (a:string,b:string) => caseSensitive ? fn(a,b) : fn(a.toLowerCase(),b.toLowerCase());
    const sorted = numberAware ? [...lines].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:caseSensitive?"variant":"base"})) : [...lines].sort(cmp);
    setOutput(sorted.join("\n"));
  };

  return (
    <div className="max-w-3xl space-y-4">
      <textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="One item per line..." className="w-full h-40 bg-white border border-amber-200 rounded-xl px-4 py-3 text-stone-700 placeholder-stone-400 text-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100 resize-none" />
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={()=>sort((a,b)=>a.localeCompare(b))} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">A-Z</button>
        <button onClick={()=>sort((a,b)=>b.localeCompare(a))} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">Z-A</button>
        <button onClick={()=>setOutput([...lines].sort((a,b)=>a.length-b.length).join("\n"))} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">Shortest first</button>
        <button onClick={()=>setOutput([...lines].sort((a,b)=>b.length-a.length).join("\n"))} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">Longest first</button>
        <button onClick={()=>{const a=[...lines]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} setOutput(a.join("\n"));}} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">Shuffle</button>
        <button onClick={()=>setOutput([...new Set(lines)].join("\n"))} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">Remove dupes</button>
        <button onClick={()=>setOutput([...lines].reverse().join("\n"))} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50">Reverse</button>
      </div>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm text-stone-600"><input type="checkbox" checked={numberAware} onChange={e=>setNumberAware(e.target.checked)} className="accent-amber-600" /> Number-aware</label>
        <label className="flex items-center gap-2 text-sm text-stone-600"><input type="checkbox" checked={caseSensitive} onChange={e=>setCaseSensitive(e.target.checked)} className="accent-amber-600" /> Case sensitive</label>
      </div>
      {output && (
        <div className="bg-white border border-amber-200 rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-xs text-stone-400"><span>{lines.length} items → {output.split("\n").length} items</span><button onClick={()=>{navigator.clipboard.writeText(output);}} className="text-amber-600 hover:text-amber-800">Copy</button></div>
          <pre className="text-sm text-stone-700 whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </div>
  );
}
