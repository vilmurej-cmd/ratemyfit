"use client";
export interface FitResult { id:string; score:number; label:string; archetype:string; archetype_description:string; working:string[]; not_working:string[]; one_change:string; vibe_analysis:string; overall:string; occasion:string; timestamp:string; }
export function getCloset():FitResult[]{ if(typeof window==="undefined")return[]; try{return JSON.parse(localStorage.getItem("rmf_closet")||"[]")}catch{return[]} }
export function saveFit(f:FitResult){ if(typeof window==="undefined")return; const c=getCloset();c.unshift(f);localStorage.setItem("rmf_closet",JSON.stringify(c.slice(0,50))) }
export function getDailyCount():number{ if(typeof window==="undefined")return 0; return parseInt(localStorage.getItem(`rmf_${new Date().toDateString()}`)||"0") }
export function incrementDaily(){ if(typeof window==="undefined")return; localStorage.setItem(`rmf_${new Date().toDateString()}`,String(getDailyCount()+1)) }
export function getScoreColor(s:number):string{ if(s<=3)return"#EF4444"; if(s<=5)return"#F59E0B"; if(s<=7)return"#3B82F6"; if(s<=9)return"#EC4899"; return"#FFD700" }
export function getScoreLabel(s:number):string{ if(s<=3)return"Fashion Emergency"; if(s<=5)return"Room for Growth"; if(s<=7)return"Solid Fit"; if(s<=9)return"Certified Drip"; return"Fashion Icon" }
