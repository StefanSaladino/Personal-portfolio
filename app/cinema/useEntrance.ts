"use client";
import {useEffect,useRef} from "react";
import {mountEntrance} from "./entrance.mjs";

export function useEntrance(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>mountEntrance(ref.current),[]);
 return ref;
}
