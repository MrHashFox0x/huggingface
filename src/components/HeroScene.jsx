import React, { Suspense, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { useGLTF, Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

/* ============================================
   RAYMARCHING SHADER (yellow gooey blobs)
   ============================================ */

const blobVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const blobFragmentShader = `
  precision highp float;
  #define MARCH_STEPS 64
  #define AO_STEPS 3
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdSphere(vec3 p, vec3 center, float radius) {
    return length(p - center) - radius;
  }

  float sceneSDF(vec3 p) {
    float t = uTime * 0.85;
    float k = 1.2;
    float angle1 = t * 0.5;
    float angle2 = t * 0.5 + 3.14159;
    vec3 c1 = vec3(cos(angle1)*2.4+sin(t*0.25)*0.3, sin(angle1*0.6)*0.8+cos(t*0.4)*0.2, sin(angle1*0.35)*0.6);
    vec3 c2 = vec3(cos(angle2)*2.4+sin(t*0.3)*0.3, sin(angle2*0.6)*0.8-cos(t*0.35)*0.2, sin(angle2*0.35)*0.6);
    float s1 = sdSphere(p, c1, 1.2 + 0.07*sin(t*2.5));
    float s2 = sdSphere(p, c2, 1.05 + 0.07*cos(t*2.0));
    vec3 c3 = c1 + vec3(sin(t*1.8)*0.9, cos(t*2.2)*0.9, sin(t*1.5)*0.6);
    vec3 c4 = c2 + vec3(-cos(t*1.5)*0.8, sin(t*1.9)*0.8, -cos(t*1.7)*0.5);
    float s3 = sdSphere(p, c3, 0.55);
    float s4 = sdSphere(p, c4, 0.5);
    vec3 c5 = vec3(sin(t*0.7)*3.0, cos(t*0.55)*1.2, cos(t*0.45)*0.7);
    vec3 c6 = vec3(-cos(t*0.65)*2.8, sin(t*0.75)*1.0, sin(t*0.5)*0.8);
    float s5 = sdSphere(p, c5, 0.6);
    float s6 = sdSphere(p, c6, 0.55);
    float d = smin(s1, s2, k);
    d = smin(d, s3, k*0.7);
    d = smin(d, s4, k*0.7);
    d = smin(d, s5, k*0.8);
    d = smin(d, s6, k*0.8);
    return d;
  }

  vec3 calcNormal(vec3 p) {
    const float eps = 0.001;
    vec2 h = vec2(eps, 0.0);
    return normalize(vec3(
      sceneSDF(p+h.xyy)-sceneSDF(p-h.xyy),
      sceneSDF(p+h.yxy)-sceneSDF(p-h.yxy),
      sceneSDF(p+h.yyx)-sceneSDF(p-h.yyx)
    ));
  }

  float calcAO(vec3 pos, vec3 nor) {
    float occ = 0.0; float sca = 1.0;
    for (int i = 0; i < AO_STEPS; i++) {
      float h = 0.02 + 0.15*float(i);
      float d = sceneSDF(pos + h*nor);
      occ += (h-d)*sca; sca *= 0.9;
    }
    return clamp(1.0-3.0*occ, 0.0, 1.0);
  }

  float fresnel(vec3 v, vec3 n, float p) { return pow(1.0-max(dot(v,n),0.0), p); }

  float cheapShadow(vec3 pos, vec3 ld) {
    float d1=sceneSDF(pos+ld*0.15); float d2=sceneSDF(pos+ld*0.4); float d3=sceneSDF(pos+ld*0.8);
    return clamp(0.3+0.7*smoothstep(0.0,0.3,min(min(d1,d2),d3)),0.0,1.0);
  }

  mat3 setCamera(vec3 ro, vec3 ta, float cr) {
    vec3 cw=normalize(ta-ro); vec3 cp=vec3(sin(cr),cos(cr),0.0);
    vec3 cu=normalize(cross(cw,cp)); vec3 cv=normalize(cross(cu,cw));
    return mat3(cu,cv,cw);
  }

  void main() {
    vec2 fragCoord = vUv * uResolution;
    vec2 uv = (2.0*fragCoord - uResolution) / uResolution.y;
    vec3 ro = vec3(0.0,0.0,5.0);
    vec3 ta = vec3(0.0,0.0,0.0);
    mat3 ca = setCamera(ro,ta,0.0);
    vec3 rd = ca * normalize(vec3(uv,1.8));
    float t = 0.0; float d; vec3 p; bool hit = false;
    for (int i=0; i<MARCH_STEPS; i++) {
      p = ro+rd*t; d = sceneSDF(p);
      if (d<0.002) { hit=true; break; }
      t += d*0.9; if (t>15.0) break;
    }
    vec3 col = vec3(0.0);
    if (hit) {
      vec3 nor=calcNormal(p); vec3 viewDir=normalize(ro-p);
      vec3 lp1=vec3(3,4,5); vec3 lp2=vec3(-4,2,-3);
      vec3 ld1=normalize(lp1-p); vec3 ld2=normalize(lp2-p);
      float diff1=max(dot(nor,ld1),0.0); float diff2=max(dot(nor,ld2),0.0);
      float spec1=pow(max(dot(nor,normalize(ld1+viewDir)),0.0),64.0);
      float spec2=pow(max(dot(nor,normalize(ld2+viewDir)),0.0),32.0);
      float sha1=cheapShadow(p+nor*0.01,ld1); float sha2=cheapShadow(p+nor*0.01,ld2);
      float ao=calcAO(p,nor); float fres=fresnel(viewDir,nor,3.0);
      float sss=max(0.0,dot(viewDir,-ld1))*0.3;
      vec3 bc1=vec3(1.0,0.82,0.12); vec3 bc2=vec3(0.95,0.6,0.05); vec3 bc3=vec3(1.0,0.9,0.4);
      float cm=sin(p.x*1.5+uTime*0.5)*0.5+0.5; float cm2=cos(p.y*2.0-uTime*0.3)*0.5+0.5;
      vec3 bc=mix(bc1,bc2,cm); bc=mix(bc,bc3,cm2*0.3);
      vec3 diffuse=bc*(diff1*sha1*vec3(1,.97,.9)*0.8+diff2*sha2*vec3(.9,.7,.3)*0.4);
      vec3 specular=vec3(1,.95,.8)*spec1*sha1*0.7+vec3(1,.85,.5)*spec2*sha2*0.3;
      vec3 ambient=bc*vec3(.08,.06,.02)*ao;
      vec3 rim=mix(vec3(1,.85,.3),vec3(1,.6,.1),cm)*fres*0.5;
      vec3 sub=bc*sss*vec3(1,.7,.1);
      col=ambient+diffuse+specular+rim+sub;
      float iri=fres*0.25;
      vec3 iCol=vec3(sin(dot(nor,vec3(1,0,0))*6.0+uTime)*0.5+0.5,sin(dot(nor,vec3(0,1,0))*6.0+uTime*1.3)*0.3+0.6,sin(dot(nor,vec3(0,0,1))*6.0+uTime*0.7)*0.2+0.2);
      col+=iCol*iri;
      vec3 ref=reflect(-viewDir,nor); float envR=smoothstep(-0.2,1.0,ref.y)*0.12;
      col+=vec3(.8,.65,.2)*envR*fres;
    }
    col=col/(col+vec3(1.0)); col=pow(col,vec3(1.0/2.2));
    float vig=1.0-0.3*dot(uv*0.5,uv*0.5); col*=vig;
    gl_FragColor = vec4(col,1.0);
  }
`

/* ============================================
   DOT-MATRIX POST-PROCESSING SHADER
   (from original template)
   ============================================ */

const DotMatrixShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(800, 600) },
    uDotSize: { value: 5.0 },
    uDotGap: { value: 2.5 },
    uBrightness: { value: 0.85 },
    uContrast: { value: 0.60 },
    uThreshold: { value: 0.03 },
    // Hugging Face yellow (#FFD21E) — halftone dots, not white
    uDotColor: { value: new THREE.Vector3(1.0, 0.824, 0.118) },
    uBgColor: { value: new THREE.Vector3(0.0, 0.0, 0.0) },
    uBloomEnabled: { value: 1.0 },
    uBloomIntensity: { value: 0.55 },
    uBloomSize: { value: 1.50 },
    uCrtEnabled: { value: 1.0 },
    uCrtScanlines: { value: 0.75 },
    uCrtVignette: { value: 2.0 },
    uTime: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position,1.0); }
  `,
  fragmentShader: `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uDotSize, uDotGap, uBrightness, uContrast, uThreshold;
    uniform vec3 uDotColor, uBgColor;
    uniform float uBloomEnabled, uBloomIntensity, uBloomSize;
    uniform float uCrtEnabled, uCrtScanlines, uCrtVignette;
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      vec3 col = texture2D(tDiffuse, uv).rgb;
      vec2 pixelCoord = uv * uResolution;
      float spacing = uDotSize + uDotGap;
      vec2 cell = floor(pixelCoord / spacing);
      vec2 cellCenter = (cell + 0.5) * spacing;
      vec2 sampleUV = cellCenter / uResolution;
      vec3 cellCol = texture2D(tDiffuse, sampleUV).rgb;

      float lum = dot(cellCol, vec3(0.299, 0.587, 0.114));
      lum *= uBrightness;
      lum = (lum - 0.5) * (1.0 / uContrast) + 0.5;
      lum = clamp(lum, 0.0, 1.0);

      // No CRT on empty cells — keeps background true black, not grey
      if (lum < uThreshold) {
        gl_FragColor = vec4(uBgColor, 1.0);
        return;
      }

      float maxRadius = uDotSize * 0.5;
      float minRadius = 0.4;
      float lumCurve = pow(lum, uContrast);
      float dotRadius = mix(minRadius, maxRadius, lumCurve);

      vec2 d = pixelCoord - cellCenter;
      vec2 absD = abs(d);
      float cornerRadius = mix(0.8, 0.2, lumCurve);
      float squareness = smoothstep(0.15, 0.7, lumCurve);

      float circleDist = length(d);
      float circleEdge = 1.0 - smoothstep(dotRadius - 0.5, dotRadius + 0.5, circleDist);
      vec2 qd = absD - vec2(dotRadius - cornerRadius);
      float rsDist = length(max(qd, 0.0)) + min(max(qd.x, qd.y), 0.0) - cornerRadius;
      float squareEdge = 1.0 - smoothstep(-0.5, 0.5, rsDist);
      float dotMask = mix(circleEdge, squareEdge, squareness);

      vec3 brightColor = uDotColor;
      vec3 midColor = uDotColor * 0.7;
      vec3 dimColor = uDotColor * 0.25;
      vec3 colNorm = cellCol / (max(max(cellCol.r, cellCol.g), cellCol.b) + 0.001);

      vec3 dotColor;
      if (lum > 0.65) {
        dotColor = mix(brightColor, brightColor * colNorm * 1.5, 0.2);
        dotColor *= 1.0 + (lum - 0.65) * 1.5;
      } else if (lum > 0.25) {
        float mt = (lum - 0.25) / 0.4;
        dotColor = mix(midColor, brightColor, mt);
        dotColor = mix(dotColor, dotColor * colNorm * 1.2, 0.15);
      } else {
        float st = lum / 0.25;
        dotColor = mix(dimColor * 0.5, dimColor, st);
      }

      // Bloom glow
      float bloomMask = 0.0;
      if (uBloomEnabled > 0.5 && lum > 0.6) {
        float bloomRadius = dotRadius * uBloomSize;
        float bloomDist = length(d);
        bloomMask = (1.0 - smoothstep(bloomRadius - 1.0, bloomRadius + 1.0, bloomDist));
        bloomMask *= smoothstep(0.6, 1.0, lum) * uBloomIntensity * 0.5;
      }

      vec3 result = uBgColor;
      result += brightColor * bloomMask;
      result = mix(result, dotColor, dotMask);

      // Phosphor edge
      float innerMask;
      if (squareness > 0.5) {
        vec2 qd2 = absD - vec2(dotRadius * 0.85 - cornerRadius);
        float rsDist2 = length(max(qd2, 0.0)) + min(max(qd2.x, qd2.y), 0.0) - cornerRadius;
        innerMask = 1.0 - smoothstep(-0.5, 0.5, rsDist2);
      } else {
        innerMask = 1.0 - smoothstep(dotRadius * 0.7 - 0.5, dotRadius * 0.7 + 0.5, circleDist);
      }
      float phosphorEdge = max(dotMask - innerMask, 0.0);
      result += brightColor * phosphorEdge * 0.15 * lum;

      // CRT scanlines
      if (uCrtEnabled > 0.5 && uCrtScanlines > 0.001) {
        float scanline = sin(uv.y * uResolution.y * 0.8) * 0.5 + 0.5;
        result *= 1.0 - uCrtScanlines * (1.0 - scanline);
      }
      // CRT vignette
      if (uCrtEnabled > 0.5 && uCrtVignette > 0.001) {
        vec2 vig = uv * (1.0 - uv);
        float vigMask = pow(vig.x * vig.y * 16.0, uCrtVignette * 0.3);
        result *= vigMask;
      }

      gl_FragColor = vec4(result, 1.0);
    }
  `
}

/* ============================================
   BLOBS SCENE (raymarching + dot-matrix post)
   ============================================ */

export function BlobsScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let width = container.clientWidth
    let height = container.clientHeight

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' })
    renderer.setClearColor(0x000000, 1)
    renderer.setSize(width, height)
    const pixelRatio = Math.min(window.devicePixelRatio, 1.5)
    renderer.setPixelRatio(pixelRatio)
    container.appendChild(renderer.domElement)

    // Quad scene for raymarching
    const quadScene = new THREE.Scene()
    const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const quadMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(width * pixelRatio, height * pixelRatio) },
      },
      vertexShader: blobVertexShader,
      fragmentShader: blobFragmentShader,
      depthWrite: false,
      depthTest: false,
    })
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), quadMaterial)
    quad.frustumCulled = false
    quadScene.add(quad)

    // EffectComposer with dot-matrix pass
    const composer = new EffectComposer(renderer)
    composer.setPixelRatio(pixelRatio)
    composer.setSize(width, height)
    composer.addPass(new RenderPass(quadScene, quadCamera))

    const dotPass = new ShaderPass(DotMatrixShader)
    dotPass.uniforms.uResolution.value.set(width * pixelRatio, height * pixelRatio)
    dotPass.uniforms.uDotColor.value.set(1.0, 0.824, 0.118)
    dotPass.uniforms.uBgColor.value.set(0, 0, 0)
    composer.addPass(dotPass)
    composer.addPass(new OutputPass())

    // Animation loop
    const clock = new THREE.Clock()
    let frameId

    function animate() {
      const elapsed = clock.getElapsedTime()
      quadMaterial.uniforms.uTime.value = elapsed
      dotPass.uniforms.uTime.value = elapsed
      composer.render()
      frameId = requestAnimationFrame(animate)
    }
    frameId = requestAnimationFrame(animate)

    // Resize
    const onResize = () => {
      width = container.clientWidth
      height = container.clientHeight
      const pr = Math.min(window.devicePixelRatio, 1.5)
      renderer.setPixelRatio(pr)
      composer.setPixelRatio(pr)
      renderer.setSize(width, height)
      composer.setSize(width, height)
      quadMaterial.uniforms.uResolution.value.set(width * pr, height * pr)
      dotPass.uniforms.uResolution.value.set(width * pr, height * pr)
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      composer.dispose()
      renderer.dispose()
      quadMaterial.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
}

/* ============================================
   INTERACTIVE EMOJI MODEL (right side)
   ============================================ */

function EmojiModel() {
  const { scene } = useGLTF('/emoji.glb')
  return (
    <primitive
      object={scene}
      scale={2.8}
      position={[0, -0.3, 0]}
    />
  )
}

export function EmojiScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-3, 2, -3]} intensity={0.4} color="#FFD21E" />
      <pointLight position={[0, -3, 3]} intensity={0.5} color="#ff9500" />
      <spotLight position={[0, 6, 2]} intensity={0.6} angle={0.5} penumbra={1} color="#FFD21E" />
      <Suspense fallback={null}>
        <EmojiModel />
        <Environment preset="city" />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate
        autoRotateSpeed={2}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.5}
      />
    </Canvas>
  )
}
