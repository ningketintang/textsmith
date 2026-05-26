"use client";
import { useState, useMemo } from "react";

const PRESETS: Record<string,string> = {
  "Email": "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
  "URL": "https?:\\/\\/[^\\s]+",
  "Phone": "\\+?\\d{1,3}[-.\\s]?\\(?\\d{1,4}\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,9}",
  "Hex color": "#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})",
  "IP": "\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}",
};

export default function RegexTool() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState({ g:true, i:true, m:false });
  const [text, setText] = useState("");

  const flagStr = Object.entries(flags).filter(([,v])=>v).map(([k])=>k).join("");
  const results = useMemo(() => {
    if (!pattern) return { valid: false, error: "", matches: [] as RegExpExecArray[] };
    try {
      const re = new RegExp(pattern, flagStr);
      const matches: RegExpExecArray[] = [];
      let m: RegExpExecArray | null;
      if (flags.g) { while ((m = re.exec(text)) !== null) matches.push(m); }
      else { m = re.exec(text); if (m) matches.push(m); }
      return { valid: true, error: "", matches };
    } catch (e: any) { return { valid: false, error: e.message, matches: [] as RegExpExecArray[] }; }
  }, [pattern, flagStr, text]);

  const highlight = () => {
    if (!results.valid || results.matches.length===0) return text;
    try {
      const re = new RegExp(pattern, flagStr+"g");
      return text.replace(re, m => `<mark class="bg-amber-200 rounded px-0.5">${m}</mark>`);
    } catch { return text; }
  };

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex gap-2 items-center">
        <input value={pattern} onChange={e=>setPattern(e.target.value)} placeholder="Regex pattern..." className="flex-1 bg-white border border-amber-200 rounded-lg px-3 py-2 text-sm font-mono text-stone-700 placeholder-stone-400 focus:border-amber-400 focus:outline-none" />
        {(["g","i","m"] as const).map(f=>(<label key={f} className="flex items-center gap-1 text-xs text-stone-600"><input type="checkbox" checked={flags[f]} onChange={e=>setFlags({...flags,[f]:e.target.checked})} className="accent-amber-600" />{f}</label>))}
      </div>
      <div className="flex gap-1 flex-wrap">
        {Object.entries(PRESETS).map(([n,p])=>(<button key={n} onClick={()=>setPattern(p)} className="px-2 py-1 border border-amber-200 rounded text-xs text-stone-500 hover:bg-amber-50">{n}</button>))}
      </div>
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Test text..." className="w-full h-40 bg-white border border-amber-200 rounded-xl px-4 py-3 text-stone-700 placeholder-stone-400 text-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100 resize-none" />
      {!results.valid && pattern && <div className="text-sm text-red-500">Invalid regex: {results.error}</div>}
      {results.valid && results.matches.length > 0 && (
        <div className="space-y-3">
          <div className="bg-white border border-amber-200 rounded-xl p-4 text-sm text-stone-700 leading-relaxed" dangerouslySetInnerHTML={{__html: highlight()}} />
          <div className="bg-white border border-amber-200 rounded-xl divide-y divide-amber-100">
            <div className="px-4 py-2 text-xs text-stone-400">{results.matches.length} match{results.matches.length!==1?"es":""}</div>
            {results.matches.map((m,i)=>(<div key={i} className="px-4 py-2 text-sm font-mono"><span className="text-stone-400">#{i}</span> <span className="text-amber-700">{m[0]}</span>{m.length>1&&<span className="text-stone-400 ml-2">groups: {Array.from(m).slice(1).join(", ")}</span>}</div>))}
          </div>
        </div>
      )}
      {results.valid && pattern && results.matches.length===0 && <div className="text-sm text-stone-400">No matches found</div>}
    </div>
  );
}
