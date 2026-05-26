"use client";
import { useState } from "react";

const WORDS = ["lorem","ipsum","dolor","sit","amet","consectetur","adipiscing","elit","sed","do","eiusmod","tempor","incididunt","ut","labore","et","dolore","magna","aliqua","enim","ad","minim","veniam","quis","nostrud","exercitation","ullamco","laboris","nisi","ut","aliquip","ex","ea","commodo","consequat","duis","aute","irure","dolor","in","reprehenderit","voluptate","velit","esse","cillum","dolore","eu","fugiat","nulla","pariatur","excepteur","sint","occaecat","cupidatat","non","proident","sunt","in","culpa","qui","officia","deserunt","mollit","anim","id","est","laborum"];

function sentence(min=5,max=15): string {
  const n = min + Math.floor(Math.random()*(max-min));
  const w = Array.from({length:n},()=>WORDS[Math.floor(Math.random()*WORDS.length)]);
  return w[0].charAt(0).toUpperCase()+w.slice(1).join(" ")+".";
}

export default function LoremGenerator() {
  const [paras, setParas] = useState(3);
  const [sents, setSents] = useState(4);
  const [startLorem, setStartLorem] = useState(true);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const p = Array.from({length:paras}, () => {
      const s = Array.from({length:sents}, ()=>sentence());
      if (startLorem) s[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
      return s.join(" ");
    });
    setOutput(p.join("\n\n"));
    setCopied(false);
  };

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),1500); };

  return (
    <div className="max-w-3xl space-y-4">
      <div className="flex items-center gap-4 flex-wrap">
        <div><label className="text-xs text-stone-400 block mb-1">Paragraphs: {paras}</label><input type="range" min={1} max={20} value={paras} onChange={e=>setParas(+e.target.value)} /></div>
        <div><label className="text-xs text-stone-400 block mb-1">Sentences/para: {sents}</label><input type="range" min={2} max={8} value={sents} onChange={e=>setSents(+e.target.value)} /></div>
        <label className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer"><input type="checkbox" checked={startLorem} onChange={e=>setStartLorem(e.target.checked)} className="accent-amber-600" /> Start with Lorem ipsum</label>
      </div>
      <button onClick={generate} className="px-6 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors">Generate</button>
      {output && (
        <div className="bg-white border border-amber-200 rounded-xl p-6 space-y-3">
          <div className="text-stone-700 leading-relaxed text-sm" style={{fontFamily:"var(--font-playfair)"}}>{output.split("\n\n").map((p,i)=><p key={i} className="mb-3">{p}</p>)}</div>
          <div className="flex gap-3 text-xs text-stone-400"><span>{output.split(/\s+/).length} words</span><span>{output.length} chars</span></div>
          <button onClick={copy} className="text-xs text-amber-600 hover:text-amber-800">{copied?"Copied!":"Copy"}</button>
        </div>
      )}
    </div>
  );
}
