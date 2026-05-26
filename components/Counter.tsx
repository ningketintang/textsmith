"use client";
import { useState, useEffect } from "react";

const STOPWORDS = new Set(["the","a","an","is","in","on","of","and","or","but","to","for","with","at","by","from","it","be","as","are","was","were","been","being","have","has","had","do","does","did","will","would","shall","should","may","might","must","can","could","that","this","these","those","i","you","he","she","we","they","me","him","her","us","them","my","your","his","its","our","their","not","no","so","if","than","then","also","just"]);

export default function Counter() {
  const [text, setText] = useState("");
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g,"").length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const sents = text.trim() ? (text.match(/[.!?]+/g) || []).length : 0;
  const paras = text.trim() ? text.split(/\n\n+/).filter(p=>p.trim()).length : 0;
  const lines = text ? text.split(/\n/).length : 0;
  const readTime = Math.ceil(words/200);
  const speakTime = Math.ceil(words/130);
  const keywords = (() => {
    const w = text.toLowerCase().match(/\b\w+\b/g) || [];
    const freq: Record<string,number> = {};
    w.forEach(x => { if(!STOPWORDS.has(x) && x.length>1) freq[x]=(freq[x]||0)+1; });
    return Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,10);
  })();

  return (
    <div className="max-w-3xl space-y-4">
      <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Start typing or paste text..." className="w-full h-48 bg-white border border-amber-200 rounded-xl px-4 py-3 text-stone-700 placeholder-stone-400 text-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100 resize-none" />
      <div className="grid grid-cols-4 gap-3">
        {[{l:"Characters",v:chars},{l:"No spaces",v:charsNoSpace},{l:"Words",v:words},{l:"Sentences",v:sents},{l:"Paragraphs",v:paras},{l:"Lines",v:lines},{l:"Reading time",v:`~${readTime} min`},{l:"Speaking time",v:`~${speakTime} min`}].map(({l,v})=>(
          <div key={l} className="bg-white border border-amber-200 rounded-xl p-3"><div className="text-xs text-stone-400">{l}</div><div className="text-xl font-semibold text-stone-700">{v}</div></div>
        ))}
      </div>
      {keywords.length > 0 && (
        <div className="bg-white border border-amber-200 rounded-xl p-4">
          <h3 className="text-xs text-stone-400 uppercase tracking-wider mb-2">Keyword Density</h3>
          <div className="flex flex-wrap gap-2">{keywords.map(([w,c])=>(<span key={w} className="px-2 py-1 bg-amber-50 border border-amber-100 rounded text-xs text-stone-600">{w} <span className="text-amber-500">{c}</span></span>))}</div>
        </div>
      )}
    </div>
  );
}
