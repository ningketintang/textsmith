"use client";
import { useState, useEffect } from "react";

const toCamel = (s: string) => s.toLowerCase().split(/[\s_-]+/).map((w,i) => i===0?w:w.charAt(0).toUpperCase()+w.slice(1)).join("");
const toPascal = (s: string) => s.toLowerCase().split(/[\s_-]+/).map(w => w.charAt(0).toUpperCase()+w.slice(1)).join("");
const toSnake = (s: string) => s.toLowerCase().replace(/\s+/g,"_");
const toKebab = (s: string) => s.toLowerCase().replace(/\s+/g,"-");
const toTitle = (s: string) => s.replace(/\w\S*/g, w => w.charAt(0).toUpperCase()+w.slice(1).toLowerCase());

export default function CaseConverter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = (fn: (s:string)=>string) => { setOutput(fn(input)); setCopied(false); };
  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),1500); };

  return (
    <div className="max-w-3xl space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Type or paste text here..." className="w-full h-32 bg-white border border-amber-200 rounded-xl px-4 py-3 text-stone-700 placeholder-stone-400 text-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-100 resize-none" />
      <div className="flex flex-wrap gap-2">
        {[{l:"UPPERCASE",f:(s:string)=>s.toUpperCase()},{l:"lowercase",f:(s:string)=>s.toLowerCase()},{l:"Title Case",f:toTitle},{l:"Sentence case",f:(s:string)=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()},{l:"tOGGLE cASE",f:(s:string)=>s.split("").map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join("")},{l:"camelCase",f:toCamel},{l:"snake_case",f:toSnake},{l:"kebab-case",f:toKebab},{l:"PascalCase",f:toPascal}].map(({l,f})=>(
          <button key={l} onClick={()=>convert(f)} className="px-3 py-1.5 border border-amber-200 rounded-lg text-sm text-stone-600 hover:bg-amber-50 transition-colors">{l}</button>
        ))}
      </div>
      {output && (
        <div className="bg-white border border-amber-200 rounded-xl p-4">
          <div className="text-stone-700 whitespace-pre-wrap break-all text-sm">{output}</div>
          <button onClick={copy} className="mt-3 text-xs text-amber-600 hover:text-amber-800">{copied?"Copied!":"Copy"}</button>
        </div>
      )}
    </div>
  );
}
