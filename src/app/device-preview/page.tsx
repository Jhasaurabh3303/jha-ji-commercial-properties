"use client";
import {useState} from "react";
const sizes=[{name:"Compact",width:375},{name:"Standard",width:390},{name:"Large",width:430}];
export default function MobileReview(){
const [width,setWidth]=useState(390);
return <main style={{minHeight:"100dvh",background:"var(--bg)",color:"var(--text)",padding:"22px 12px",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
<div style={{fontSize:12,color:"var(--accent)",fontWeight:750,letterSpacing:".12em"}}>MOBILE REVIEW · PREVIEW ONLY</div>
<h1 style={{fontSize:30,letterSpacing:"-.05em"}}>Review the phone layout.</h1>
<p style={{fontSize:13,color:"var(--label)"}}>Interact with the real website in a phone-sized viewport. Choose Theme inside to try dark mode.</p>
<div style={{display:"flex",gap:7,flexWrap:"wrap",justifyContent:"center"}}>{sizes.map(s=><button key={s.width} onClick={()=>setWidth(s.width)} aria-pressed={s.width===width} style={{background:s.width===width?"var(--accent)":"var(--surface)",color:s.width===width?"var(--onaccent)":"var(--text)",border:"1px solid var(--border)",borderRadius:999,padding:"10px 15px",fontSize:13,fontWeight:700}}>{s.name} · {s.width}px</button>)}</div>
<div style={{boxSizing:"content-box",background:"#131418",border:"7px solid #24252a",borderRadius:36,boxShadow:"0 16px 55px #0003",width:`min(${width}px, calc(100vw - 38px))`,height:844,maxHeight:"calc(100dvh - 150px)",overflow:"hidden",position:"relative"}}><iframe title="Interactive phone-sized property website" src="/" style={{width:"100%",height:"100%",border:0,background:"#f2f2f7",display:"block"}} /></div>
<a href="/" style={{color:"var(--accent)",fontWeight:700,fontSize:13,padding:8}}>Open full website ↗</a>
</main>
}
