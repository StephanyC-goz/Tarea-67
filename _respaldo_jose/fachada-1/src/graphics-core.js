// Parámetros visuales puros; no dependen de la escena ni de las físicas.
export const QUALITY_PRESETS=Object.freeze({
 rendimiento:Object.freeze({label:'Bajo · rendimiento',dpr:.9,shadow:512,enabled:false,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:1400000,bump:false}),
 equilibrado:Object.freeze({label:'Medio · equilibrado',dpr:1.25,shadow:2048,enabled:true,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:2300000,bump:true}),
 alto:Object.freeze({label:'Alto · recomendado',dpr:1.6,shadow:3072,enabled:true,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:3600000,bump:true}),
 ultra:Object.freeze({label:'Ultra · GPU potente',dpr:2,shadow:4096,enabled:true,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:6500000,bump:true})
});
export function normalizeQuality(value,fallback='alto'){return Object.hasOwn(QUALITY_PRESETS,value)?value:Object.hasOwn(QUALITY_PRESETS,fallback)?fallback:'alto';}
export function renderScale(preset,dpr,width,height,adaptive=1){
 return Math.max(.55,Math.min(dpr||1,preset.dpr,Math.sqrt(preset.pixels/Math.max(1,width*height)))*Math.max(.65,Math.min(1,adaptive)));
}
export function nextAdaptive(scale,fps){return fps<48?Math.max(.65,scale-.10):fps<54?Math.max(.65,scale-.05):fps>=59?Math.min(1,scale+.025):scale;}
export const LIGHTING=Object.freeze({
 day:{sky:0xd3edff,ground:0xaca39a,hemi:1.35,sun:2.55,fill:.28,sunColor:0xfff5e6,environment:1.18},
 sunset:{sky:0xf1b990,ground:0x8d7069,hemi:1.05,sun:1.85,fill:.32,sunColor:0xffc080,environment:.7},
 rain:{sky:0x8998aa,ground:0x79828a,hemi:1.35,sun:.55,fill:.35,sunColor:0xd1e0f0,environment:.65},
 night:{sky:0x182743,ground:0x53617d,hemi:.58,sun:.30,fill:.32,sunColor:0xa5c4f6,environment:.32}
});
