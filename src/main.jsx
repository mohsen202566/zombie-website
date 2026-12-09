import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars, Text, Cloud } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowDown, ArrowUpRight, Copy, ExternalLink, Menu, X, Volume2, VolumeX, Zap, Shield, Skull, ChevronDown } from 'lucide-react';
import './style.css';

const contractAddress = '';

function Zombie({ position=[0,0,0], scale=1, mood='scared', color='#79b84b' }) {
  const group = useRef();
  const head = useRef();
  useFrame(({clock}) => {
    if (group.current) group.current.position.y = position[1] + Math.sin(clock.elapsedTime*1.6 + position[0])*0.055;
    if (head.current) head.current.rotation.z = Math.sin(clock.elapsedTime*1.1 + position[2])*0.08;
  });
  const eyeColor = mood === 'angry' ? '#ff5757' : '#c6ff72';
  return <group ref={group} position={position} scale={scale}>
    <mesh position={[0,0.65,0]} castShadow><capsuleGeometry args={[0.34,0.55,5,10]}/><meshStandardMaterial color="#405b39" roughness={0.9}/></mesh>
    <group ref={head} position={[0,1.42,0]}>
      <mesh castShadow><sphereGeometry args={[0.48,20,16]}/><meshStandardMaterial color={color} roughness={0.85}/></mesh>
      <mesh position={[-0.18,0.07,0.42]}><sphereGeometry args={[0.09,12,10]}/><meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={1.2}/></mesh>
      <mesh position={[0.18,0.07,0.42]}><sphereGeometry args={[0.09,12,10]}/><meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={1.2}/></mesh>
      <mesh position={[0,-0.19,0.43]} rotation={[0,0,Math.PI]}><torusGeometry args={[0.12,0.025,6,12,Math.PI]}/><meshStandardMaterial color="#27151d"/></mesh>
      <mesh position={[-0.48,-0.04,0]} rotation={[0,0,0.3]}><sphereGeometry args={[0.14,10,8]}/><meshStandardMaterial color="#6e9a47"/></mesh>
    </group>
    <mesh position={[-0.42,0.75,0]} rotation={[0,0,-0.75]} castShadow><capsuleGeometry args={[0.11,0.58,4,8]}/><meshStandardMaterial color="#526e43"/></mesh>
    <mesh position={[0.42,0.75,0]} rotation={[0,0,0.75]} castShadow><capsuleGeometry args={[0.11,0.58,4,8]}/><meshStandardMaterial color="#526e43"/></mesh>
    <mesh position={[-0.17,0.12,0]}><boxGeometry args={[0.18,0.35,0.25]}/><meshStandardMaterial color="#262331"/></mesh>
    <mesh position={[0.17,0.12,0]}><boxGeometry args={[0.18,0.35,0.25]}/><meshStandardMaterial color="#262331"/></mesh>
  </group>;
}

function makeZShape() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.25,1); shape.lineTo(1.25,1); shape.lineTo(1.25,0.35);
  shape.lineTo(-0.2,-1); shape.lineTo(1.25,-1); shape.lineTo(1.25,-1.65);
  shape.lineTo(-1.25,-1.65); shape.lineTo(-1.25,-1); shape.lineTo(0.2,0.35);
  shape.lineTo(-1.25,0.35); shape.closePath();
  return shape;
}

function LogoZ({position=[0,0,0], scale=1}) {
  return <group position={position} scale={scale} rotation={[0,0.12,0]}>
    <mesh castShadow receiveShadow><extrudeGeometry args={[makeZShape(),{depth:0.45,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:0.09,bevelThickness:0.09}]}/><meshStandardMaterial color="#a6d75b" roughness={0.62} metalness={0.12}/></mesh>
    <mesh position={[0,0,0.49]}><boxGeometry args={[0.05,0.05,0.02]}/><meshBasicMaterial color="#d6ff8c"/></mesh>
    {Array.from({length:12},(_,i)=><mesh key={i} position={[(Math.sin(i*9)*0.9), (Math.cos(i*7)*0.55),0.5]}><sphereGeometry args={[0.035+(i%3)*0.012,8,6]}/><meshStandardMaterial color="#536d37"/></mesh>)}
  </group>;
}

function Forest({ hero=false }) {
  return <>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.2,0]} receiveShadow><planeGeometry args={[100,100]}/><meshStandardMaterial color="#151626" roughness={1}/></mesh>
    <mesh position={[0,-0.2,-4]} scale={[8,1.7,3]}><sphereGeometry args={[1,32,20]}/><meshStandardMaterial color="#22213a" roughness={1}/></mesh>
    {Array.from({length:18},(_,i)=>{const x=(i%9-4)*2.5; const z=-3-Math.floor(i/9)*4; return <group key={i} position={[x,-0.1,z]}>
      <mesh position={[0,1.4,0]} rotation={[0,0,(i%2?-.12:.12)]} castShadow><cylinderGeometry args={[0.13,0.25,2.8,7]}/><meshStandardMaterial color="#282238"/></mesh>
      <mesh position={[i%2?-.65:.65,2.1,0]} rotation={[0,0,i%2?-.8:.8]}><cylinderGeometry args={[0.08,0.12,1.5,6]}/><meshStandardMaterial color="#282238"/></mesh>
      <mesh position={[0.3,2.8,0]}><sphereGeometry args={[0.5,8,6]}/><meshStandardMaterial color="#263c32"/></mesh>
    </group>})}
    <mesh position={[0,6,-13]}><sphereGeometry args={[2,32,24]}/><meshBasicMaterial color="#d8d1c2"/></mesh>
    <Sparkles count={hero?80:35} scale={[22,8,20]} size={2.2} speed={0.25} color="#a6e85c" opacity={0.55}/>
  </>;
}

function Candles() {
  return <group position={[0,-1,-5]}>{Array.from({length:14},(_,i)=>{const h=0.5+(i*7%11)*0.19; const x=(i-7)*0.55; return <group key={i} position={[x,h/2,0]}>
    <mesh castShadow><boxGeometry args={[0.34,h,0.3]}/><meshStandardMaterial color={i%3===0?'#b4e65c':'#594b91'} emissive={i%3===0?'#4d8c23':'#241b4c'} emissiveIntensity={0.3}/></mesh>
    <mesh position={[0,h/2+0.07,0]}><sphereGeometry args={[0.07,8,8]}/><meshBasicMaterial color="#caff70"/></mesh>
  </group>})}</group>;
}

function BullBear() {
  return <group position={[0,-0.4,-4]}>
    <group position={[-1.45,0,0]}>
      <mesh position={[0,1,0]} scale={[0.9,0.72,0.6]}><sphereGeometry args={[1,18,14]}/><meshStandardMaterial color="#9c5d38"/></mesh>
      <mesh position={[0.62,1.55,0]}><sphereGeometry args={[0.48,16,12]}/><meshStandardMaterial color="#9c5d38"/></mesh>
      <mesh position={[0.4,2.05,0.15]} rotation={[0,0,-0.7]}><coneGeometry args={[0.13,0.55,8]}/><meshStandardMaterial color="#e7d4a0"/></mesh>
      <mesh position={[0.85,2.05,0.15]} rotation={[0,0,0.7]}><coneGeometry args={[0.13,0.55,8]}/><meshStandardMaterial color="#e7d4a0"/></mesh>
    </group>
    <group position={[1.45,0,0]}>
      <mesh position={[0,1,0]} scale={[0.95,0.75,0.65]}><sphereGeometry args={[1,18,14]}/><meshStandardMaterial color="#393747"/></mesh>
      <mesh position={[-0.6,1.5,0]}><sphereGeometry args={[0.48,16,12]}/><meshStandardMaterial color="#393747"/></mesh>
      <mesh position={[-0.82,1.78,0.25]}><sphereGeometry args={[0.13,10,8]}/><meshStandardMaterial color="#b4e95e" emissive="#8ec744" emissiveIntensity={0.6}/></mesh>
    </group>
  </group>;
}

function Whale() {
  const ref=useRef();
  useFrame(({clock})=>{if(ref.current){ref.current.position.y=0.3+Math.sin(clock.elapsedTime)*0.3;ref.current.rotation.z=Math.sin(clock.elapsedTime*.7)*.04;}});
  return <group ref={ref} position={[0,0,-4]}>
    <mesh scale={[2.2,1.05,0.85]}><sphereGeometry args={[1,28,20]}/><meshStandardMaterial color="#4c8b78" roughness={0.55}/></mesh>
    <mesh position={[1.9,-0.12,0]} rotation={[0,0,-0.5]}><coneGeometry args={[0.65,1.25,8]}/><meshStandardMaterial color="#4c8b78"/></mesh>
    <mesh position={[-0.7,0.3,0.78]}><sphereGeometry args={[0.16,12,10]}/><meshStandardMaterial color="#d8ff75" emissive="#9de64e" emissiveIntensity={1.2}/></mesh>
    <mesh position={[-0.7,0.3,0.92]}><sphereGeometry args={[0.065,10,8]}/><meshBasicMaterial color="#15111d"/></mesh>
    <mesh position={[-1.4,-0.65,0.1]} rotation={[0,0,0.5]}><coneGeometry args={[0.4,1,8]}/><meshStandardMaterial color="#355d53"/></mesh>
    <Sparkles count={35} scale={[6,3,3]} color="#8dffb0" size={3}/>
  </group>;
}

function Scene3D({ mode='hero', scene=0, lowPower=false }) {
  const rig=useRef();
  useFrame(({clock},delta)=>{
    if(!rig.current)return;
    const t=clock.elapsedTime;
    if(mode==='intro'){
      const target = scene===0 ? [0,0,8] : scene===1 ? [0,0,7] : scene===2 ? [0,0,8] : [0,0,9];
      rig.current.position.x=THREE.MathUtils.damp(rig.current.position.x,target[0]+Math.sin(t*.3)*.2,1.2,delta);
      rig.current.position.y=THREE.MathUtils.damp(rig.current.position.y,target[1]+Math.sin(t*.6)*.12,1.2,delta);
      rig.current.position.z=THREE.MathUtils.damp(rig.current.position.z,target[2],1.2,delta);
      rig.current.rotation.y=Math.sin(t*.22)*.12;
    } else {
      rig.current.position.x=THREE.MathUtils.damp(rig.current.position.x,Math.sin(t*.16)*.22,1,delta);
      rig.current.rotation.y=THREE.MathUtils.damp(rig.current.rotation.y,Math.sin(t*.12)*.035,1,delta);
    }
  });
  const isIntro=mode==='intro';
  return <>
    <color attach="background" args={['#100d1c']}/>
    <fog attach="fog" args={['#100d1c',9,27]}/>
    <ambientLight intensity={0.8}/><directionalLight position={[5,8,4]} intensity={2.1} castShadow/><pointLight position={[-4,3,2]} color="#9c62ff" intensity={18}/><pointLight position={[4,1,-4]} color="#a5ff58" intensity={12}/>
    <group ref={rig}>
      {isIntro ? <>
        {scene===0 && <><Candles/><Zombie position={[-2,-1.1,0]} scale={0.7}/><Zombie position={[2,-1.1,-1]} scale={0.65} mood="angry"/><Text position={[0,2.5,-4]} fontSize={0.45} color="#c5f77c" anchorX="center">THE PUMP IS ALIVE</Text></>}
        {scene===1 && <><BullBear/><Zombie position={[-3,-1.1,0]} scale={0.55}/><Zombie position={[3,-1.1,0]} scale={0.6} mood="angry"/><Text position={[0,2.6,-4]} fontSize={0.45} color="#d4c3ff" anchorX="center">BULLS vs BEARS</Text></>}
        {scene===2 && <><Whale/><Text position={[0,2.3,-4]} fontSize={0.45} color="#9bffd2" anchorX="center">THE WHALE HAS ARRIVED</Text></>}
        {scene===3 && <><Forest/><LogoZ position={[0,0.1,-3]} scale={1.05}/><Text position={[0,-2.25,-2]} fontSize={0.42} color="#d7ff9a" anchorX="center">WELCOME TO ZOMBIE TOKEN</Text></>}
      </> : <>
        <Forest hero/>
        <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.22}><LogoZ position={[0,0.65,-2]} scale={1.05}/></Float>
        <Zombie position={[-3.4,-1.2,-1]} scale={0.72}/><Zombie position={[3.5,-1.2,-2]} scale={0.78} mood="angry"/><Zombie position={[5,-1.1,-6]} scale={0.5}/>
      </>}
    </group>
    {!lowPower && <Stars radius={65} depth={35} count={900} factor={3} saturation={0.1} fade speed={0.3}/>}
  </>;
}

function Intro({onDone}) {
  const [scene,setScene]=useState(0); const [muted,setMuted]=useState(true); const [progress,setProgress]=useState(0);
  useEffect(()=>{const start=Date.now(); const duration=19000; const tick=()=>{const p=Math.min(1,(Date.now()-start)/duration);setProgress(p);const s=Math.min(3,Math.floor(p*4));setScene(s);if(p>=1)onDone();};const id=setInterval(tick,80);return()=>clearInterval(id)},[onDone]);
  const names=['A MARKET THAT NEVER SLEEPS','THE ETERNAL BATTLE','A WHALE FROM THE DEEP','WELCOME TO ZOMBIE'];
  return <div className="intro"><Canvas shadows dpr={[1,1.5]} camera={{position:[0,0,8],fov:48}}><Scene3D mode="intro" scene={scene}/></Canvas>
    <div className="intro-vignette"/><div className="intro-top"><div className="brand-mini"><span className="brand-mark">Z</span> ZOMBIE</div><button className="sound-btn" onClick={()=>setMuted(!muted)} aria-label="Toggle sound">{muted?<VolumeX/>:<Volume2/>}</button></div>
    <div className="intro-copy"><span className="eyebrow">A SOLANA CREATURE</span><h1>{names[scene]}</h1><p>Something is waking up in the dark.</p></div>
    <div className="intro-bottom"><div className="progress-track"><span style={{width:`${progress*100}%`}}/></div><span className="scene-count">0{scene+1} / 04</span><button className="skip-btn" onClick={onDone}>SKIP INTRO <ArrowUpRight size={16}/></button></div>
  </div>;
}

function Header(){const [open,setOpen]=useState(false);const links=[['About','#about'],['Token','#token'],['Market','#market'],['Roadmap','#roadmap'],['FAQ','#faq']];return <header className="header"><a className="brand" href="#home"><span className="brand-mark">Z</span><span>ZOMBIE</span></a><nav className={open?'nav open':'nav'}>{links.map(([t,h])=><a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>)}</nav><a className="header-cta" href="#token">Explore $Z <ArrowUpRight size={15}/></a><button className="menu-btn" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></header>}

function App(){const [showIntro,setShowIntro]=useState(true);const [copied,setCopied]=useState(false);const [sound,setSound]=useState(false);const [faq,setFaq]=useState(0);const [lowPower,setLowPower]=useState(false);
 useEffect(()=>{const check=()=>setLowPower(window.innerWidth<700 || (navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4));check();window.addEventListener('resize',check);return()=>window.removeEventListener('resize',check)},[]);
 const copyAddress=async()=>{if(!contractAddress)return;try{await navigator.clipboard.writeText(contractAddress);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{}};
 const faqs=[['What is ZOMBIE?','ZOMBIE ($Z) is a community-driven token project on Solana. Official token details will be published here when confirmed.'],['Where can I buy $Z?','Trading links will appear here only after an official market or listing is verified.'],['What is the contract address?','The official contract address has not been announced yet. Be careful with unofficial tokens using the same name.'],['Is this financial advice?','No. Crypto assets are volatile and risky. Always do your own research and never invest more than you can afford to lose.']];
 return <>{showIntro&&<Intro onDone={()=>setShowIntro(false)}/>}<div className="site-shell" style={{visibility:showIntro?'hidden':'visible',height:showIntro?'100vh':'auto',overflow:showIntro?'hidden':'visible'}}>
   <div className="hero-world"><Canvas shadows dpr={lowPower?[1,1]:[1,1.5]} camera={{position:[0,1.2,9],fov:48}}><Scene3D lowPower={lowPower}/></Canvas><div className="hero-shade"/></div>
   <Header/>
   <main id="home">
    <section className="hero section-wrap"><div className="hero-content"><div className="pill"><span className="pulse-dot"/> THE NIGHT BELONGS TO US</div><h1>WELCOME TO<br/><span>THE ZOMBIE</span><br/>SIDE.</h1><p className="hero-lead">A little chaos. A lot of character.<br/>Meet the creature roaming the Solana night.</p><div className="hero-actions"><a className="btn btn-primary" href="#about">Discover ZOMBIE <ArrowUpRight size={17}/></a><a className="btn btn-ghost" href="#token">Explore token <ArrowDown size={16}/></a></div><div className="hero-meta"><span><i/> BUILT FOR THE COMMUNITY</span><span> SOLANA ECOSYSTEM</span></div></div><div className="hero-side-note">NO SLEEP<br/>AFTER DARK <span>✳</span></div><div className="scroll-hint"><span/> SCROLL TO EXPLORE</div></section>
    <section id="about" className="section section-wrap about-section"><div className="section-kicker">01 / THE STORY</div><div className="about-grid"><div><h2>NOT YOUR<br/><em>AVERAGE</em><br/>NIGHT CREATURE.</h2></div><div className="about-copy"><p className="big-copy">The market never sleeps. Neither do we.</p><p>ZOMBIE is a playful creature born for the wild side of the Solana universe. A world of strange characters, dark humor and community energy — built one block at a time.</p><p>Come for the chaos. Stay for the community.</p><a className="text-link" href="#token">Meet the token <ArrowUpRight size={16}/></a></div></div><div className="feature-row"><div className="feature"><Skull/><b>UNDEAD ENERGY</b><span>Always moving. Never ordinary.</span></div><div className="feature"><Zap/><b>ON SOLANA</b><span>Fast-moving ecosystem.</span></div><div className="feature"><Shield/><b>COMMUNITY FIRST</b><span>The story grows with its people.</span></div></div></section>
    <section id="token" className="section token-section"><div className="section-wrap"><div className="section-kicker">02 / TOKEN FILE</div><div className="token-heading"><h2>MEET <span>$Z</span></h2><p>The official details. No mystery numbers, no made-up metrics.</p></div><div className="token-card"><div className="token-emblem">Z<span>✳</span></div><div className="token-data"><div className="token-name"><div><span className="eyebrow">TOKEN IDENTITY</span><h3>ZOMBIE <small>($Z)</small></h3></div><span className="status-chip">DETAILS IN PROGRESS</span></div><div className="data-grid"><div><span>NAME</span><b>ZOMBIE</b></div><div><span>SYMBOL</span><b>$Z</b></div><div><span>NETWORK</span><b>Solana</b></div><div><span>CONTRACT ADDRESS</span><b className="address">{contractAddress||'Not announced yet'}</b></div></div><button className="copy-btn" onClick={copyAddress} disabled={!contractAddress}><Copy size={15}/>{copied?'COPIED':contractAddress?'COPY ADDRESS':'ADDRESS NOT AVAILABLE'}</button></div></div></div></section>
    <section id="market" className="section section-wrap market-section"><div className="section-kicker">03 / LIVE TRANSMISSION</div><div className="market-panel"><div><span className="live-dot"/> LIVE MARKET</div><div className="market-center"><div className="market-orbit"><div className="orbit-z">Z</div><span/><i/></div><h2>THE SIGNAL<br/><em>IS NOT LIVE.</em></h2><p>Verified market data will appear here when an official source is connected.</p><span className="coming">COMING SOON</span></div><div className="market-foot"><span>PRICE —</span><span>MARKET CAP —</span><span>24H VOLUME —</span></div></div></section>
    <section id="buy" className="section buy-section"><div className="section-wrap buy-inner"><div className="section-kicker">04 / FIND YOUR WAY</div><h2>READY TO<br/><span>JOIN THE NIGHT?</span></h2><p>Official trading destinations will be listed here once verified. Stay alert for impersonators.</p><div className="buy-placeholder"><span className="lock-icon">✳</span><div><b>NO OFFICIAL BUY LINK YET</b><small>Verified links will be published here.</small></div><span className="coming">COMING SOON</span></div></div></section>
    <section id="roadmap" className="section section-wrap roadmap-section"><div className="section-kicker">05 / THE PLAN</div><div className="roadmap-title"><h2>THE ROAD<br/><em>AHEAD.</em></h2><p>A living plan. Milestones will be marked complete only when they are actually done.</p></div><div className="roadmap-list"><div className="road-item"><span>01</span><div><b>THE AWAKENING</b><p>Finalize the identity, launch the home base and introduce ZOMBIE to the world.</p></div><label>PLANNED</label></div><div className="road-item"><span>02</span><div><b>GATHER THE HORDE</b><p>Grow the community, publish official channels and share project updates.</p></div><label>PLANNED</label></div><div className="road-item"><span>03</span><div><b>ON-CHAIN LIFE</b><p>Publish verified token details and official trading information.</p></div><label>PLANNED</label></div><div className="road-item"><span>04</span><div><b>WHAT COMES NEXT</b><p>Community-led ideas, creative expansions and future experiences.</p></div><label>PLANNED</label></div></div></section>
    <section id="faq" className="section section-wrap faq-section"><div className="section-kicker">06 / QUESTIONS FROM THE CRYPT</div><div className="faq-grid"><h2>THE<br/><em>UNDEAD</em><br/>FAQ.</h2><div className="faq-list">{faqs.map(([q,a],i)=><div className={'faq-item '+(faq===i?'active':'')} key={q}><button onClick={()=>setFaq(faq===i?-1:i)}><span>0{i+1}</span><b>{q}</b><ChevronDown/></button>{faq===i&&<p>{a}</p>}</div>)}</div></div></section>
   </main>
   <footer className="footer"><div className="footer-top"><a className="brand" href="#home"><span className="brand-mark">Z</span><span>ZOMBIE</span></a><span className="footer-line">THE NIGHT IS YOUNG. THE DEAD ARE RESTLESS.</span><a className="back-top" href="#home">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ZOMBIE. ALL RIGHTS RESERVED.</span><span>BUILT ON SOLANA · CRYPTO IS RISKY.</span><span className="social-placeholder">OFFICIAL SOCIAL LINKS COMING SOON</span></div></footer>
  </div></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
