"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
precision highp float;
attribute float aSeed, aLane, aDepthSeed;
uniform float uTime, uPixel, uBeat;
varying vec3 vColor;
varying float vAlpha, vTwinkle;
float hash11(float p){ return fract(sin(p * 127.1) * 43758.5453123); }
void main(){
  float band=floor(aLane*6.0), local=fract(aLane*6.0), bandN=(band+.5)/6.0;
  float seed=aSeed+band*19.17;
  float flow=fract(hash11(seed*2.13)+uTime*(.0022+bandN*.0028+hash11(seed*5.1)*.0034));
  float arc=(flow-.5)*6.2831853*(.68+bandN*.46)+bandN*2.4+hash11(seed)*6.2831853;
  float wave=sin(arc*(1.18+bandN*.28)+uTime*(.014+bandN*.012)+seed*.07);
  float radius=7.2+bandN*15.8+hash11(seed*3.7)*6.2+local*1.8;
  vec3 pos=vec3(
    cos(arc*.76+bandN*.84)*radius+(flow-.5)*(18.0+bandN*14.0),
    (bandN-.5)*13.2+wave*(1.5+bandN*1.4)+(local-.5)*1.2,
    mix(-31.0,-4.8,aDepthSeed)+wave*1.2+sin(uTime*(.018+hash11(seed)*.032)+seed)
  );
  float twinkle=pow(.5+.5*sin(uTime*(.22+hash11(seed*4.0)*.44)+seed*9.0),5.0);
  float ridge=exp(-pow((local-(.42+hash11(seed*6.0)*.16))/(.22+hash11(seed*7.0)*.10),2.0));
  float dust=smoothstep(.20,.98,hash11(seed*8.0+band));
  vec3 cool=mix(vec3(.25,.95,.54),vec3(.24,.64,1.0),bandN);
  vec3 warm=vec3(1.0,.76,.28);
  vColor=mix(cool,warm,ridge*.30+uBeat*.05);
  vTwinkle=twinkle;
  vAlpha=dust*(.10+ridge*.52+twinkle*.32+uBeat*.08);
  vec4 mv=modelViewMatrix*vec4(pos,1.0);
  float size=1.1+ridge*2.4+twinkle*2.8+uBeat*.5;
  gl_PointSize=clamp(size*(30.0/max(.65,-mv.z))*uPixel*1.15,.75,5.6);
  gl_Position=projectionMatrix*mv;
}`;

const fragmentShader = `
precision highp float;
uniform sampler2D uDotTex;
varying vec3 vColor;
varying float vAlpha, vTwinkle;
void main(){
  vec4 tex=texture2D(uDotTex,gl_PointCoord);
  if(tex.a<.02) discard;
  vec3 color=clamp(vColor*(.66+vTwinkle*.72),vec3(0.0),vec3(1.45));
  gl_FragColor=vec4(color,tex.a*vAlpha*.92);
}`;

export default function CharacterWave() {
  const mountRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mount=mountRef.current;
    if(!mount) return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(54,1,.1,100); camera.position.z=8;
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2)); mount.appendChild(renderer.domElement);
    const dot=document.createElement("canvas"); dot.width=dot.height=64;
    const ctx=dot.getContext("2d")!; const glow=ctx.createRadialGradient(32,32,0,32,32,32);
    glow.addColorStop(0,"#fff"); glow.addColorStop(.25,"rgba(255,255,255,.9)"); glow.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle=glow; ctx.fillRect(0,0,64,64); const texture=new THREE.CanvasTexture(dot);
    const count=1400, seeds=new Float32Array(count), lanes=new Float32Array(count), depths=new Float32Array(count);
    for(let i=0;i<count;i++){seeds[i]=Math.random()*1000+i*.37;lanes[i]=Math.random();depths[i]=Math.random();}
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute("aSeed",new THREE.BufferAttribute(seeds,1));
    geometry.setAttribute("aLane",new THREE.BufferAttribute(lanes,1));
    geometry.setAttribute("aDepthSeed",new THREE.BufferAttribute(depths,1));
    const uniforms={uTime:{value:0},uPixel:{value:Math.min(devicePixelRatio,2)},uBeat:{value:0},uDotTex:{value:texture}};
    const material=new THREE.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending});
    const particles=new THREE.Points(geometry,material); particles.frustumCulled=false; scene.add(particles);
    const pointer=new THREE.Vector2();
    const move=(event:PointerEvent)=>pointer.set((event.clientX/innerWidth-.5)*2,(event.clientY/innerHeight-.5)*2);
    const resize=()=>{renderer.setSize(mount.clientWidth,mount.clientHeight,false);camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();};
    addEventListener("pointermove",move,{passive:true}); const observer=new ResizeObserver(resize); observer.observe(mount); resize();
    const clock=new THREE.Clock(); let frame=0;
    const draw=()=>{const t=clock.getElapsedTime();uniforms.uTime.value=t;uniforms.uBeat.value=Math.pow(Math.max(0,Math.sin(t*1.65)),12)*.3;particles.rotation.y+=(pointer.x*.08-particles.rotation.y)*.025;particles.rotation.x+=(-pointer.y*.045-particles.rotation.x)*.025;renderer.render(scene,camera);if(!reduced)frame=requestAnimationFrame(draw);};
    draw();
    return()=>{cancelAnimationFrame(frame);observer.disconnect();removeEventListener("pointermove",move);geometry.dispose();material.dispose();texture.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div ref={mountRef} className="character-wave star-core-particles" aria-hidden="true" />;
}
