"use client";
const TOOLS = ["Case Converter", "Counter", "Lorem Ipsum", "Sorter", "Slug", "Regex"];
const ICONS: Record<string,string> = { "Case Converter":"Aa", Counter:"123", "Lorem Ipsum":"¶", Sorter:"↕", Slug:"/", Regex:".*" };
export default function Sidebar({ active, onSelect }: { active: string; onSelect: (t: string) => void }) {
  return (
    <div className="w-[220px] shrink-0 bg-white border-r border-amber-200 flex flex-col">
      <div className="px-5 py-4 border-b border-amber-100">
        <h1 className="text-lg font-bold text-amber-800" style={{ fontFamily: "var(--font-playfair)" }}>TextSmith</h1>
      </div>
      <nav className="flex-1 py-2">
        {TOOLS.map(t => (
          <button key={t} onClick={() => onSelect(t)} className={`w-full text-left px-5 py-2.5 text-sm transition-colors flex items-center gap-3 ${active===t?"bg-amber-100 text-amber-800 border-l-2 border-amber-600":"text-stone-600 hover:bg-amber-50 border-l-2 border-transparent"}`}>
            <span className="text-xs w-5 text-center">{ICONS[t]}</span>{t}
          </button>
        ))}
      </nav>
    </div>
  );
}
