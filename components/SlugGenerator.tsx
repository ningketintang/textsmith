"use client";
import { useState, useEffect } from "react";

export default function SlugGenerator() {
  const [input, setInput] = useState("");
  const [sep, setSep] = useState("-");
  const [lower, setLower] = useState(true);
  const [copied, setCopied] = useState(false);

  const slug = (() => {
    let s = lower ? input.toLowerCase() : input;
    s = s.replace(/[^\w\s-]/g, "").replace(/\s+/g, sep).replace(new RegExp(`${sep}+`,"g"), sep).replace(new RegExp(`^${sep}|${sep}$`,"g"), "");
    return s;
  })();

  const copy = () => { navigator.clipboard.writeText(slug); setCopied(true); setTimeout(()=>setCopied(false),1500); };

  return (
    <div className="max-w-3xl space-y-4">
      <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Enter a title to slugify..." className="w-full bg-white border border-amber-200 rounded-xl px-4 py-3 text-stone-700 placeholder-stone-400 text-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100" />
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex gap-1">{["-","_","."].map(s=>(<button key={s} onClick={()=>setSep(s)} className={`px-3 py-1.5 rounded-lg text-sm ${sep===s?"bg-amber-600 text-white":"border border-amber-200 text-stone-600 hover:bg-amber-50"}`}>{s}</button>))}</div>
        <label className="flex items-center gap-2 text-sm text-stone-600"><input type="checkbox" checked={lower} onChange={e=>setLower(e.target.checked)} className="accent-amber-600" /> lowercase</label>
      </div>
      {slug && (
        <div className="bg-white border border-amber-200 rounded-xl p-4 flex items-center gap-3">
          <code className="flex-1 text-amber-700 text-sm break-all">{slug}</code>
          <button onClick={copy} className="text-xs text-amber-600 hover:text-amber-800 shrink-0">{copied?"Copied!":"Copy"}</button>
        </div>
      )}
    </div>
  );
}
