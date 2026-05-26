"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import CaseConverter from "@/components/CaseConverter";
import Counter from "@/components/Counter";
import LoremGenerator from "@/components/LoremGenerator";
import Sorter from "@/components/Sorter";
import SlugGenerator from "@/components/SlugGenerator";
import RegexTool from "@/components/RegexTool";

const TOOLS: Record<string, React.FC> = {
  "Case Converter": CaseConverter, Counter, "Lorem Ipsum": LoremGenerator,
  Sorter, Slug: SlugGenerator, Regex: RegexTool,
};

export default function Home() {
  const [tool, setTool] = useState("Case Converter");
  const Tool = TOOLS[tool];
  return (
    <div className="flex h-screen">
      <Sidebar active={tool} onSelect={setTool} />
      <main className="flex-1 overflow-y-auto p-6">{Tool && <Tool />}</main>
    </div>
  );
}
