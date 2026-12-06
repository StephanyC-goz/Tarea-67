export const GRAPHICS_REVISION='VISUAL-F1-R40';
// Parámetros visuales puros; no dependen de la escena ni de las físicas.
export const QUALITY_PRESETS=Object.freeze({
 rendimiento:Object.freeze({label:'Bajo · rendimiento',dpr:.9,shadow:512,enabled:false,exposure:1.02,environment:.25,anisotropy:2,shadowEvery:1,pixels:1400000,bump:false,reflections:false,particles:0,post:false,ao:false,bloom:false,msaa:0}),
 equilibrado:Object.freeze({label:'Medio · equilibrado',dpr:1.25,shadow:1024,enabled:true,exposure:1.04,environment:.42,anisotropy:4,shadowEvery:3,pixels:2300000,bump:true,reflections:true,particles:100,post:false,ao:false,bloom:false,msaa:2}),
 alto:Object.freeze({label:'Alto · recomendado',dpr:1.6,shadow:2048,enabled:true,exposure:1.04,environment:.60,anisotropy:8,shadowEvery:2,pixels:3600000,bump:true,reflections:true,particles:180,post:true,ao:true,bloom:false,msaa:2}),
 ultra:Object.freeze({label:'Ultra · GPU potente',dpr:2,shadow:4096,enabled:true,exposure:1.04,environment:.72,anisotropy:16,shadowEvery:1,pixels:6500000,bump:true,reflections:true,particles:320,post:true,ao:true,bloom:true,msaa:4})
});
export function normalizeQuality(value,fallback='alto'){return Object.hasOwn(QUALITY_PRESETS,value)?value:Object.hasOwn(QUALITY_PRESETS,fallback)?fallback:'alto';}
export function renderScale(preset,dpr,width,height,adaptive=1){
 return Math.max(.55,Math.min(dpr||1,preset.dpr,Math.sqrt(preset.pixels/Math.max(1,width*height)))*Math.max(.65,Math.min(1,adaptive)));
}
export function nextAdaptive(scale,fps){return fps<48?Math.max(.65,scale-.10):fps<54?Math.max(.65,scale-.05):fps>=59?Math.min(1,scale+.025):scale;}
export const LIGHTING=Object.freeze({
 day:{sky:0xcbe4fa,ground:0xa7a398,hemi:1.06,sun:2.65,fill:.24,sunColor:0xfff2d8,environment:1.06},
 sunset:{sky:0xf1b990,ground:0x8d7069,hemi:1.15,sun:1.68,fill:.40,sunColor:0xffc080,environment:.7},
 rain:{sky:0x8998aa,ground:0x79828a,hemi:1.35,sun:.55,fill:.35,sunColor:0xd1e0f0,environment:.65},
 night:{sky:0x17243e,ground:0x44516d,hemi:.40,sun:.30,fill:.24,sunColor:0xa5c4f6,environment:.28}
});

export const FEATURE_KEYS=Object.freeze(['shadows','reflections','particles','post','ao','bloom']);
export function normalizeOverrides(raw={}){const out={};for(const k of FEATURE_KEYS)if(typeof raw?.[k]==='boolean')out[k]=raw[k];if(typeof raw?.resolution==='number'&&Number.isFinite(raw.resolution))out.resolution=Math.max(.65,Math.min(1,raw.resolution));if(typeof raw?.cycle==='number'&&Number.isFinite(raw.cycle))out.cycle=Math.max(60,Math.min(1800,raw.cycle));return out;}
export function visualFeatures(key,raw={}){const p=QUALITY_PRESETS[normalizeQuality(key)],o=normalizeOverrides(raw);return {shadows:o.shadows??p.enabled,reflections:o.reflections??p.reflections,particles:o.particles===false?0:o.particles===true?Math.max(100,p.particles):p.particles,post:o.post??p.post,ao:o.ao??p.ao,bloom:o.bloom??p.bloom,resolution:o.resolution??1,cycle:o.cycle??360};}
export function photoOptions(raw={}){return {exposure:Math.max(.65,Math.min(1.65,Number.isFinite(raw.exposure)?raw.exposure:1)),fov:Math.max(32,Math.min(85,Number.isFinite(raw.fov)?raw.fov:55)),hideParticles:raw.hideParticles===true};}
export function frameSummary(samples){const a=samples.filter(x=>Number.isFinite(x)&&x>0).sort((x,y)=>x-y);if(!a.length)return null;const avg=a.reduce((x,y)=>x+y,0)/a.length;return {frames:a.length,meanMs:avg,p95Ms:a[Math.ceil(a.length*.95)-1],fps:1000/avg};}

// Exclusively one rendering path per frame; contact is cheaper than full GTAO.
export function renderPath({post,ao,bloom,adaptive=1,preview=false,failed=false,perspective=true}){if(!post||preview||!perspective)return 'direct';if(!failed&&adaptive>=.84)return 'composer';return ao?'contact':'direct';}
