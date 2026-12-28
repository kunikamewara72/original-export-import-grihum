"use client";
import dynamic from "next/dynamic";
const Globe=dynamic(()=>import("@/components/globe"),{ssr:false,loading:()=> <div className="globe-loading"><span>Preparing the global view…</span></div>});
export default function GlobeLoader(){return <Globe/>}
