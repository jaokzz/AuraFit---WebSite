"use client"

import { useRef, useEffect } from "react"

const SHADER_SRC = `#version 300 es
/*
 * Cosmic nebula shader — adapted for AuraFit
 * Original by Matthias Hurrle (@atzedent)
 */
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
uniform vec2 move;
uniform vec2 touch;
uniform int pointerCount;
uniform vec2 pointers;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)
float rnd(vec2 p){p=fract(p*vec2(12.9898,78.233));p+=dot(p,p+34.56);return fract(p.x*p.y);}
float noise(in vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);float a=rnd(i),b=rnd(i+vec2(1,0)),c=rnd(i+vec2(0,1)),d=rnd(i+1.);return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
float fbm(vec2 p){float t=.0,a=1.;mat2 m=mat2(1.,-.5,.2,1.2);for(int i=0;i<5;i++){t+=a*noise(p);p*=2.*m;a*=.5;}return t;}
float clouds(vec2 p){float d=1.,t=.0;for(float i=.0;i<3.;i++){float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);t=mix(t,d,a);d=a;p*=2./(i+1.);}return t;}
void main(void){
  vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
  vec3 col=vec3(0);
  float bg=clouds(vec2(st.x+T*.5,-st.y));
  uv*=1.-.3*(sin(T*.2)*.5+.5);
  for(float i=1.;i<12.;i++){
    uv+=.1*cos(i*vec2(.1+.01*i,.8)+i*i+T*.5+.1*uv.x);
    vec2 p=uv;
    float d=length(p);
    col+=.00125/d*(cos(sin(i)*vec3(1,2,3))+1.);
    float b=noise(i+p+bg*1.731);
    col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
    col=mix(col,vec3(bg*.25,bg*.137,bg*.05),d);
  }
  O=vec4(col,1);
}`

export function useShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const activeRef = useRef(true) // paused by IntersectionObserver when off-screen

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Reduced DPR: shader is blurry by nature, lower res saves GPU cycles
    const dpr = Math.min(1, 0.5 * window.devicePixelRatio)

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      depth: false,
      stencil: false,
      antialias: false,
      powerPreference: "high-performance",
    })
    if (!gl) return

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }

    const vert = compile(gl.VERTEX_SHADER, `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`)

    const frag = compile(gl.FRAGMENT_SHADER, SHADER_SRC)
    const prog = gl.createProgram()!
    gl.attachShader(prog, vert)
    gl.attachShader(prog, frag)
    gl.linkProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]), gl.STATIC_DRAW)
    const pos = gl.getAttribLocation(prog, "position")
    gl.enableVertexAttribArray(pos)
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

    const u = {
      resolution: gl.getUniformLocation(prog, "resolution"),
      time: gl.getUniformLocation(prog, "time"),
      move: gl.getUniformLocation(prog, "move"),
      touch: gl.getUniformLocation(prog, "touch"),
      pointerCount: gl.getUniformLocation(prog, "pointerCount"),
      pointers: gl.getUniformLocation(prog, "pointers"),
    }

    const mouseRef = { x: 0, y: 0 }
    const onMove = (e: MouseEvent) => {
      mouseRef.x = e.clientX * dpr
      mouseRef.y = canvas.height - e.clientY * dpr
    }
    canvas.addEventListener("mousemove", onMove, { passive: true })

    const loop = (now: number) => {
      if (!activeRef.current) return // paused — don't reschedule
      gl.useProgram(prog)
      gl.uniform2f(u.resolution, canvas.width, canvas.height)
      gl.uniform1f(u.time, now * 1e-3)
      gl.uniform2f(u.move, 0, 0)
      gl.uniform2f(u.touch, mouseRef.x, mouseRef.y)
      gl.uniform1i(u.pointerCount, 0)
      gl.uniform2fv(u.pointers, [0, 0])
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    // Pause rendering when section is scrolled out of view
    const observer = new IntersectionObserver(
      ([entry]) => {
        activeRef.current = entry.isIntersecting
        if (entry.isIntersecting) {
          // Resume loop
          rafRef.current = requestAnimationFrame(loop)
        }
      },
      { threshold: 0 }
    )
    observer.observe(canvas)

    window.addEventListener("resize", resize, { passive: true })
    return () => {
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(rafRef.current)
      observer.disconnect()
      gl.deleteProgram(prog)
    }
  }, [])

  return canvasRef
}

export function ShaderCanvas({ className }: { className?: string }) {
  const ref = useShaderBackground()
  return (
    <canvas
      ref={ref}
      className={className}
      style={{ touchAction: "none", display: "block" }}
    />
  )
}
