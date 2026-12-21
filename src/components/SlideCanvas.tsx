import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  CloudRain,
  Cpu,
  Drone,
  Euro,
  FileText,
  Flame,
  Globe,
  Handshake,
  Layers,
  Lightbulb,
  Rocket,
  Settings,
  ShieldCheck,
  Target,
  Users,
  Pause, Play, Volume2,
  VolumeX,
  Wind,
  Zap,
} from 'lucide-react';
import {
  ADVANTAGES,
  CANVAS_BLOCKS,
  CYL_BORDER_POINTS,
  CYL_PROVINCE_LINES,
  CYL_PROVINCE_POLYGONS,
  CYL_RELIEF_PATCHES,
  CYL_RIVER_DUERO,
  CYL_TREVINO_POINTS,
  CYL_WIND_CLUSTERS,
  DOWNTIME_COMPARISON,
  FLOW_STEPS,
  GANTT_PHASES,
  GANTT_TASKS,
  GANTT_TICKS,
  GANTT_TOTAL_DAYS,
  IMAGES,
  METHODOLOGIES,
  REVENUE_MIX,
  SECTOR_KPIS,
  SECTOR_NODES,
  SLIDES_META,
  SOLUTION_PILLARS,
} from '../data/slidesData';
import { animateSlideEntrance } from '../utils/animations';
import { LiquidGlassCard } from './LiquidGlassCard';

const SVG_FONT_BODY = "'Plus Jakarta Sans', system-ui, sans-serif";
const SVG_FONT_DISPLAY = "'Outfit', system-ui, sans-serif";

interface SlideCanvasProps {
  slideId: number;
  direction?: number;
}

function DroneIcon({
  className = 'w-4 h-4',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <circle cx="5.5" cy="5.5" r="2.75" />
      <circle cx="18.5" cy="5.5" r="2.75" />
      <circle cx="5.5" cy="18.5" r="2.75" />
      <circle cx="18.5" cy="18.5" r="2.75" />
      <path d="M7.5 7.5 L10 10 M16.5 7.5 L14 10 M7.5 16.5 L10 14 M16.5 16.5 L14 14" />
      <rect x="9.5" y="9" width="5" height="6" rx="1.5" />
      <circle cx="12" cy="12" r="0.95" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SlideHeader({ slideId }: { slideId: number }) {
  const meta = SLIDES_META[slideId - 1];
  return (
    <div className="relative z-10 px-11 pt-6 pb-3 flex flex-col gap-1.5 shrink-0">
      <span
        data-anim-eyebrow
        className="typo-eyebrow text-[#00C2CB]"
      >
        {meta.eyebrow}
      </span>
      <h2
        data-anim-title
        className="typo-slide-title text-[#F4F7FB]"
      >
        {meta.title}
      </h2>
      <div
        data-anim-rule
        className="flex items-center gap-2 mt-1"
      >
        <span className="h-1 w-28 rounded-full bg-[#00C2CB]" />
        <span className="h-1 w-9 rounded-full bg-[#9BE564]" />
      </div>
    </div>
  );
}

function SlideFooter({ slideId }: { slideId: number }) {
  return (
    <div className="relative z-10 px-11 pb-4 pt-2 mt-auto shrink-0">
      <div className="border-t border-[#21497A] pt-2.5 flex items-center justify-between typo-footer text-[#A9BCD4]">
        <span>Ventara</span>
        <span className="typo-num font-semibold text-[#00C2CB]">
          {String(slideId).padStart(2, '0')} / {String(SLIDES_META.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}

function SlideBackgroundScrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        background:
          'radial-gradient(ellipse 68% 64% at 50% 50%, rgba(4, 22, 43, 0.42) 0%, rgba(4, 22, 43, 0.14) 60%, rgba(4, 22, 43, 0) 100%)',
      }}
    />
  );
}

function CanvasIllustration({kind,color}:{kind:string;color:string}) {
  const id = 'model'+React.useId().replace(/:/g,'');
  const steel = 'url(#'+id+')';
  const hub = kind==='partners';
  const aircraft = kind==='activities';
  return (
    <svg viewBox="0 0 196 88" aria-hidden="true" className="w-full h-[82px] my-1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x2=".95" y2=".35">
          <stop stopColor="#40678d"/><stop offset=".36" stopColor="#e9faff"/><stop offset="1" stopColor="#548cb3"/>
        </linearGradient>
        <pattern id={id+'p'} width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" stroke={color} opacity=".14"/></pattern>
        <radialGradient id={id+'g'}><stop stopColor={color} stopOpacity=".25"/><stop offset="1" stopColor={color} stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="196" height="88" fill={'url(#'+id+'p)'}/>
      <ellipse cx="98" cy="44" rx="98" ry="44" fill={'url(#'+id+'g)'}/>
      {kind==='segments' && <>
        <path d="M2 75Q40 52 98 68T194 60V84H2Z" fill="#18466a"/>
        <path d="M2 77Q40 54 98 70T194 62" stroke={color}/>
        {[[43,42,.61],[94,31,1],[147,44,.74]].map(([x,y,k])=>
          <g key={x} transform={'translate('+x+' '+y+') scale('+k+')'}>
            <path d="M-1 0L-4 44H4L1 0Z" fill={steel}/>
            <g className="risk-rotor">{[0,120,240].map(r=><path key={r} transform={'rotate('+r+')'} d="M0 0Q-5-7 0-30L2-4Z" fill={steel}/>)}</g>
            <circle r="3" fill="white"/>
          </g>)}
      </>}
      {(kind==='channels'||hub) && <>
        <ellipse cx="98" cy="44" rx="77" ry="31" stroke={color} strokeOpacity=".5" strokeDasharray="3 5"/>
        {(hub ? [Settings,ShieldCheck,Drone,Rocket,Globe] : [Globe,Handshake,Users,Layers]).map((Icon,i,all)=>{
          const angle=2*Math.PI*i/all.length+.5;
          const x=98+75*Math.cos(angle),y=44+29*Math.sin(angle);
          return <g key={i}>
            <path d={'M98 44L'+x+' '+y} stroke={color} strokeDasharray="4 5" className="canvas-link"/>
            <circle cx={x} cy={y} r="13" stroke={color} fill="#071b32"/>
            <Icon x={x-8} y={y-8} size={16} color="#dbefff"/>
          </g>
        })}
        <circle cx="98" cy="44" r="21" stroke={color} fill="#102741"/>
        {hub?<Handshake x="85" y="31" size={26} color={color}/>:<Users x="85" y="31" size={26} color={color}/>}
      </>}
      {kind==='relationships' && <>
        <rect x="36" y="8" width="124" height="67" rx="6" fill="#06192c" stroke={steel} strokeWidth="3"/>
        <path d="M24 76H172L161 82H35Z" fill={steel}/>
        <path d="M45 20H151M83 26V67" stroke="#345174"/>
        {[0,1,2].map(n=><circle key={n} cx={46+n*6} cy="15" r="1.5" fill={color}/>)}
        <Wind x="48" y="32" width="27" height="27" color={color}/>
        <path d="M89 59L99 48 109 52 119 35 128 41 147 27V64H89Z" fill={color} opacity=".15"/>
        <path d="M89 59L99 48 109 52 119 35 128 41 147 27" stroke={color} strokeWidth="2"/>
        <circle cx="147" cy="27" r="3" fill="white"/>
        <circle cx="157" cy="63" r="15" fill="#12394b" stroke={color}/>
        <path d="M150 63l5 5 9-11" stroke={color} strokeWidth="3"/>
      </>}
      {(aircraft||kind==='resources') && <>
        {aircraft ? <>
          <path d="M8 70Q79 43 187 34L187 48Q103 61 19 84Z" fill={steel}/>
          <path d="M115 49l-6 5 8 3-5 5" stroke="#122340" strokeWidth="2"/>
          <path d="M92 26L84 68 135 55Z" fill={color} opacity=".26"/>
          <path d="M93 27L113 59" stroke={color} strokeDasharray="3 4" className="canvas-link"/>
        </> : <>
          {[0,1,2].map(n=><g key={n} transform={'translate(123 '+(23+n*16)+')'}>
            <rect width="53" height="14" rx="3" fill="#081d32" stroke="#6698b7"/>
            <path d="M6 7H27" stroke="#5881a5" strokeWidth="3"/><circle cx="44" cy="7" r="2" fill={color}/>
          </g>)}
          <path d="M64 54V65H111V30H121" stroke={color} strokeDasharray="4 5" className="canvas-link"/>
        </>}
        <g transform={aircraft?'translate(92 20)':'translate(62 32)'}>
          <path d="M-32-3L-9 5H9L32-3M-14 3L-20 19H-26M14 3L20 19H26" stroke={steel} strokeWidth="3"/>
          {[-32,32].map(x=><g key={x}><ellipse cx={x} cy="-7" rx="20" ry="3" fill={color} opacity=".4"/><rect x={x-4} y="-8" width="8" height="7" rx="2" fill={steel}/></g>)}
          <path d="M-19-3L-12-8H12L19-3 11 8H-11Z" fill={steel}/>
          <circle cy="10" r="7" fill="#06182d" stroke="#92bbd9"/><circle cy="10" r="3" fill={color}/>
        </g>
      </>}
    </svg>
  );
}

function InspectionArt({scene, color}: {scene: number; color: string}) {
  const id = 'inspection-' + React.useId().replace(/:/g, '');
  const paint = (name:string) => 'url(#' + id + name + ')';
  const metal = paint('metal');
  const dark = paint('dark');
  return (
    <svg aria-hidden="true" viewBox="0 0 180 110" width={scene===3 ? 110 : 210}
      className="shrink-0 max-w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={id+'metal'} x2="1" y2=".24">
          <stop stopColor="#40698b"/><stop offset=".32" stopColor="#e2f6ff"/>
          <stop offset=".58" stopColor="#95c4dd"/><stop offset="1" stopColor="#30567b"/>
        </linearGradient>
        <linearGradient id={id+'dark'} x2=".2" y2="1">
          <stop stopColor="#396489"/><stop offset="1" stopColor="#07182e"/>
        </linearGradient>
        <radialGradient id={id+'light'}>
          <stop stopColor={color} stopOpacity=".24"/><stop offset="1" stopColor={color} stopOpacity="0"/>
        </radialGradient>
        <pattern id={id+'grid'} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" stroke={color} strokeOpacity=".22" strokeWidth=".8"/>
        </pattern>
      </defs>
      <ellipse cx="90" cy="57" rx="90" ry="54" fill={paint('light')}/>
      <rect x="4" y="6" width="172" height="98" fill={paint('grid')}/>
      {scene===0 && <>
        <path d="M8 87L31 75 55 80 78 68 108 83 152 77 176 85V99H8Z" fill={dark}/>
        <path d="M47 95L51 41H55L59 95Z" fill={metal}/>
        <circle cx="53" cy="41" r="36" stroke={color} strokeDasharray="2 5" opacity=".6"/>
        {[12,132,252].map(angle=><path key={angle} transform={'rotate('+angle+' 53 41)'} d="M53 41Q44 31 53 3L56 34Z" fill={metal}/>)}
        <circle cx="53" cy="41" r="5" fill="#ecfaff" stroke="#5289a8"/>
        <circle cx="123" cy="52" r="36" fill={dark} stroke={color}/>
        <circle cx="123" cy="52" r="30" fill="#081d32" stroke="#437492"/>
        {Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 123 52)'} d="M123 26v3" stroke="#90d5ed" strokeWidth="1.6"/>)}
        <path d="M110 57L123 52V34" stroke="white" strokeWidth="3"/>
        <path className="inspection-hand" d="M123 57V31" stroke={color} strokeWidth="2"/>
        <circle cx="123" cy="52" r="3" fill={color}/>
        <circle cx="149" cy="76" r="15" fill="#122844" stroke="#ffba59" strokeWidth="2"/>
        <path d="M145 70v12m8-12v12" stroke="#ffba59" strokeWidth="4"/>
      </>}
      {scene===1 && <>
        <path d="M27 105Q39 60 49 6H89Q74 73 70 105Z" fill={metal}/>
        <path d="M53 7L32 104M83 11L66 104" stroke="#f1ffff" opacity=".5"/>
        <path d="M71 7L82 57M105 7L94 64 92 103" stroke="#ffbd56" strokeWidth="1.6"/>
        <path d="M94 61L77 70 72 87M95 63L87 77 83 94" stroke="#071a33" strokeWidth="8"/>
        <path d="M68 85l7 3M78 93l8 2" stroke="#a9c5d6" strokeWidth="4"/>
        <path d="M87 36Q101 38 101 60L89 65 80 43Z" fill="#ffb237" stroke="#533722"/>
        <path d="M89 41L80 50 68 44" stroke="#ffc44c" strokeWidth="6"/>
        <path d="M67 44l-4-2M87 40L98 59M88 60l13-4" stroke="#092039" strokeWidth="4"/>
        <circle cx="86" cy="29" r="7" fill="#102741"/>
        <path d="M76 30Q77 19 86 20Q94 20 95 27Z" fill="#ffba4b" stroke="#ffe0a2"/>
        <path d="M114 12H157M114 98H157" stroke="#97b1cb" strokeDasharray="3 4"/>
        <path d="M142 17V93M136 23L142 17 148 23M136 87L142 93 148 87" stroke={color} strokeWidth="2"/>
        {Array.from({length:9},(_,i)=><path key={i} d={'M122 '+(23+8*i)+'h'+(i%2?5:10)} stroke={color}/>)}
        <circle className="height-marker" cx="142" cy="25" r="4" fill="#fff3ca" stroke={color}/>
      </>}
      {scene===2 && <>
        <ellipse cx="90" cy="90" rx="76" ry="7" fill="#06182d" opacity=".75"/>
        <path d="M18 82V42Q18 37 25 37H112L129 41 147 61 158 66V82Z" fill={metal} stroke="#baddf3"/>
        <path d="M106 42H126L140 60H106Z" fill={dark}/>
        <path d="M20 68H153M20 72H154" stroke="#166079" strokeWidth="3"/>
        <path d="M20 68H153" stroke={color} strokeWidth="2"/>
        <path d="M99 39V80M54 38V67M31 33H98M35 28H93M41 28V37M86 28V37" stroke="#264665" strokeWidth="2.5"/>
        <path d="M31 29H98M31 33H98" stroke="#b2d8ea" strokeWidth="2"/>
        <path d="M151 68H158" stroke="#ffca64" strokeWidth="4"/>
        {[44,131].map(x=><g key={x}><circle cx={x} cy="81" r="12" fill="#041228" stroke="#527592"/><circle cx={x} cy="81" r="7" fill={metal}/><circle cx={x} cy="81" r="3" fill="#16304b"/></g>)}
        <path d="M68 59L72 48 78 54 86 43" stroke="#0a4960" strokeWidth="3"/>
        <g className="cost-marker"><circle cx="145" cy="24" r="18" fill={dark} stroke={color} strokeWidth="1.8"/><Euro x="134" y="13" size={22} color={color}/></g>
      </>}
      {scene===3 && <>
        <path d="M6 69Q68 33 174 14L174 31Q92 54 21 98Z" fill={metal}/>
        <path d="M107 71L143 97" stroke={metal} strokeWidth="13"/>
        <circle cx="82" cy="49" r="39" fill="#0b223d" stroke={color} strokeWidth="3"/>
        <path d="M44 54Q76 38 116 31L121 49Q86 59 59 79Z" fill={metal}/>
        <path className="inspection-crack" d="M73 33L83 43 76 51 90 55 84 68M83 43L97 39" stroke="#592718" strokeWidth="4"/>
        <path d="M57 35V25H69M96 25H108V35M108 62V72H96M69 72H57V62" stroke="#ffb44d" strokeWidth="3"/>
      </>}
    </svg>
  );
}

function SectorKpiCard({
  id,
  index,
  value,
  label,
  detail,
  color,
}: {
  id: string;
  index: number;
  value: string;
  label: string;
  detail: string;
  pct: number;
  color: string;
}) {
  const isParks = id === 'parques';
  const isPower = id === 'mw';

  const kicker = isParks ? 'Red regional' : isPower ? 'Escala eólica' : 'Ciclo de vida';
  const parts = value.split(' ');
  const mainNum = isParks ? value : isPower ? `${parts[0]} ${parts[1]}` : parts[0];
  const unitLabel = isParks ? null : parts[parts.length - 1];
  const HeaderIcon = isParks ? Wind : isPower ? Zap : Clock;

  const spectrumHeights = [14, 19, 24, 30, 36, 44, 52, 61, 70];

  return (
    <div
      data-anim-card
      data-anim-hover
      className="bg-[#112B4F] border border-[#21497A] rounded-2xl p-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
    >
      {/* Subtle Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl"
        style={{ backgroundColor: color }}
      />

      {/* Recessed Architectural Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div
            data-anim-icon
            className="w-8 h-8 rounded-lg bg-[#08172C] border flex items-center justify-center shrink-0"
            style={{ borderColor: `${color}80` }}
          >
            <HeaderIcon className="w-4 h-4" style={{ color }} />
          </div>
          <span className="typo-label text-[#A9BCD4] truncate">{kicker}</span>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span className="typo-label typo-num" style={{ color }}>
            0{index + 1}
          </span>
          <div data-anim-rule className="h-1 w-10 rounded-full" style={{ backgroundColor: color }} />
        </div>
      </div>

      {/* Hero Tabular Metric + Title */}
      <div className="relative z-10 my-auto py-3">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span
            data-anim-counter
            data-counter-target={mainNum}
            className="typo-metric text-[#F4F7FB]"
          >
            {mainNum}
          </span>
          {unitLabel && (
            <span
              className="typo-label typo-num"
              style={{ color }}
            >
              {unitLabel}
            </span>
          )}
        </div>
        <h3 className="typo-card-title mt-3" style={{ color }}>
          {label}
        </h3>
        <div data-anim-text className="typo-body-sm text-[#DCE7F5]/85 mt-1">
          {detail}
        </div>
      </div>

      {/* Tailored Domain SVG Telemetry Footer */}
      <div className="relative z-10 border-t border-[#1E3E68]/80 pt-2.5 shrink-0">
        {isParks && (
          <svg
            viewBox="0 0 214 114"
            className="w-full h-[114px]"
            aria-label="Distribución de parques eólicos sobre la meseta de Castilla y León"
          >
            {/* Subtle Sky Matrix Dots */}
            {[24, 58, 92, 126, 160, 194].map((x, i) => (
              <circle
                key={`sky-${x}`}
                cx={x}
                cy={14 + (i % 2) * 10}
                r="1.4"
                fill="#00C2CB"
                fillOpacity="0.35"
              />
            ))}
            {/* Meseta Ridge Fill + Contour */}
            <path
              d="M 4 86 Q 48 64, 96 72 T 210 66 L 210 92 L 4 92 Z"
              fill="#00C2CB"
              fillOpacity="0.09"
            />
            <path
              data-anim-draw="line"
              d="M 4 86 Q 48 64, 96 72 T 210 66"
              fill="none"
              stroke="#00C2CB"
              strokeOpacity="0.72"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Stylized Wind Turbine Towers along Ridge */}
            {[
              { x: 30, y: 74, h: 30 },
              { x: 74, y: 69, h: 38 },
              { x: 118, y: 73, h: 33 },
              { x: 162, y: 69, h: 42 },
              { x: 194, y: 67, h: 28 },
            ].map((tb, idx) => {
              const hubY = tb.y - tb.h;
              return (
                <g key={tb.x}>
                  <line
                    x1={tb.x}
                    y1={tb.y}
                    x2={tb.x}
                    y2={hubY}
                    stroke="#A9BCD4"
                    strokeOpacity="0.75"
                    strokeWidth="1.4"
                  />
                  <g transform={`translate(${tb.x}, ${hubY}) rotate(${idx * 24})`}>
                    <line x1="0" y1="0" x2="0" y2="-10" stroke="#F4F7FB" strokeWidth="1.25" strokeLinecap="round" />
                    <line x1="0" y1="0" x2="8.6" y2="5" stroke="#F4F7FB" strokeWidth="1.25" strokeLinecap="round" />
                    <line x1="0" y1="0" x2="-8.6" y2="5" stroke="#F4F7FB" strokeWidth="1.25" strokeLinecap="round" />
                  </g>
                  <circle cx={tb.x} cy={hubY} r="2" fill="#00C2CB" />
                  <circle cx={tb.x} cy={tb.y} r="2.2" fill="#08172C" stroke="#00C2CB" strokeWidth="1.2" />
                </g>
              );
            })}
            <text
              x="107"
              y="109"
              textAnchor="middle"
              fill="#A9BCD4"
              fontFamily={SVG_FONT_BODY}
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.8"
            >
              9 PROVINCIAS · RED EN OPERACIÓN
            </text>
          </svg>
        )}

        {isPower && (
          <svg
            viewBox="0 0 214 114"
            className="w-full h-[114px]"
            aria-label="Espectro de potencia eólica instalada en Castilla y León"
          >
            {[24, 48, 72].map((y) => (
              <line
                key={`grid-${y}`}
                x1="10"
                y1={y}
                x2="204"
                y2={y}
                stroke="#21497A"
                strokeOpacity="0.55"
                strokeWidth="0.9"
                strokeDasharray="2 3"
              />
            ))}
            <line x1="10" y1="88" x2="204" y2="88" stroke="#21497A" strokeWidth="1.2" />
            {spectrumHeights.map((h, i) => {
              const x = 16 + i * 21;
              const y = 88 - h;
              const isPeak = i >= 6;
              return (
                <rect
                  key={x}
                  x={x}
                  y={y}
                  width="12"
                  height={h}
                  rx="2.5"
                  fill={isPeak ? '#9BE564' : i >= 3 ? '#00C2CB' : '#21497A'}
                  fillOpacity={isPeak ? 0.92 : i >= 3 ? 0.68 : 0.85}
                />
              );
            })}
            <path
              data-anim-draw="line"
              d="M 22 71 L 64 60 L 106 48 L 148 32 L 190 14"
              fill="none"
              stroke="#9BE564"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="190" cy="14" r="3.8" fill="#08172C" stroke="#9BE564" strokeWidth="1.8" />
            <text
              x="107"
              y="109"
              textAnchor="middle"
              fill="#A9BCD4"
              fontFamily={SVG_FONT_BODY}
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.8"
            >
              LÍDER NACIONAL · ESCALA GW
            </text>
          </svg>
        )}

        {!isParks && !isPower && (
          <svg
            viewBox="0 0 214 114"
            className="w-full h-[114px]"
            aria-label="Curva de fatiga estructural acumulada entre los 15 y 20 años"
          >
            {/* Highlighted 15-20 Year Inspection Window */}
            <rect x="116" y="10" width="54" height="74" rx="4" fill="#F2A541" fillOpacity="0.11" />
            <line x1="116" y1="10" x2="116" y2="84" stroke="#F2A541" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2.5 2.5" />
            <line x1="170" y1="10" x2="170" y2="84" stroke="#F2A541" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2.5 2.5" />

            {/* Baseline Axis */}
            <line x1="14" y1="84" x2="200" y2="84" stroke="#21497A" strokeWidth="1.2" />

            {/* Fatigue Escalation Curve */}
            <path
              d="M 14 78 C 58 76, 94 64, 124 38 C 146 20, 174 15, 198 14 L 198 84 L 14 84 Z"
              fill="#F2A541"
              fillOpacity="0.09"
            />
            <path
              data-anim-draw="line"
              d="M 14 78 C 58 76, 94 64, 124 38 C 146 20, 174 15, 198 14"
              fill="none"
              stroke="#F2A541"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <circle cx="143" cy="25" r="4.2" fill="#08172C" stroke="#F2A541" strokeWidth="2" />
            <text
              x="143"
              y="96"
              textAnchor="middle"
              fill="#F2A541"
              fontFamily={SVG_FONT_BODY}
              fontSize="8.5"
              fontWeight="700"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              15–20a
            </text>
            <text
              x="20"
              y="96"
              textAnchor="start"
              fill="#A9BCD4"
              fontFamily={SVG_FONT_BODY}
              fontSize="8"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              0a
            </text>
            <text
              x="72"
              y="96"
              textAnchor="middle"
              fill="#A9BCD4"
              fontFamily={SVG_FONT_BODY}
              fontSize="8"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              10a
            </text>
            <text
              x="196"
              y="96"
              textAnchor="end"
              fill="#A9BCD4"
              fontFamily={SVG_FONT_BODY}
              fontSize="8"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              25a
            </text>
            <text
              x="107"
              y="110"
              textAnchor="middle"
              fill="#A9BCD4"
              fontFamily={SVG_FONT_BODY}
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.8"
            >
              VENTANA CRÍTICA DE INSPECCIÓN
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}

function SlideImageWithFallback({
  src,
  alt,
  className = '',
  imgClassName = '',
  isBackground = false,
  objectFit = 'cover',
  noZoom = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  isBackground?: boolean;
  objectFit?: 'cover' | 'contain';
  noZoom?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      data-anim-media={isBackground ? 'bg' : 'frame'}
      data-anim-zoom={noZoom ? 'off' : undefined}
      className={`${isBackground ? 'absolute inset-0 w-full h-full' : 'relative'} overflow-hidden bg-[#0E2544] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(0,194,203,0.18), rgba(11,31,58,0.95) 70%)',
          }}
        />
      )}
    </div>
  );
}

function TeamPhotoBox({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative z-10 w-full aspect-video rounded-xl overflow-hidden bg-[#071529] border border-[#21497A]/80">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain select-none"
        />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(0,194,203,0.18), rgba(11,31,58,0.95) 70%)',
          }}
        />
      )}
    </div>
  );
}

function SlideVideoPlayer({
  src,
  poster,
  alt = 'Dron industrial Ventara inspeccionando pala de aerogenerador',
  ariaLabel = 'Vídeo de inspección aérea con dron Ventara sobre aerogenerador',
  enableAudioToggle = false,
}: {
  src: string;
  poster: string;
  alt?: string;
  ariaLabel?: string;
  enableAudioToggle?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused,setPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    setIsMuted(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.pause();
      setPaused(true);
      return;
    }
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setPaused(true);
        // Retry once metadata/canplay arrives if autoplay was deferred
      });
    }
  }, [src]);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);

  };

  if (videoFailed) {
    return (
      <img
        src={poster}
        alt={alt}
        loading="eager"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        onPlay={()=>setPaused(false)}
        onPause={()=>setPaused(true)}
        onError={() => setVideoFailed(true)}
        aria-label={ariaLabel}
        className="w-full h-full object-cover"
      />
      <button type="button" className="media-play" aria-label={paused ? 'Reproducir vídeo' : 'Pausar vídeo'}
        onClick={()=>{
          const v=videoRef.current;
          if (!v) return;
          if(v.paused) void v.play().catch(()=>setPaused(true));
          else v.pause();
        }}>{paused ? <Play size={18}/> : <Pause size={18}/>}</button>
      {enableAudioToggle && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Activar audio del vídeo' : 'Silenciar audio del vídeo'}
          className="absolute bottom-2.5 right-2.5 z-20 w-11 h-11 rounded-full bg-[#071529]/90 hover:bg-[#08172C] border border-[#00C2CB]/60 text-[#F4F7FB] flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-[#A9BCD4]" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#00C2CB]" />
          )}
        </button>
      )}
    </div>
  );
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({ slideId, direction = 1 }) => {
  const slideRootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!slideRootRef.current) return;
      return animateSlideEntrance(slideRootRef.current, slideId, direction);
    },
    { scope: slideRootRef, dependencies: [slideId] },
  );

  if (slideId === 1) {
    return (
      <div
        ref={slideRootRef}
        data-slide-root={1}
        className="w-[1280px] h-[720px] relative bg-[#071529] text-[#F4F7FB] overflow-hidden select-none"
      >
        <SlideImageWithFallback
          src={IMAGES.portada}
          alt="Aerogeneradores en Castilla y León al atardecer"
          isBackground
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(7,21,41,0.94) 0%, rgba(7,21,41,0.74) 46%, rgba(11,31,58,0.18) 100%)',
          }}
        />
        <div className="relative z-10 h-full px-14 py-11 flex items-stretch justify-between gap-12">
          {/* Left Editorial Column */}
          <div className="flex-1 flex flex-col justify-center min-w-0 py-2">
            <div className="flex flex-col">
              <div
                data-anim-eyebrow
                className="flex items-center gap-3 typo-eyebrow text-[#00C2CB] mb-6"
              >
                <span className="h-[2px] w-8 bg-[#00C2CB]" aria-hidden="true" />
                <span>Sector Energético</span>
              </div>

              <h1
                data-anim-title
                className="typo-hero mb-5"
              >
                Ventara
              </h1>

              <p
                data-anim-text
                className="typo-subtitle text-[#DCE7F5] max-w-xl mb-8"
              >
                Mantenimiento predictivo para parques eólicos en Castilla y León
              </p>

              <div
                data-anim-rule
                className="h-1 w-32 rounded-full bg-gradient-to-r from-[#00C2CB] via-[#9BE564] to-[#F2A541] mb-8"
              />

              <div className="grid grid-cols-3 gap-6 max-w-xl pt-1">
                <div data-anim-text className="border-t-2 border-[#00C2CB] pt-3">
                  <div className="typo-body font-bold text-[#F4F7FB]">Drones RGB</div>
                  <div className="typo-body-sm text-[#A9BCD4] mt-0.5">
                    Inspección óptica de alta resolución
                  </div>
                </div>
                <div data-anim-text className="border-t-2 border-[#F2A541] pt-3">
                  <div className="typo-body font-bold text-[#F4F7FB]">Termografía IR</div>
                  <div className="typo-body-sm text-[#A9BCD4] mt-0.5">
                    Detección interna sin contacto
                  </div>
                </div>
                <div data-anim-text className="border-t-2 border-[#9BE564] pt-3">
                  <div className="typo-body font-bold text-[#F4F7FB]">Visión artificial</div>
                  <div className="typo-body-sm text-[#A9BCD4] mt-0.5">
                    Diagnóstico georreferenciado
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Brand Focal Showcase (Liquid Glass Real iOS 26) */}
          <LiquidGlassCard
            className="cover-glass w-[410px]"
            borderRadius={42}
            refractionStrength={48}
            blurAmount={2.3}
            specularIntensity={0.25}
            tintOpacity={0.045}
            tiltIntensity={3.5}
            animateCard
          >
            <div className="w-full flex items-center justify-between typo-label text-[#EAF2FC]">
              <span>Inspección Inteligente</span>
              <span className="typo-num text-[#3DE8F0]">CyL · 9 provincias</span>
            </div>

            <div className="relative w-72 h-72 flex items-center justify-center my-auto">
              <svg
                className="absolute inset-0 w-full h-full -rotate-90"
                viewBox="0 0 280 280"
                aria-hidden="true"
              >
                <circle
                  cx="140"
                  cy="140"
                  r="132"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.24"
                  strokeWidth="1.5"
                />
                <circle
                  data-anim-draw="ring"
                  data-ring-pct="78"
                  cx="140"
                  cy="140"
                  r="132"
                  fill="none"
                  stroke="#00C2CB"
                  strokeOpacity="0.9"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <div
                data-anim-float
                className="relative w-64 h-64 rounded-full flex items-center justify-center border border-white/55 px-4 pt-1"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 255, 255, 0.97) 0%, rgba(235, 246, 255, 0.92) 66%, rgba(200, 232, 255, 0.20) 100%)',
                  boxShadow:
                    'inset 0 1px 2px rgba(255, 255, 255, 0.8), 0 14px 36px rgba(0, 194, 203, 0.28)',
                }}
              >
                <img
                  src={IMAGES.emblema}
                  alt="Emblema Ventara"
                  referrerPolicy="no-referrer"
                  className="w-44 h-44 object-contain select-none"
                />
              </div>
            </div>

            <div className="w-full border-t border-white/25 pt-5 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="typo-metric-sm text-[#3DE8F0] drop-shadow-[0_1px_6px_rgba(4,12,26,0.55)]">
                  &lt; 45 min
                </div>
                <div className="typo-caption text-[#EAF2FC] mt-0.5">Parada por unidad</div>
              </div>
              <div className="border-x border-white/25 px-2">
                <div className="typo-metric-sm text-[#9BE564] drop-shadow-[0_1px_6px_rgba(4,12,26,0.55)]">
                  0
                </div>
                <div className="typo-caption text-[#EAF2FC] mt-0.5">Trabajo en altura</div>
              </div>
              <div>
                <div className="typo-metric-sm text-[#F7B65E] drop-shadow-[0_1px_6px_rgba(4,12,26,0.55)]">
                  &lt; 48 h
                </div>
                <div className="typo-caption text-[#EAF2FC] mt-0.5">Cobertura CyL</div>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    );
  }

  if (slideId === 2) {
    return (
      <div
        ref={slideRootRef}
        data-slide-root={2}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={2} />
        <div className="relative z-10 px-11 flex-1 grid grid-cols-12 gap-5 items-stretch pb-2">
          <div className="col-span-8 flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
              {SECTOR_KPIS.map((kpi, idx) => (
                <SectorKpiCard key={kpi.id} index={idx} {...kpi} />
              ))}
            </div>
            <div
              data-anim-card
              data-anim-hover
              className="bg-[#153560] border border-[#00C2CB]/50 rounded-2xl p-5 flex items-center gap-5"
            >
              <div
                data-anim-icon
                className="w-16 h-16 rounded-full bg-[#0B1F3A] border-2 border-[#00C2CB] flex items-center justify-center shrink-0"
              >
                <Wind className="w-8 h-8 text-[#00C2CB]" />
              </div>
              <div>
                <h3 data-anim-text className="typo-card-title text-[#F4F7FB] mb-1">
                  Desafío operativo: fatiga estructural acumulada
                </h3>
                <p data-anim-text className="typo-body text-[#A9BCD4]">
                  La antigüedad eleva microgrietas, erosión en el borde de ataque y delaminaciones; exige inspecciones más precisas o planificar repotenciación.
                </p>
              </div>
            </div>
          </div>

          <div
            data-anim-card
            className="col-span-4 bg-[#112B4F] border border-[#21497A] rounded-2xl p-5 flex flex-col gap-3"
          >
            <div className="flex flex-col flex-1 min-h-0">
              <div data-anim-rule className="h-1 w-20 rounded-full bg-[#9BE564] mb-2.5 shrink-0" />
              <div className="flex items-center justify-between mb-2.5 shrink-0">
                <div className="typo-label text-[#9BE564]">
                  Mapa Eólico · Castilla y León
                </div>
                <span className="typo-label typo-num text-[#00C2CB]">
                  9 provincias
                </span>
              </div>
              <div className="bg-[#08172C] border border-[#00C2CB]/45 rounded-xl p-2 relative flex-1 min-h-0 flex flex-col justify-between">
                <svg
                  viewBox="0 0 320 260"
                  className="w-full flex-1 min-h-0"
                  aria-label="Mapa de Castilla y León con delimitación provincial y polos eólicos"
                >
                  <defs>
                    <linearGradient id="cylRegionFill" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#143D66" />
                      <stop offset="55%" stopColor="#102F54" />
                      <stop offset="100%" stopColor="#0C2342" />
                    </linearGradient>
                    <clipPath id="cylMapClip">
                      <polygon points={CYL_BORDER_POINTS} />
                    </clipPath>
                  </defs>

                  {[52, 104, 156, 208].map((y) => (
                    <line
                      key={`h-${y}`}
                      x1="8"
                      y1={y}
                      x2="312"
                      y2={y}
                      stroke="#132E52"
                      strokeWidth="0.7"
                      strokeDasharray="2 4"
                    />
                  ))}
                  {[64, 128, 192, 256].map((x) => (
                    <line
                      key={`v-${x}`}
                      x1={x}
                      y1="8"
                      x2={x}
                      y2="252"
                      stroke="#132E52"
                      strokeWidth="0.7"
                      strokeDasharray="2 4"
                    />
                  ))}

                  <polygon
                    points={CYL_BORDER_POINTS}
                    fill="none"
                    stroke="#00C2CB"
                    strokeOpacity="0.22"
                    strokeWidth="6.5"
                    strokeLinejoin="round"
                  />

                  <polygon
                    points={CYL_BORDER_POINTS}
                    fill="url(#cylRegionFill)"
                    stroke="none"
                  />
                  <g clipPath="url(#cylMapClip)">
                    {CYL_PROVINCE_POLYGONS.map((prov, idx) => (
                      <path
                        key={prov.code}
                        d={prov.d}
                        fill={prov.highlight ? '#9BE564' : idx % 2 === 0 ? '#164270' : '#0E2C52'}
                        fillOpacity={prov.highlight ? 0.12 : 0.42}
                      />
                    ))}
                    {CYL_RELIEF_PATCHES.map((d, idx) => (
                      <path key={`rel-${idx}`} d={d} fill="#081A33" fillOpacity="0.46" />
                    ))}
                    <path
                      d={CYL_RIVER_DUERO}
                      fill="none"
                      stroke="#1D6BB0"
                      strokeWidth="3.2"
                      strokeOpacity="0.28"
                      strokeLinecap="round"
                    />
                    <path
                      data-anim-draw="line"
                      d={CYL_RIVER_DUERO}
                      fill="none"
                      stroke="#3991DB"
                      strokeWidth="1.45"
                      strokeOpacity="0.82"
                      strokeLinecap="round"
                    />
                    <text
                      x="189"
                      y="126.5"
                      fill="#6CB7F0"
                      fillOpacity="0.78"
                      fontFamily={SVG_FONT_BODY}
                      fontSize="5.8"
                      fontWeight="600"
                    >
                      Río Duero
                    </text>
                  </g>

                  {CYL_PROVINCE_LINES.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke="#4E94D4"
                      strokeOpacity="0.62"
                      strokeWidth="0.95"
                      strokeDasharray="2.2 2.2"
                      strokeLinecap="round"
                    />
                  ))}

                  <polygon
                    data-anim-draw="line"
                    points={CYL_BORDER_POINTS}
                    fill="none"
                    stroke="#00C2CB"
                    strokeWidth="2.0"
                    strokeLinejoin="round"
                  />

                  {/* Enclave Condado de Treviño (Burgos) */}
                  <polygon
                    points={CYL_TREVINO_POINTS}
                    fill="#123862"
                    stroke="#00C2CB"
                    strokeWidth="1.35"
                    strokeLinejoin="round"
                  />

                  {CYL_WIND_CLUSTERS.map((wc) => (
                    <g key={wc.name}>
                      <circle
                        cx={wc.x}
                        cy={wc.y}
                        r={wc.radius}
                        fill={wc.color}
                        fillOpacity="0.10"
                        stroke={wc.color}
                        strokeOpacity="0.30"
                        strokeWidth="0.8"
                        strokeDasharray="2 2"
                      />
                      <g transform={`translate(${wc.x}, ${wc.y})`} opacity="0.9">
                        <line x1="0" y1="0" x2="0" y2="7.5" stroke={wc.color} strokeWidth="1.2" />
                        <g data-anim-rotor>
                          <circle cx="0" cy="0" r="6" fill="transparent" pointerEvents="none" />
                          <line x1="0" y1="0" x2="0" y2="-5.2" stroke="#F4F7FB" strokeWidth="1" />
                          <line x1="0" y1="0" x2="4.5" y2="2.6" stroke="#F4F7FB" strokeWidth="1" />
                          <line x1="0" y1="0" x2="-4.5" y2="2.6" stroke="#F4F7FB" strokeWidth="1" />
                        </g>
                        <circle cx="0" cy="0" r="1.2" fill="#F4F7FB" />
                      </g>
                    </g>
                  ))}

                  <g transform="translate(90, 141.1)">
                    <circle
                      data-anim-pulse
                      cx={0}
                      cy={0}
                      r={20}
                      fill="none"
                      stroke="#9BE564"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />
                  </g>
                  <circle
                    data-anim-draw="line"
                    cx={90}
                    cy={141.1}
                    r={10.5}
                    fill="none"
                    stroke="#9BE564"
                    strokeWidth="1.2"
                    strokeOpacity="0.7"
                  />

                  {SECTOR_NODES.map((n) => {
                    const side = n.labelSide ?? 'right';
                    const tx =
                      side === 'left'
                        ? n.x - 7.5
                        : side === 'right'
                          ? n.x + 7.5
                          : n.x;
                    const ty =
                      side === 'top'
                        ? n.y - 7.5
                        : side === 'bottom'
                          ? n.y + (n.highlight ? 15.5 : 12)
                          : n.y + 3;
                    const anchor =
                      side === 'left'
                        ? 'end'
                        : side === 'right'
                          ? 'start'
                          : 'middle';
                    return (
                      <g key={n.name}>
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={n.highlight ? 4.8 : 3.5}
                          fill={n.color}
                          stroke="#F4F7FB"
                          strokeWidth="1.25"
                        />
                        <text
                          x={tx}
                          y={ty}
                          textAnchor={anchor}
                          fill={n.highlight ? '#9BE564' : '#F4F7FB'}
                          stroke="#08172C"
                          strokeWidth="2.8"
                          paintOrder="stroke"
                          fontFamily={SVG_FONT_BODY}
                          fontSize={n.highlight ? '9.5' : '8.5'}
                          fontWeight={n.highlight ? '700' : '600'}
                        >
                          {n.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="flex items-center justify-between px-2 pt-1.5 pb-0.5 border-t border-[#183862] typo-caption text-[#A9BCD4] shrink-0">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#9BE564]" /> Base Zamora
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00C2CB]" /> Nodos CyL
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#F2A541]" /> Polo eólico
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-1 shrink-0">
              <svg viewBox="0 0 90 95" className="w-16 h-16 shrink-0" aria-hidden="true">
                <polygon points="41,92 49,92 47,36 43,36" fill="#00C2CB" />
                <g transform="translate(45, 36)">
                  <g data-anim-rotor>
                    <circle cx="0" cy="0" r="31" fill="transparent" pointerEvents="none" />
                    <polygon points="-2.4,0 2.4,0 1.4,-30 -1.4,-30" fill="#F4F7FB" />
                    <polygon points="-2.4,0 2.4,0 1.4,-30 -1.4,-30" fill="#F4F7FB" transform="rotate(120)" />
                    <polygon points="-2.4,0 2.4,0 1.4,-30 -1.4,-30" fill="#F4F7FB" transform="rotate(240)" />
                  </g>
                </g>
                <circle cx="45" cy="36" r="4.5" fill="#F4F7FB" />
              </svg>
              <p data-anim-text className="typo-body-sm text-[#A9BCD4]">
                Cobertura ágil en las 9 provincias (&lt; 48 h) sobre los principales corredores eólicos.
              </p>
            </div>
          </div>
        </div>
        <SlideFooter slideId={2} />
      </div>
    );
  }

  if (slideId === 3) {
    const issues = [
      {
        label: 'Producción', icon: Clock, color: '#00C2CB',
        title: 'Parada prolongada',
        text: 'El aerogenerador deja de producir electricidad durante horas o incluso días.',

      },
      {
        label: 'Seguridad', icon: AlertTriangle, color: '#F2A541',
        title: 'Riesgo de caída',
        text: 'Los técnicos se descuelgan con cuerdas para revisar la superficie de las palas.',

      },
      {
        label: 'Logística', icon: Euro, color: '#9BE564',
        title: 'Coste operativo',
        text: 'Cada visita requiere personal especializado, transporte y equipos de acceso vertical.',

      },
    ];
    const damage = {
        title: 'Daños que pasan inadvertidos',
        text: 'Una grieta sin detectar puede crecer y acabar en una avería que encarezca la reparación y alargue la parada.',

      };
    return (
      <div ref={slideRootRef} data-slide-root={3} className="w-[1280px] h-[720px] relative flex flex-col overflow-hidden select-none text-[#F4F7FB]">
        <SlideBackgroundScrim />
        <SlideHeader slideId={3} />
        <div className="relative z-10 px-11 pb-2 flex-1 min-h-0 grid grid-cols-12 gap-5">
          <div className="col-span-8 flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-4 flex-1">
              {issues.map(({title,text,label,color,icon:Icon},i)=>(
                <article key={title} data-anim-card data-anim-hover
                  className="bg-[#112B4F] border border-[#21497A] rounded-2xl p-4 flex flex-col relative overflow-hidden">
                  <div aria-hidden="true" className="absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl" style={{backgroundColor:color}}/>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div data-anim-icon className="size-8 grid place-items-center rounded-lg border bg-[#08172C]" style={{borderColor:color+'80',color}}><Icon size={16}/></div>
                      <span className="typo-label text-[#A9BCD4]">{label}</span>
                    </div>
                    <div className="typo-label typo-num text-right" style={{color}}>0{i+1}
                      <div data-anim-rule className="mt-1 h-1 w-10 rounded-full bg-current"/>
                    </div>
                  </div>
                  <div className="my-auto py-3">
                    <h3 className="typo-card-title" style={{color}}>{title}</h3>
                    <p className="typo-body text-[#DCE7F5] mt-2">{text}</p>
                  </div>
                  <div className="border-t border-[#1E3E68] pt-3 flex justify-center">
                    <InspectionArt scene={i} color={color} />
                  </div>
                </article>
              ))}
            </div>
            <div data-anim-card className="flex items-center gap-4 rounded-2xl bg-[#153560] border border-[#00C2CB]/45 px-5 py-2.5 min-h-[104px]">
              <InspectionArt scene={3} color="#00C2CB" />
              <div><h3 className="typo-card-title text-[#F4F7FB]">{damage.title}</h3><p className="typo-body-sm text-[#DCE7F5] mt-1">{damage.text}</p></div>
            </div>
          </div>
          <figure data-anim-card className="col-span-4 bg-[#112B4F] rounded-2xl border border-[#21497A] p-5 flex flex-col gap-3">
            <div data-anim-rule className="h-1 w-20 rounded-full bg-[#F2A541]"/>
            <div className="typo-label text-[#F2A541]">Inspección con cuerdas</div>
            <div className="relative flex-1 rounded-xl overflow-hidden border border-[#21497A]">
              <SlideImageWithFallback src={IMAGES.tecnico} alt="Técnico suspendido junto a la pala de un aerogenerador" className="!absolute inset-0 w-full h-full" imgClassName="object-[center_28%]" />
            </div>
            <figcaption className="flex items-baseline gap-2"><span className="typo-metric">80–100</span><span className="typo-label text-[#F2A541]">m de altura</span></figcaption>
          </figure>
        </div>
        <SlideFooter slideId={3} />
      </div>
    );
  }

  if (slideId === 4) {
    const channels = [
      ['Óptica RGB', 'Las imágenes de alta resolución revelan grietas, erosión e impactos de rayo.'],
      ['Termografía infrarroja', 'Los contrastes de temperatura señalan posibles separaciones entre capas de la pala.'],
      ['Visión artificial', 'La IA localiza los daños en la pala y los clasifica según su gravedad.'],
    ];
    const flowIcons = [DroneIcon, Flame, Cpu, FileText, ShieldCheck, CheckCircle2];
    return (
      <div
        ref={slideRootRef}
        data-slide-root={4}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={4} />
        <div className="relative z-10 px-11 flex-1 flex flex-col gap-4 pb-2 min-h-0">
          {/* Top Split: Multimodal Stack (Left) + Muted Drone Inspection Video (Right) */}
          <div className="grid grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
            <div
              data-anim-card
              className="col-span-6 bg-[#112B4F] border border-[#00C2CB]/55 rounded-2xl p-5 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div aria-hidden="true" className="absolute -top-12 -right-12 size-44 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"/>
              <div className="relative flex items-end justify-between mb-4">
                <div>
                  <div data-anim-rule className="h-1 w-20 rounded-full bg-[#00C2CB] mb-2"/>
                  <h3 className="typo-card-title">Inspección multimodal sin contacto</h3>
                </div>
                <span className="typo-label text-[#00C2CB]">RGB + IR + IA</span>
              </div>
              <div className="relative grid flex-1 grid-rows-3 gap-2.5 min-h-0">
                {SOLUTION_PILLARS.map(({accent},i)=>(
                  <div key={channels[i][0]} data-anim-row className="flex items-center gap-4 rounded-xl overflow-hidden border border-[#21497A] pr-3.5"
                    style={{background:`linear-gradient(108deg, ${accent}22, #08172C 48%)`}}>
                    <svg aria-hidden="true" viewBox="0 0 152 94" className="w-[148px] shrink-0" fill="none">
                      <defs>
                        <linearGradient id={`blade-surface-${i}`} x2="0.28" y2="1">
                          <stop stopColor="#edfaff"/><stop offset=".45" stopColor="#8dc0d8"/><stop offset="1" stopColor="#28516c"/>
                        </linearGradient>
                        <radialGradient id={`blade-heat-${i}`} cx=".54" cy=".51" r=".49" gradientTransform="rotate(-16 .54 .51) scale(1 1.15)">
                          <stop stopColor="#fff9a4"/><stop offset=".17" stopColor="#ffae28"/><stop offset=".35" stopColor="#f74a36"/><stop offset=".58" stopColor="#a22a91"/><stop offset="1" stopColor="#333e9c"/>
                        </radialGradient>
                      </defs>
                      <g stroke={accent} strokeOpacity=".13">
                        {[22,40,58,76,94,112,130].map(x=><path key={x} d={'M'+x+' 7v80'}/>)}
                        {[20,38,56,74].map(y=><path key={y} d={'M11 '+y+'h130'}/>)}
                      </g>
                      <path d="M12 52Q66 24 140 14L140 31Q77 48 25 86Q15 76 12 52Z"
                        fill={i===1?`url(#blade-heat-${i})`:`url(#blade-surface-${i})`} opacity={i === 2 ? 0.66 : 1}/>
                      <path d="M15 60Q65 32 139 18" stroke="#fff" opacity=".38"/>
                      {i!==1 && <path d="M72 33l6 7-5 5 9 3-3 5m-6-8-7 1" stroke="#0a213b" strokeWidth="2" strokeLinejoin="round"/>}
                      {i===0 && <path d="M51 34V23H62M88 23H99V34M99 52V63H88M62 63H51V52" stroke={accent} strokeWidth="2.5"/>}
                      {i===1 && <g stroke="#fff2b5"><circle cx="79" cy="43" r="10"/><path d="M79 28v9m0 12v9M64 43h9m12 0h9"/></g>}
                      {i===2 && <g stroke={accent} strokeWidth="1.8">
                        <rect x="59" y="27" width="32" height="32" rx="3" fill="#9be56420"/>
                        <path d="M91 59l15 12h26"/><circle cx="132" cy="71" r="3" fill={accent}/>
                      </g>}
                      <path className="blade-sweep" d="M30 13V81" stroke={accent} strokeOpacity=".26" strokeWidth="6" style={{animationDelay:(-i*1.1)+'s'}}/>
                      <path className="blade-sweep" d="M30 13V81" stroke={accent} strokeWidth="2" style={{animationDelay:(-i*1.1)+'s'}}/>
                    </svg>
                    <div>
                      <h4 className="typo-card-title mb-1" style={{color:accent}}>{channels[i][0]}</h4>
                      <p className="typo-body-sm text-[#DCE7F5]">{channels[i][1]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-anim-card
              className="col-span-6 bg-[#08172C] border border-[#21497A] rounded-2xl p-3.5 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-center justify-between px-1 pb-2 shrink-0">
                <span className="typo-label text-[#00C2CB]">
                  Captación aérea en tiempo real
                </span>
                <span className="typo-label typo-num text-[#A9BCD4]">
                  LiDAR · Dual RGB/IR
                </span>
              </div>

              <div
                data-anim-media="frame"
                className="relative z-10 w-full aspect-video rounded-xl overflow-hidden bg-[#071529] border border-[#21497A]/80 my-auto"
              >
                <SlideVideoPlayer src={IMAGES.dronVideo} poster={IMAGES.dron} />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 px-1 pt-2 shrink-0">
                <span data-anim-text className="typo-body-sm font-semibold text-[#DCE7F5] truncate">
                  Dron industrial con carga dual RGB + sensor térmico IR
                </span>
                <span className="typo-label typo-num text-[#9BE564] shrink-0">
                  Diagnóstico &lt; 45 min
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Row: Connected 6-Node Operational Pipeline */}
          <div
            data-anim-card
            className="bg-[#112B4F]/95 border border-[#21497A] rounded-2xl px-6 py-3.5 shrink-0 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#9BE564]"
            />
            <div className="relative z-10 flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div data-anim-rule className="h-1 w-10 rounded-full bg-[#9BE564]" />
                <span className="typo-label text-[#9BE564]">
                  Flujo operativo completo
                </span>
              </div>
              <span className="typo-body-sm text-[#A9BCD4]">
                Del vuelo en parque al informe técnico georreferenciado
              </span>
            </div>

            <div className="relative z-10">
              <svg
                viewBox="0 0 1200 4"
                preserveAspectRatio="none"
                className="absolute left-0 right-0 top-[18px] w-full h-1 pointer-events-none"
                aria-hidden="true"
              >
                <line
                  data-anim-draw="line"
                  x1="100"
                  y1="2"
                  x2="1100"
                  y2="2"
                  stroke="#00C2CB"
                  strokeOpacity="0.55"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="grid grid-cols-6 gap-0">
                {FLOW_STEPS.map((st, idx) => {
                  const FIcon = flowIcons[idx];
                  return (
                    <div
                      key={st.step}
                      data-anim-step
                      data-anim-hover
                      className="relative z-10 flex flex-col items-center text-center px-2"
                    >
                      <div
                        data-anim-icon
                        className="w-9 h-9 rounded-full bg-[#08172C] border-2 flex items-center justify-center mb-1.5"
                        style={{
                          borderColor: st.color,
                          boxShadow: `0 0 12px ${st.color}28`,
                        }}
                      >
                        <FIcon className="w-4 h-4" style={{ color: st.color }} />
                      </div>
                      <div className="flex items-center gap-1.5 typo-body-sm font-semibold text-[#F4F7FB]">
                        <span className="typo-label typo-num" style={{ color: st.color }}>
                          0{st.step}
                        </span>
                        <span>{st.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <SlideFooter slideId={4} />
      </div>
    );
  }

  if (slideId === 5) {
    const icons = [Clock, Zap, ShieldCheck, FileText];
    const maxHours = 48;
    return (
      <div
        ref={slideRootRef}
        data-slide-root={5}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={5} />
        <div className="relative z-10 px-11 flex-1 flex flex-col gap-4 pb-2 min-h-0">
          {/* Top 4-KPI Bento Row */}
          <div className="grid grid-cols-4 gap-4 shrink-0">
            {ADVANTAGES.map((adv, idx) => {
              const Icon = icons[idx];
              return (
                <div
                  key={adv.metric}
                  data-anim-card
                  data-anim-hover
                  className="bg-[#112B4F] border border-[#21497A] rounded-2xl px-5 py-3.5 flex flex-col justify-between min-h-[138px] relative overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl"
                    style={{ backgroundColor: adv.color }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div
                      data-anim-rule
                      className="h-1 w-14 rounded-full"
                      style={{ backgroundColor: adv.color }}
                    />
                    <div
                      data-anim-icon
                      className="w-8 h-8 rounded-lg bg-[#08172C] border border-[#21497A] flex items-center justify-center shrink-0"
                    >
                      <Icon className="w-4 h-4" style={{ color: adv.color }} />
                    </div>
                  </div>
                  <div
                    data-anim-counter
                    data-counter-target={adv.metric}
                    className="relative z-10 typo-metric my-2 whitespace-nowrap"
                    style={{ color: adv.color }}
                  >
                    {adv.metric}
                  </div>
                  <div data-anim-text className="relative z-10 typo-body-sm text-[#DCE7F5]">
                    {adv.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Asymmetric Split: Downtime Chart + Exact 16:9 Supervision Video */}
          <div className="flex-1 grid grid-cols-[minmax(0,1fr)_572px] gap-5 min-h-0">
            <div
              data-anim-card
              className="bg-[#112B4F] border border-[#00C2CB]/55 rounded-2xl px-6 py-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-start justify-between gap-4 shrink-0">
                <div>
                  <div data-anim-rule className="h-1 w-20 rounded-full bg-[#00C2CB] mb-2" />
                  <h3 data-anim-text className="typo-card-title text-[#F4F7FB]">
                    Tiempo de parada por aerogenerador (horas)
                  </h3>
                  <p data-anim-text className="typo-body-sm text-[#A9BCD4] mt-0.5">
                    Comparativa ilustrativa entre método tradicional y dron + IA
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="typo-caption text-[#A9BCD4]">Escala en horas</div>
                  <div className="typo-body typo-num font-bold text-[#00C2CB]">0–48 h</div>
                </div>
              </div>

              {/* Horizontal Comparative Bars */}
              <div className="relative z-10 flex-1 flex flex-col justify-center gap-5 my-2 px-1 pb-5">
                <div className="absolute inset-0 pointer-events-none flex justify-between px-1">
                  {[0, 12, 24, 36, 48].map((tick) => (
                    <div
                      key={tick}
                      className="h-full border-l border-dashed border-[#1E3E68] relative"
                    >
                      <span className="absolute -bottom-1 -translate-x-1/2 whitespace-nowrap typo-caption typo-num text-[#A9BCD4]">
                        {tick} h
                      </span>
                    </div>
                  ))}
                </div>

                {DOWNTIME_COMPARISON.map((bar) => {
                  const widthPct = (bar.hours / maxHours) * 100;
                  const isPredicted = bar.color === '#00C2CB';
                  return (
                    <div key={bar.label} data-anim-row className="relative z-10 flex flex-col gap-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="typo-body font-semibold text-[#F4F7FB]">
                          {bar.label}
                        </span>
                        <span
                          className="typo-body typo-num font-bold whitespace-nowrap"
                          style={{ color: bar.color }}
                        >
                          {isPredicted ? '< 45 min (< 0,75 h)' : '24–48 h'}
                        </span>
                      </div>
                      <div className="w-full h-7 rounded-lg bg-[#08172C] border border-[#21497A] p-1 flex items-center">
                        <div
                          data-anim-bar-x
                          className="h-full rounded-md"
                          style={{
                            width: `${widthPct}%`,
                            backgroundColor: bar.color,
                            boxShadow: isPredicted ? '0 0 14px rgba(0, 194, 203, 0.45)' : 'none',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="relative z-10 pt-3 border-t border-[#21497A]/80 flex items-center justify-between typo-caption text-[#A9BCD4] shrink-0">
                <span>Barras de referencia a 36 h y 45 min.</span>
                <span className="typo-num font-semibold text-[#9BE564]">Días → &lt; 45 min</span>
              </div>
            </div>

            <div
              data-anim-card
              className="bg-[#08172C] border border-[#00C2CB]/50 rounded-2xl px-4 py-3.5 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div data-anim-rule className="h-1 w-10 rounded-full bg-[#00C2CB]" />
                  <span className="typo-label text-[#00C2CB]">Supervisión remota</span>
                </div>
                <span className="typo-label typo-num text-[#9BE564]">Telemetría</span>
              </div>

              <div
                data-anim-media="frame"
                className="relative z-10 w-full aspect-video rounded-xl overflow-hidden border border-[#21497A] bg-[#071529] shrink-0"
              >
                <SlideVideoPlayer
                  src={IMAGES.supervisionVideo}
                  poster={IMAGES.supervisionPoster}
                  alt="Supervisión remota de aerogenerador con drones Ventara"
                  ariaLabel="Vídeo de supervisión remota y conectividad en tiempo real Ventara"
                  enableAudioToggle
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2 typo-caption text-[#A9BCD4] shrink-0">
                <span>Supervisión remota y telemetría aérea en tiempo real.</span>
                <span className="typo-num font-semibold text-[#00C2CB]">RGB + IR</span>
              </div>
            </div>
          </div>
        </div>
        <SlideFooter slideId={5} />
      </div>
    );
  }

  if (slideId === 6) {
    const renderCanvasCell = (
      key: keyof typeof CANVAS_BLOCKS,
      highlighted = false,
      extraClass = '',
      layout: 'full' | 'stacked' | 'wide' = 'full',
    ) => {
      const blk = CANVAS_BLOCKS[key];
      const isWide = layout === 'wide';
      return (
        <div
          data-anim-card
          data-anim-hover
          className={`relative overflow-hidden rounded-xl px-2.5 py-2 flex flex-col border ${
            highlighted ? 'bg-[#153560]' : 'bg-[#112B4F]'
          } ${extraClass}`}
          style={{ borderColor: highlighted ? blk.color : '#21497A' }}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl ${
              highlighted ? 'opacity-20' : 'opacity-15'
            }`}
            style={{ backgroundColor: blk.color }}
          />
          <div data-anim-rule className="relative z-10 h-[3px] w-12 rounded-full mb-1 shrink-0" style={{ backgroundColor: blk.color }} />
          <div className="relative z-10 flex items-center gap-1.5 mb-1.5 shrink-0">
            <span
              data-anim-icon
              className="w-5 h-5 rounded-full bg-[#071529] border flex items-center justify-center typo-label typo-num shrink-0"
              style={{ borderColor: blk.color, color: blk.color }}
            >
              {blk.number}
            </span>
            <h3
              className="font-display text-[13px] font-bold leading-tight tracking-[-0.01em] whitespace-nowrap"
              style={{ color: highlighted ? '#00C2CB' : blk.color }}
            >
              {blk.title}
            </h3>
          </div>
          {isWide ? (
            <ul className="relative z-10 grid grid-cols-2 gap-x-5 gap-y-1 text-[11.5px] font-medium leading-[1.26] text-[#DCE7F5]">
              {blk.items.map((item) => (
                <li key={item} className="flex items-start gap-1.5 min-w-0">
                  <span aria-hidden="true" style={{ color: blk.color }} className="font-bold shrink-0">▸</span>
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul
              className={`relative z-10 flex-1 min-h-0 flex flex-col justify-evenly divide-y divide-white/10 text-[11.5px] font-medium leading-[1.24] text-[#DCE7F5]`}
            >
              {blk.items.map((item) => (
                <li
                  key={item}
                  className={`flex items-start gap-1.5 ${
                    layout === 'full' ? 'py-1.5' : 'py-[2.5px]'
                  } first:pt-0 last:pb-0`}
                >
                  <span aria-hidden="true" style={{ color: blk.color }} className="font-bold shrink-0">▸</span>
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    };

    return (
      <div
        ref={slideRootRef}
        data-slide-root={6}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={6} />
        <div className="relative z-10 px-11 flex-1 min-h-0 flex flex-col gap-2 pb-1">
          <div className="grid grid-cols-5 gap-2 flex-1 min-h-0">
            {renderCanvasCell('partners', false, 'h-full', 'full')}
            <div className="flex flex-col gap-2 min-h-0">
              {renderCanvasCell('activities', false, 'flex-1 min-h-0', 'stacked')}
              {renderCanvasCell('resources', false, 'flex-1 min-h-0', 'stacked')}
            </div>
            {renderCanvasCell('value', true, 'h-full', 'full')}
            <div className="flex flex-col gap-2 min-h-0">
              {renderCanvasCell('relationships', false, 'flex-1 min-h-0', 'stacked')}
              {renderCanvasCell('channels', false, 'flex-1 min-h-0', 'stacked')}
            </div>
            {renderCanvasCell('segments', false, 'h-full', 'full')}
          </div>
          <div className="grid grid-cols-2 gap-2 shrink-0">
            {renderCanvasCell('costs', false, '', 'wide')}
            {renderCanvasCell('revenue', false, '', 'wide')}
          </div>
        </div>
        <SlideFooter slideId={6} />
      </div>
    );
  }

  if (slideId === 7 || slideId === 8) {
    const market = slideId === 7;
    const blocks = market
      ? [CANVAS_BLOCKS.segments, CANVAS_BLOCKS.channels, CANVAS_BLOCKS.relationships]
      : [CANVAS_BLOCKS.resources, CANVAS_BLOCKS.activities, CANVAS_BLOCKS.partners];
    const finance = market ? CANVAS_BLOCKS.revenue : CANVAS_BLOCKS.costs;
    const figures = market ? REVENUE_MIX.map((row) => row.pct) : [35, 26, 21, 18];
    const lines = market
      ? [
          'Suscripción anual por turbina (1–2/año)',
          'Inspecciones tras temporales o alertas SCADA',
          'Informes certificados para aseguradoras',
          'Formación para personal de O&M',
        ]
      : [
          finance.items[2],
          finance.items[1],
          'Seguro RC aeronáutica y registro en AESA',
          finance.items[4],
        ];
    const palette = ['#00C2CB', '#9BE564', '#F2A541', '#A9BCD4'];
    const keepShortWords = (text: string) => text.replace(/\b(de|del|en|la|el|y|o|a|por|con) /gi, '$1\u00a0');
    const art = market ? [Users, Globe, Handshake] : [Drone, Settings, Layers];
    const blockAccents = [palette[0], palette[2], palette[1]];

    return (
      <div
        ref={slideRootRef}
        data-slide-root={slideId}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={slideId} />
        <div className="relative z-10 px-11 pb-2 flex-1 min-h-0 grid grid-cols-[minmax(0,1fr)_438px] gap-4">
          <div className="grid grid-rows-[minmax(0,1fr)_auto] gap-4 min-h-0">
            <div className="grid grid-cols-3 gap-3.5 min-h-0">
              {blocks.map((block, i) => {
                const Icon = art[i];
                const accent = blockAccents[i];
                return (
                  <article
                    key={block.id}
                    data-anim-card
                    data-anim-hover
                    className="canvas-panel p-4 flex flex-col min-h-0"
                    style={{ '--tone': accent } as React.CSSProperties}
                  >
                    <div className="flex items-center justify-between gap-2 shrink-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          data-anim-icon
                          className="w-8 h-8 grid place-items-center rounded-lg border bg-[#08172C] shrink-0"
                          style={{ borderColor: `${accent}80`, color: accent }}
                        >
                          <Icon size={16} />
                        </span>
                        <span className="typo-label text-[#A9BCD4] truncate">
                          {market ? 'Mercado' : 'Operaciones'}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="typo-label typo-num" style={{ color: accent }}>
                          0{block.number}
                        </span>
                        <span data-anim-rule className="block h-1 w-9 rounded-full" style={{ backgroundColor: accent }} />
                      </div>
                    </div>

                    <CanvasIllustration kind={block.id} color={accent} />

                    <h3 className="typo-card-title mb-2 shrink-0" style={{ color: accent }}>
                      {block.title}
                    </h3>
                    <ul className="flex flex-col justify-evenly flex-1 min-h-0 divide-y divide-[#1E3E68]">
                      {block.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 typo-body-sm text-[#DCE7F5] py-1 first:pt-0 last:pb-0"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                            style={{ backgroundColor: accent }}
                          />
                          <span>{keepShortWords(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div
              data-anim-card
              className="canvas-panel px-5 py-3.5 flex items-center gap-4 shrink-0"
              style={{ '--tone': '#00C2CB' } as React.CSSProperties}
            >
              <div className="flex-1 min-w-0">
                <div className="typo-label text-[#00C2CB] mb-1">02 · Propuesta de valor</div>
                <p data-anim-text className="typo-body-sm text-[#DCE7F5]">
                  {market
                    ? keepShortWords(
                        'Detección precoz de grietas y delaminaciones. El cliente recibe un informe con la ubicación y gravedad de cada daño.',
                      )
                    : 'El dron inspecciona las palas sin trabajos en altura. Un técnico valida cada daño antes de emitir el informe.'}
                </p>
              </div>
              {['Parada por turbina', 'Respuesta en CyL'].map((label, i) => (
                <div key={label} className="pl-4 border-l border-[#21497A] shrink-0">
                  <div
                    className="typo-metric leading-none"
                    style={{ color: i ? '#9BE564' : '#00C2CB' }}
                  >
                    {i ? '<\u202f48 h' : '<\u202f45 min'}
                  </div>
                  <div className="typo-caption text-[#A9BCD4] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-rows-[minmax(0,1fr)_auto] min-h-0 gap-4">
            <figure
              data-anim-card
              className="canvas-panel relative min-h-[168px]"
              style={{ '--tone': market ? '#00C2CB' : '#9BE564' } as React.CSSProperties}
            >
              <SlideImageWithFallback
                src={market ? IMAGES.portalEolico : IMAGES.flotaOperaciones}
                alt={
                  market
                    ? 'Equipo de Ventara consultando el diagnóstico del parque'
                    : 'Flota y base móvil de Ventara en el parque eólico'
                }
                className="!absolute inset-0 w-full h-full"
              />
              <figcaption className="absolute inset-x-0 bottom-0 pt-12 pb-3 px-4 bg-gradient-to-t from-[#071529] via-[#071529]/75 to-transparent flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 typo-label text-[#F4F7FB]">
                  <span className="h-[3px] w-7 rounded-full bg-[#00C2CB]" />
                  <span>{market ? 'Portal de clientes en campo' : 'Base móvil de inspección'}</span>
                </div>
                <span className="typo-caption typo-num font-semibold text-[#9BE564]">
                  {market ? 'CyL · < 48 h' : 'RGB + IR'}
                </span>
              </figcaption>
            </figure>

            <section
              data-anim-card
              className="canvas-panel p-4 flex flex-col gap-2.5"
              style={{ '--tone': market ? '#00C2CB' : '#FF6B6B' } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    data-anim-icon
                    className="w-7 h-7 grid place-items-center rounded-lg border bg-[#08172C] shrink-0"
                    style={{
                      borderColor: market ? '#9BE56480' : '#F2A54180',
                      color: market ? '#9BE564' : '#F2A541',
                    }}
                  >
                    <Euro size={15} />
                  </span>
                  <h3 className="typo-card-title text-[#F4F7FB] truncate">{finance.title}</h3>
                </div>
                <span className="typo-label typo-num px-2 py-0.5 rounded bg-[#08172C] border border-[#21497A] text-[#00C2CB] shrink-0">
                  Bloque 0{finance.number}
                </span>
              </div>

              {!market && (
                <div className="rounded-lg bg-[#08172C] border border-[#1E3E68] px-3 py-2 flex items-center justify-between gap-2">
                  <span className="typo-label text-[#F2A541] shrink-0">CAPEX · Flota</span>
                  <span className="typo-caption text-[#DCE7F5] text-right">
                    Drones RGB y sensores térmicos IR
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between typo-label text-[#A9BCD4]">
                <span>{market ? 'Distribución de ingresos' : 'OPEX · Peso operativo'}</span>
                <span className="typo-num text-[#DCE7F5]">100 %</span>
              </div>

              <div className="flex gap-1 h-2 overflow-hidden rounded-full bg-[#08172C]" aria-hidden="true">
                {figures.map((n, i) => (
                  <div key={`${n}-${i}`} data-anim-rule style={{ flex: n, backgroundColor: palette[i] }} />
                ))}
              </div>

              <div className="divide-y divide-[#1E3E68]">
                {lines.map((line, i) => (
                  <div
                    key={line}
                    className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-2.5 py-1.5 first:pt-0.5 last:pb-0"
                  >
                    <strong className="typo-body-sm typo-num font-bold text-right" style={{ color: palette[i] }}>
                      {figures[i]} %
                    </strong>
                    <div className="typo-body-sm text-[#DCE7F5] leading-snug">{keepShortWords(line)}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
        <SlideFooter slideId={slideId} />
      </div>
    );
  }

  if (slideId === 9) {
    const [mDesign, mLean, mBlue, mScrum, mHats] = METHODOLOGIES;
    const digitalTools = [
      {
        name: 'Canvanizer',
        role: 'Canvas',
        color: '#00C2CB',
        glyph: (
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <rect x="2" y="2.5" width="12" height="11" rx="1.5" />
            <line x1="6" y1="2.5" x2="6" y2="10.5" />
            <line x1="10" y1="2.5" x2="10" y2="10.5" />
            <line x1="2" y1="10.5" x2="14" y2="10.5" />
          </svg>
        ),
      },
      {
        name: 'Trello',
        role: 'Kanban',
        color: '#9BE564',
        glyph: (
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <rect x="2" y="2.5" width="12" height="11" rx="1.5" />
            <rect x="4.3" y="4.5" width="2.6" height="6.5" rx="0.6" fill="currentColor" stroke="none" />
            <rect x="9.1" y="4.5" width="2.6" height="4.2" rx="0.6" fill="currentColor" stroke="none" />
          </svg>
        ),
      },
      {
        name: 'Mermaid',
        role: 'Gantt',
        color: '#F2A541',
        glyph: (
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <line x1="2.5" y1="4.5" x2="8.5" y2="4.5" />
            <line x1="5" y1="8" x2="12" y2="8" />
            <line x1="8" y1="11.5" x2="13.5" y2="11.5" />
          </svg>
        ),
      },
      {
        name: 'Canva',
        role: 'Diseño',
        color: '#00C2CB',
        glyph: (
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2 L13.5 8 L8 14 L2.5 8 Z" />
            <circle cx="8" cy="8" r="1.7" fill="currentColor" stroke="none" />
          </svg>
        ),
      },
    ];

    const scrumSprints = [
      { code: 'S1', title: 'Modelo IA', weeks: 'Sem 8–9', pct: 82 },
      { code: 'S2', title: 'Panel web', weeks: 'Sem 10–11', pct: 88 },
      { code: 'S3', title: 'Integración', weeks: 'Sem 12–13', pct: 94 },
    ];

    const hatNodes = [
      { label: 'Control', x: 118, y: 20, tx: 118, ty: 10, anchor: 'middle' as const, color: '#00C2CB' },
      { label: 'Hechos', x: 168, y: 48, tx: 181, ty: 51, anchor: 'start' as const, color: '#F4F7FB' },
      { label: 'Beneficio', x: 168, y: 108, tx: 181, ty: 111, anchor: 'start' as const, color: '#F2A541' },
      { label: 'Riesgos', x: 118, y: 136, tx: 118, ty: 151, anchor: 'middle' as const, color: '#FF6B6B' },
      { label: 'Criterio', x: 68, y: 108, tx: 55, ty: 111, anchor: 'end' as const, color: '#A9BCD4' },
      { label: 'Ideas', x: 68, y: 48, tx: 55, ty: 51, anchor: 'end' as const, color: '#9BE564' },
    ];

    return (
      <div
        ref={slideRootRef}
        data-slide-root={9}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={9} />
        <div className="relative z-10 px-11 flex-1 flex flex-col gap-3.5 pb-2 min-h-0">
          {/* Upper Tier: 3 Discovery & Strategy Methodologies with Bespoke SVG Diagrams */}
          <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
            {/* 01 · Design Thinking */}
            <div
              data-anim-card
              data-anim-hover
              className="bg-[#112B4F] border border-[#21497A] rounded-2xl p-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    data-anim-icon
                    className="w-8 h-8 rounded-lg bg-[#08172C] border border-[#00C2CB]/50 flex items-center justify-center shrink-0"
                  >
                    <Users className="w-4 h-4 text-[#00C2CB]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="typo-card-title text-[#F4F7FB] truncate">{mDesign.name}</h3>
                    <div className="typo-caption text-[#A9BCD4]">Investigación en campo</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="typo-label typo-num text-[#00C2CB]">Fase 01</span>
                  <div data-anim-rule className="h-1 w-12 rounded-full bg-[#00C2CB]" />
                </div>
              </div>

              <p data-anim-text className="relative z-10 typo-body-sm text-[#DCE7F5] my-auto py-1">
                {mDesign.desc}
              </p>

              {/* Bespoke SVG: Iterative Human-Centered Loop */}
              <div className="relative z-10 border-t border-[#1E3E68]/80 pt-2.5 shrink-0">
                <svg
                  viewBox="0 0 320 94"
                  className="w-full h-[94px]"
                  aria-label="Ciclo iterativo de Design Thinking: empatizar, definir, idear y validar"
                >
                  <path
                    data-anim-draw="line"
                    d="M 274 34 C 234 4, 86 4, 46 34"
                    fill="none"
                    stroke="#00C2CB"
                    strokeOpacity="0.45"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <line
                    data-anim-draw="line"
                    x1="46"
                    y1="44"
                    x2="274"
                    y2="44"
                    stroke="#00C2CB"
                    strokeOpacity="0.7"
                    strokeWidth="1.8"
                  />
                  {[
                    { x: 46, n: '01', label: 'Empatizar' },
                    { x: 122, n: '02', label: 'Definir' },
                    { x: 198, n: '03', label: 'Idear' },
                    { x: 274, n: '04', label: 'Validar' },
                  ].map((st) => (
                    <g key={st.n}>
                      <circle cx={st.x} cy="44" r="12" fill="#08172C" stroke="#00C2CB" strokeWidth="1.6" />
                      <text
                        x={st.x}
                        y="47.5"
                        textAnchor="middle"
                        fill="#00C2CB"
                        fontFamily={SVG_FONT_BODY}
                        fontSize="9"
                        fontWeight="700"
                      >
                        {st.n}
                      </text>
                      <text x={st.x} y="73" textAnchor="middle" fill="#DCE7F5" fontFamily={SVG_FONT_BODY} fontSize="9.5" fontWeight="600">
                        {st.label}
                      </text>
                    </g>
                  ))}
                  <text x="160" y="90" textAnchor="middle" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="8.5" letterSpacing="0.8">
                    ENTREVISTAS · TÉCNICOS Y JEFES DE PARQUE
                  </text>
                </svg>
              </div>
            </div>

            {/* 02 · Lean Startup */}
            <div
              data-anim-card
              data-anim-hover
              className="bg-[#112B4F] border border-[#21497A] rounded-2xl p-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#9BE564]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    data-anim-icon
                    className="w-8 h-8 rounded-lg bg-[#08172C] border border-[#9BE564]/50 flex items-center justify-center shrink-0"
                  >
                    <Rocket className="w-4 h-4 text-[#9BE564]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="typo-card-title text-[#F4F7FB] truncate">{mLean.name}</h3>
                    <div className="typo-caption text-[#A9BCD4]">Validación por métricas</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="typo-label typo-num text-[#9BE564]">Fase 02</span>
                  <div data-anim-rule className="h-1 w-12 rounded-full bg-[#9BE564]" />
                </div>
              </div>

              <p data-anim-text className="relative z-10 typo-body-sm text-[#DCE7F5] my-auto py-1">
                {mLean.desc}
              </p>

              {/* Bespoke SVG: Orbital Build - Measure - Learn Engine centered at (0,0) */}
              <div className="relative z-10 border-t border-[#1E3E68]/80 pt-2.5 shrink-0">
                <svg
                  viewBox="-160 -47 320 94"
                  className="w-full h-[94px]"
                  aria-label="Ciclo Build Measure Learn de Lean Startup"
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="38"
                    fill="none"
                    stroke="#21497A"
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                  />
                  <g data-anim-rotor>
                    <circle
                      cx="0"
                      cy="0"
                      r="30"
                      fill="none"
                      stroke="#9BE564"
                      strokeOpacity="0.85"
                      strokeWidth="2.8"
                      strokeDasharray="42 20.8"
                      strokeLinecap="round"
                    />
                  </g>
                  <circle cx="0" cy="0" r="20" fill="#08172C" stroke="#9BE564" strokeOpacity="0.7" strokeWidth="1.5" />
                  <text
                    x="0"
                    y="-1"
                    textAnchor="middle"
                    fill="#9BE564"
                    fontFamily={SVG_FONT_DISPLAY}
                    fontSize="10"
                    fontWeight="800"
                  >
                    MVP
                  </text>
                  <text x="0" y="9.5" textAnchor="middle" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="7.5" fontWeight="600">
                    CyL
                  </text>

                  {/* Orbit Vectors & Satellites */}
                  <polyline
                    data-anim-draw="line"
                    points="-36,-10 -56,-22 -84,-22"
                    fill="none"
                    stroke="#9BE564"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <circle cx="-36" cy="-10" r="2.5" fill="#9BE564" />
                  <text x="-89" y="-23" textAnchor="end" fill="#9BE564" fontFamily={SVG_FONT_BODY} fontSize="9.5" fontWeight="700">
                    01 Crear
                  </text>
                  <text x="-89" y="-12" textAnchor="end" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="8.5">
                    Piloto en parque
                  </text>

                  <polyline
                    data-anim-draw="line"
                    points="36,-10 56,-22 84,-22"
                    fill="none"
                    stroke="#00C2CB"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  <circle cx="36" cy="-10" r="2.5" fill="#00C2CB" />
                  <text x="89" y="-23" textAnchor="start" fill="#00C2CB" fontFamily={SVG_FONT_BODY} fontSize="9.5" fontWeight="700">
                    02 Medir
                  </text>
                  <text x="89" y="-12" textAnchor="start" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="8.5">
                    % grietas IA
                  </text>

                  <polyline
                    data-anim-draw="line"
                    points="34,14 56,24 84,24"
                    fill="none"
                    stroke="#F2A541"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  <circle cx="34" cy="14" r="2.5" fill="#F2A541" />
                  <text x="89" y="21" textAnchor="start" fill="#F2A541" fontFamily={SVG_FONT_BODY} fontSize="9.5" fontWeight="700">
                    03 Aprender
                  </text>
                  <text x="89" y="32" textAnchor="start" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="8.5">
                    Horas ahorradas
                  </text>

                  <polyline
                    data-anim-draw="line"
                    points="-34,14 -56,24 -84,24"
                    fill="none"
                    stroke="#9BE564"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <circle cx="-34" cy="14" r="2.5" fill="#9BE564" />
                  <text x="-89" y="21" textAnchor="end" fill="#F4F7FB" fontFamily={SVG_FONT_BODY} fontSize="9.5" fontWeight="700">
                    Iterar
                  </text>
                  <text x="-89" y="32" textAnchor="end" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="8.5">
                    Ajuste continuo
                  </text>
                </svg>
              </div>
            </div>

            {/* 03 · Blue Ocean Strategy */}
            <div
              data-anim-card
              data-anim-hover
              className="bg-[#112B4F] border border-[#21497A] rounded-2xl p-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#F2A541]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    data-anim-icon
                    className="w-8 h-8 rounded-lg bg-[#08172C] border border-[#F2A541]/50 flex items-center justify-center shrink-0"
                  >
                    <Globe className="w-4 h-4 text-[#F2A541]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="typo-card-title text-[#F4F7FB] truncate">{mBlue.name}</h3>
                    <div className="typo-caption text-[#A9BCD4]">Diferenciación sin rivalidad</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="typo-label typo-num text-[#F2A541]">Fase 03</span>
                  <div data-anim-rule className="h-1 w-12 rounded-full bg-[#F2A541]" />
                </div>
              </div>

              <p data-anim-text className="relative z-10 typo-body-sm text-[#DCE7F5] my-auto py-1">
                {mBlue.desc}
              </p>

              {/* Bespoke SVG: Value Curve Canvas */}
              <div className="relative z-10 border-t border-[#1E3E68]/80 pt-2.5 shrink-0">
                <svg
                  viewBox="0 0 320 94"
                  className="w-full h-[94px]"
                  aria-label="Curva de valor de Blue Ocean Strategy frente a la inspección tradicional"
                >
                  {[44, 120, 196, 276].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="14"
                      x2={x}
                      y2="64"
                      stroke="#21497A"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                    />
                  ))}
                  <polygon
                    points="44,56 120,54 196,18 276,16 276,64 44,64"
                    fill="#F2A541"
                    fillOpacity="0.11"
                  />
                  <path
                    data-anim-draw="line"
                    d="M 44 20 L 120 18 L 196 54 L 276 56"
                    fill="none"
                    stroke="#FF6B6B"
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                  <path
                    data-anim-draw="line"
                    d="M 44 56 L 120 54 L 196 18 L 276 16"
                    fill="none"
                    stroke="#F2A541"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[
                    { x: 44, y: 56, label: 'Riesgo altura' },
                    { x: 120, y: 54, label: 'Parada' },
                    { x: 196, y: 18, label: 'Datos IA' },
                    { x: 276, y: 16, label: 'Valor CyL' },
                  ].map((pt) => (
                    <g key={pt.label}>
                      <circle cx={pt.x} cy={pt.y} r="3.8" fill="#08172C" stroke="#F2A541" strokeWidth="1.8" />
                      <text x={pt.x} y="76" textAnchor="middle" fill="#DCE7F5" fontFamily={SVG_FONT_BODY} fontSize="8.5" fontWeight="600">
                        {pt.label}
                      </text>
                    </g>
                  ))}
                  <line x1="56" y1="88" x2="72" y2="88" stroke="#F2A541" strokeWidth="2.2" />
                  <text x="77" y="91" fill="#F2A541" fontFamily={SVG_FONT_BODY} fontSize="8.5" fontWeight="700">
                    Ventara (Océano Azul)
                  </text>
                  <line x1="188" y1="88" x2="204" y2="88" stroke="#FF6B6B" strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="3 2" />
                  <text x="209" y="91" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="8.5">
                    Tradicional (Océano Rojo)
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Middle Tier: 2 Execution & Decision Power Panels */}
          <div className="grid grid-cols-12 gap-4 h-[194px] shrink-0">
            {/* 04 · Scrum (Sprint Cadence Rail) */}
            <div
              data-anim-card
              data-anim-hover
              className="col-span-6 bg-[#08172C] border border-[#00C2CB]/45 rounded-2xl p-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div
                    data-anim-icon
                    className="w-8 h-8 rounded-lg bg-[#112B4F] border border-[#00C2CB]/50 flex items-center justify-center shrink-0"
                  >
                    <Cpu className="w-4 h-4 text-[#00C2CB]" />
                  </div>
                  <div>
                    <h3 className="typo-card-title text-[#F4F7FB]">{mScrum.name}</h3>
                    <div className="typo-caption text-[#A9BCD4]">Desarrollo iterativo · 3 sprints de 2 semanas</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="typo-label typo-num text-[#00C2CB]">Fase 04</span>
                  <div data-anim-rule className="h-1 w-12 rounded-full bg-[#00C2CB]" />
                </div>
              </div>

              <p data-anim-text className="relative z-10 typo-body-sm text-[#DCE7F5]">
                {mScrum.desc}
              </p>

              {/* Connected 3-Sprint SVG Bus */}
              <div className="relative z-10 border-t border-[#1E3E68]/80 pt-2.5">
                <svg
                  viewBox="0 0 900 4"
                  preserveAspectRatio="none"
                  className="absolute left-0 right-0 top-[29px] w-full h-[3px] pointer-events-none"
                  aria-hidden="true"
                >
                  <line
                    data-anim-draw="line"
                    x1="150"
                    y1="2"
                    x2="750"
                    y2="2"
                    stroke="#00C2CB"
                    strokeOpacity="0.65"
                    strokeWidth="2.5"
                  />
                </svg>

                <div className="grid grid-cols-3 gap-0">
                  {scrumSprints.map((sp) => (
                    <div key={sp.code} data-anim-step className="relative z-10 flex flex-col items-center px-2">
                      <div
                        className="w-10 h-10 rounded-full bg-[#071529] border-2 border-[#00C2CB] flex items-center justify-center typo-label typo-num text-[#00C2CB] mb-1"
                        style={{ boxShadow: '0 0 14px rgba(0, 194, 203, 0.22)' }}
                      >
                        {sp.code}
                      </div>
                      <div className="typo-body-sm font-bold text-[#F4F7FB]">{sp.title}</div>
                      <div className="typo-caption typo-num text-[#A9BCD4] mt-0.5">{sp.weeks}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 05 · Six Thinking Hats (Hexagonal 6-Perspective Constellation) */}
            <div
              data-anim-card
              data-anim-hover
              className="col-span-6 bg-[#08172C] border border-[#9BE564]/45 rounded-2xl p-4 flex items-center justify-between gap-4 min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-15 blur-2xl bg-[#9BE564]"
              />
              <div className="relative z-10 flex-1 flex flex-col justify-between h-full min-w-0">
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      data-anim-icon
                      className="w-8 h-8 rounded-lg bg-[#112B4F] border border-[#9BE564]/50 flex items-center justify-center shrink-0"
                    >
                      <Lightbulb className="w-4 h-4 text-[#9BE564]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="typo-card-title text-[#F4F7FB] truncate">{mHats.name}</h3>
                      <div className="typo-caption text-[#A9BCD4]">Decisión estratégica 360°</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="typo-label typo-num text-[#9BE564]">Fase 05</span>
                    <div data-anim-rule className="h-1 w-12 rounded-full bg-[#9BE564]" />
                  </div>
                </div>

                <p data-anim-text className="typo-body-sm text-[#DCE7F5] my-auto">
                  {mHats.desc}
                </p>

                <div className="border-t border-[#1E3E68]/80 pt-2 flex items-center justify-between gap-2 shrink-0">
                  <span className="typo-label text-[#A9BCD4]">
                    Decisión clave
                  </span>
                  <span className="typo-caption font-semibold text-[#9BE564] truncate">
                    Tarifa por turbina · Nuevas líneas
                  </span>
                </div>
              </div>

              {/* Bespoke 6-Perspective Hexagonal SVG Radar */}
              <div className="relative z-10 w-[232px] h-full flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 236 156"
                  className="w-full h-full"
                  aria-label="Hexágono de seis perspectivas para Six Thinking Hats"
                >
                  <polygon
                    points="118,20 168,48 168,108 118,136 68,108 68,48"
                    fill="#112B4F"
                    fillOpacity="0.48"
                    stroke="#21497A"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <polygon
                    points="118,36 154,57 154,99 118,120 82,99 82,57"
                    fill="#9BE564"
                    fillOpacity="0.08"
                    stroke="#9BE564"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  {hatNodes.map((hn) => (
                    <g key={hn.label}>
                      <line
                        data-anim-draw="line"
                        x1="118"
                        y1="78"
                        x2={hn.x}
                        y2={hn.y}
                        stroke={hn.color}
                        strokeOpacity="0.5"
                        strokeWidth="1.3"
                      />
                      <circle cx={hn.x} cy={hn.y} r="5.5" fill="#071529" stroke={hn.color} strokeWidth="1.7" />
                      <text
                        x={hn.tx}
                        y={hn.ty}
                        textAnchor={hn.anchor}
                        fill="#DCE7F5"
                        fontFamily={SVG_FONT_BODY}
                        fontSize="9.5"
                        fontWeight="600"
                      >
                        {hn.label}
                      </text>
                    </g>
                  ))}
                  <circle cx="118" cy="78" r="16" fill="#071529" stroke="#9BE564" strokeWidth="1.8" />
                  <text
                    x="118"
                    y="81.5"
                    textAnchor="middle"
                    fill="#9BE564"
                    fontFamily={SVG_FONT_DISPLAY}
                    fontSize="10"
                    fontWeight="800"
                  >
                    360°
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom Tier: Connected Herramientas Bus */}
          <div
            data-anim-card
            className="h-[62px] bg-[#112B4F] border border-[#21497A] rounded-2xl px-5 flex items-center gap-5 shrink-0 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
            />
            <div className="relative z-10 flex items-center gap-2.5 shrink-0">
              <div
                data-anim-icon
                className="w-8 h-8 rounded-lg bg-[#08172C] border border-[#00C2CB]/50 flex items-center justify-center shrink-0"
              >
                <Layers className="w-4 h-4 text-[#00C2CB]" />
              </div>
              <div>
                <div className="typo-body-sm font-bold text-[#F4F7FB]">Herramientas</div>
                <div className="typo-caption text-[#A9BCD4]">de equipo</div>
              </div>
            </div>

            <div className="relative z-10 w-px h-8 bg-[#21497A] shrink-0" aria-hidden="true" />

            <div className="relative z-10 flex-1 min-w-0">
              <svg
                viewBox="0 0 1000 4"
                preserveAspectRatio="none"
                className="absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-[2px] pointer-events-none"
                aria-hidden="true"
              >
                <line
                  data-anim-draw="line"
                  x1="125"
                  y1="2"
                  x2="875"
                  y2="2"
                  stroke="#00C2CB"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                />
              </svg>
              <div className="grid grid-cols-4 gap-2 relative z-10">
                {digitalTools.map((tool) => (
                  <div
                    key={tool.name}
                    data-anim-step
                    className="flex items-center justify-center px-1"
                  >
                    <div className="inline-flex items-center gap-2.5 bg-[#112B4F] px-3 py-0.5 rounded-full min-w-0">
                      <div
                        className="w-8 h-8 rounded-full bg-[#08172C] border flex items-center justify-center shrink-0"
                        style={{ borderColor: tool.color, color: tool.color }}
                      >
                        {tool.glyph}
                      </div>
                      <div className="min-w-0">
                        <div className="typo-body-sm font-bold text-[#F4F7FB] truncate">{tool.name}</div>
                        <div className="typo-caption text-[#A9BCD4] truncate">{tool.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <SlideFooter slideId={9} />
      </div>
    );
  }

  if (slideId === 10) {
    const ganttKpis = [
      {
        id: 'horizonte',
        kicker: 'Planificación total',
        num: '16',
        unit: 'semanas',
        title: 'Horizonte del cronograma',
        detail: 'Del 11 de enero al 30 de abril',
        color: '#F2A541',
        Icon: Clock,
      },
      {
        id: 'sprints',
        kicker: 'Ejecución ágil',
        num: '3',
        unit: 'sprints',
        title: 'Desarrollo iterativo Scrum',
        detail: '6 semanas en ciclos de 2 semanas',
        color: '#00C2CB',
        Icon: Cpu,
      },
      {
        id: 'etapas',
        kicker: 'Estructura del plan',
        num: '5',
        unit: 'fases',
        title: 'Fases secuenciales',
        detail: 'Idea, planif., desarrollo, valid. y cierre',
        color: '#9BE564',
        Icon: Rocket,
      },
    ];

    const phaseBreakdown = [
      { label: 'Idea y cierre', color: '#F2A541', range: '11/01–01/02 · 19/04–30/04', duration: 5 },
      { label: 'Sprints Scrum (2 sem.)', color: '#00C2CB', range: '08/02–22/03', duration: 6 },
      { label: 'Planif. y validación', color: '#9BE564', range: '01/02–08/02 · 22/03–19/04', duration: 5 },
    ].map((phase) => ({ ...phase, pct: (100 * phase.duration) / 16 }));
    const segments = phaseBreakdown.flatMap((phase) => Array(phase.duration).fill(phase));

    return (
      <div
        ref={slideRootRef}
        data-slide-root={10}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={10} />
        <div className="relative z-10 px-11 flex-1 flex flex-col gap-3 pb-2 min-h-0">
          {/* Top Tier: 3 Architectural KPI & SVG Telemetry Cards */}
          <div className="grid grid-cols-12 gap-4 h-[144px] shrink-0">
            {ganttKpis.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.id}
                  data-anim-card
                  data-anim-hover
                  className="col-span-4 bg-[#112B4F] border border-[#21497A] rounded-2xl px-4 py-3 flex flex-col justify-between min-h-0 relative overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-15 blur-2xl"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        data-anim-icon
                        className="w-7 h-7 rounded-lg bg-[#08172C] border flex items-center justify-center shrink-0"
                        style={{ borderColor: `${item.color}80` }}
                      >
                        <Icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                      </div>
                      <span className="typo-label text-[#A9BCD4] truncate">
                        {item.kicker}
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="typo-label typo-num" style={{ color: item.color }}>
                        0{idx + 1}
                      </span>
                      <div data-anim-rule className="h-1 w-9 rounded-full" style={{ backgroundColor: item.color }} />
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-3 my-auto min-h-0">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-1.5">
                        <span
                          data-anim-counter
                          data-counter-target={item.num}
                          className="typo-metric text-[#F4F7FB]"
                        >
                          {item.num}
                        </span>
                        <span
                          className="typo-label typo-num"
                          style={{ color: item.color }}
                        >
                          {item.unit}
                        </span>
                      </div>
                      <h3 className="typo-card-title mt-0.5" style={{ color: item.color }}>
                        {item.title}
                      </h3>
                      <div data-anim-text className="typo-body-sm text-[#DCE7F5]/85 mt-0.5 truncate">
                        {item.detail}
                      </div>
                    </div>

                    {/* Right-aligned Mini Telemetry SVG */}
                    <div className="w-[108px] shrink-0">
                      {item.id === 'horizonte' && (
                        <svg viewBox="0 0 120 60" className="w-full h-[56px]" aria-hidden="true">
                          <line x1="6" y1="45" x2="114" y2="45" stroke="#21497A" strokeWidth="1" />
                          <path
                            d="M 8 43 Q 36 29, 62 33 T 112 15 L 112 45 L 8 45 Z"
                            fill="#F2A541"
                            fillOpacity="0.1"
                          />
                          <path
                            data-anim-draw="line"
                            d="M 8 43 Q 36 29, 62 33 T 112 15"
                            fill="none"
                            stroke="#F2A541"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          {[
                            { x: 10, y: 41 },
                            { x: 44, y: 32 },
                            { x: 78, y: 28 },
                            { x: 110, y: 15 },
                          ].map((pt) => (
                            <circle key={pt.x} cx={pt.x} cy={pt.y} r="2.8" fill="#08172C" stroke="#F2A541" strokeWidth="1.6" />
                          ))}
                          <text x="60" y="57" textAnchor="middle" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="7.5" fontWeight="600">
                            11/01 → 30/04
                          </text>
                        </svg>
                      )}
                      {item.id === 'sprints' && (
                        <svg viewBox="0 0 120 60" className="w-full h-[56px]" aria-hidden="true">
                          <line x1="6" y1="45" x2="114" y2="45" stroke="#21497A" strokeWidth="1" />
                          {[
                            { x: 14, h: 18, label: 'SP1' },
                            { x: 48, h: 25, label: 'SP2' },
                            { x: 82, h: 33, label: 'SP3' },
                          ].map((b) => (
                            <g key={b.label}>
                              <rect
                                x={b.x}
                                y={45 - b.h}
                                width="24"
                                height={b.h}
                                rx="3"
                                fill="#00C2CB"
                                fillOpacity="0.32"
                                stroke="#00C2CB"
                                strokeWidth="1.2"
                              />
                              <text
                                x={b.x + 12}
                                y={57}
                                textAnchor="middle"
                                fill="#A9BCD4"
                                fontFamily={SVG_FONT_BODY}
                                fontSize="7.5"
                                fontWeight="600"
                              >
                                {b.label}
                              </text>
                            </g>
                          ))}
                          <path
                            data-anim-draw="line"
                            d="M 26 23 L 60 15 L 94 7"
                            fill="none"
                            stroke="#00C2CB"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                      {item.id === 'etapas' && (
                        <svg viewBox="0 0 120 60" className="w-full h-[56px]" aria-hidden="true">
                          <rect x="66" y="10" width="44" height="35" rx="4" fill="#9BE564" fillOpacity="0.1" />
                          <line x1="6" y1="45" x2="114" y2="45" stroke="#21497A" strokeWidth="1" />
                          <path
                            data-anim-draw="line"
                            d="M 10 40 C 34 39, 52 29, 74 20 C 90 14, 102 12, 110 11"
                            fill="none"
                            stroke="#9BE564"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                          />
                          <circle cx="74" cy="20" r="3" fill="#08172C" stroke="#9BE564" strokeWidth="1.6" />
                          <circle cx="110" cy="11" r="3.2" fill="#9BE564" />
                          <text x="60" y="57" textAnchor="middle" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="7.5" fontWeight="600">
                            F1 → F5
                          </text>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Tier: Framed Gantt Well (9 cols) + Phase Distribution Panel (3 cols) */}
          <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
            {/* Left 9 cols: Faithful 5-phase / 9-task Calendar Gantt */}
            <div
              data-anim-card
              className="col-span-9 bg-[#112B4F] border border-[#21497A] rounded-2xl p-3.5 flex flex-col gap-2 min-h-0 relative overflow-hidden"
            >
              <div className="flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div data-anim-rule className="h-1 w-14 rounded-full bg-[#00C2CB]" />
                  <span className="typo-label text-[#00C2CB]">
                    Plan del proyecto · 11/01 – 30/04 (16 semanas)
                  </span>
                </div>
                <span className="typo-label typo-num text-[#9BE564]">
                  5 fases · 9 tareas
                </span>
              </div>

              {/* Recessed Dark Well */}
              <div className="bg-[#08172C] border border-[#00C2CB]/40 rounded-xl px-3.5 py-2 flex-1 min-h-0 flex flex-col justify-between gap-1">
                {/* X-axis Calendar Ticks */}
                <div className="grid grid-cols-[238px_1fr] items-end border-b border-[#183862] pb-1.5 shrink-0">
                  <div className="typo-label text-[#A9BCD4] pr-2">
                    Fase / Tarea
                  </div>
                  <div className="relative h-4 mr-2">
                    {GANTT_TICKS.map((tick, idx) => {
                      const pct = ((idx * 7) / GANTT_TOTAL_DAYS) * 100;
                      const isScrum = idx >= 4 && idx <= 10;
                      return (
                        <span
                          key={tick}
                          className={`absolute bottom-0 text-[9.5px] leading-none typo-num font-semibold -translate-x-1/2 ${
                            isScrum ? 'text-[#00C2CB]' : 'text-[#A9BCD4]'
                          }`}
                          style={{ left: `${pct}%`, transform: idx === 0 ? 'translateX(-15%)' : undefined }}
                        >
                          {tick}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* 5 Phase Group Bands + 9 Exact Task Rows */}
                <div className="flex flex-col justify-between flex-1 py-0.5 min-h-0">
                  {GANTT_PHASES.map((phase) => {
                    const phaseTasks = GANTT_TASKS.filter((t) => t.group === phase.group);
                    return (
                      <React.Fragment key={phase.id}>
                        <div className="grid grid-cols-[238px_1fr] items-center h-[16px] bg-[#112B4F]/48 rounded px-2 shrink-0">
                          <span className="text-[11px] leading-none font-bold text-[#F4F7FB] truncate">
                            {phase.label}
                          </span>
                          <div className="relative h-full mr-2">
                            {GANTT_TICKS.map((tick, idx) => (
                              <div
                                key={tick}
                                className="absolute top-0 bottom-0 border-l border-[#1E3E68]/45"
                                style={{ left: `${((idx * 7) / GANTT_TOTAL_DAYS) * 100}%` }}
                              />
                            ))}
                          </div>
                        </div>
                        {phaseTasks.map((task) => {
                          const leftPct = (task.startDay / GANTT_TOTAL_DAYS) * 100;
                          const widthPct = ((task.endDay - task.startDay) / GANTT_TOTAL_DAYS) * 100;
                          const days = task.endDay - task.startDay;
                          return (
                            <div
                              key={task.id}
                              data-anim-row
                              className="grid grid-cols-[238px_1fr] items-center h-[20px] pl-3 pr-2 shrink-0"
                            >
                              <div className="pr-2.5 text-[11.5px] leading-tight font-medium text-[#DCE7F5] truncate">
                                {task.name}
                              </div>
                              <div className="relative h-4 bg-[#112B4F]/30 rounded mr-2">
                                {GANTT_TICKS.map((tick, idx) => (
                                  <div
                                    key={tick}
                                    className={`absolute top-0 bottom-0 border-l ${
                                      idx >= 4 && idx <= 10 ? 'border-[#00C2CB]/22' : 'border-[#1E3E68]/45'
                                    }`}
                                    style={{ left: `${((idx * 7) / GANTT_TOTAL_DAYS) * 100}%` }}
                                  />
                                ))}
                                <div
                                  data-anim-bar-x
                                  className="absolute top-[1px] h-3.5 rounded-[3px] flex items-center justify-center text-[9px] leading-none typo-num font-bold text-[#071529] shadow-sm whitespace-nowrap overflow-hidden px-1"
                                  style={{
                                    left: `${leftPct}%`,
                                    width: `${widthPct}%`,
                                    backgroundColor: task.color,
                                  }}
                                >
                                  {days >= 14 ? task.dateRange : '1 sem.'}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-1.5 border-t border-[#183862] typo-caption text-[#A9BCD4] shrink-0">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#F2A541]" /> Idea y cierre
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#00C2CB]" /> Desarrollo Scrum (3 sprints · 2 sem.)
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#9BE564]" /> Planificación y validación
                  </span>
                </div>
              </div>
            </div>

            {/* Right 3 cols: Temporal Breakdown */}
            <div
              data-anim-card
              data-anim-hover
              className="col-span-3 bg-[#112B4F] border border-[#21497A] rounded-2xl p-4 flex flex-col justify-between min-h-0 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-15 blur-2xl bg-[#9BE564]"
              />
              <div className="relative z-10 shrink-0">
                <div data-anim-rule className="h-1 w-14 rounded-full bg-[#9BE564] mb-2" />
                <div className="typo-label text-[#9BE564]">
                  Reparto temporal
                </div>
                <h3 className="typo-card-title text-[#F4F7FB] mt-0.5">
                  16 semanas de proyecto
                </h3>
              </div>

              <div className="relative z-10 my-1 aspect-video w-full overflow-hidden rounded-xl border border-[#21497A] bg-[#08172C]">
                <svg
                  viewBox="0 0 248 138"
                  className="w-full h-full"
                  role="img"
                  aria-label="Cada segmento representa una semana. Cinco de idea y cierre, seis de Scrum y cinco de planificación y validación."
                >
                  <g transform="translate(124 69)" textAnchor="middle">
                    <circle r="60" fill="none" stroke="#21497A" />
                    {segments.map((phase, index) => (
                      <circle
                        key={index}
                        r="49"
                        fill="none"
                        stroke={phase.color}
                        strokeWidth="12"
                        pathLength="16"
                        strokeDasharray="0.88 15.12"
                        transform={`rotate(${(index * 360) / 16 - 90})`}
                      />
                    ))}
                    <text y="6" fill="#F4F7FB" fontFamily={SVG_FONT_DISPLAY} fontWeight="700" fontSize="33">
                      16
                    </text>
                    <text y="22" fill="#A9BCD4" fontFamily={SVG_FONT_BODY} fontSize="10" letterSpacing="1.2">
                      SEMANAS
                    </text>
                  </g>
                </svg>
              </div>

              {/* 3 Block Rows */}
              <div className="relative z-10 space-y-2 border-t border-[#1E3E68]/80 pt-2 shrink-0">
                {phaseBreakdown.map((pb) => (
                  <div key={pb.label} data-anim-row className="space-y-0.5">
                    <div className="flex items-center justify-between typo-caption">
                      <span className="font-semibold text-[#DCE7F5] truncate">{pb.label}</span>
                      <span className="typo-num font-bold shrink-0 ml-1" style={{ color: pb.color }}>
                        {pb.duration} sem.
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-[42%] h-1.5 rounded-full bg-[#08172C] overflow-hidden shrink-0">
                        <div
                          data-anim-bar-x
                          className="h-full rounded-full"
                          style={{ width: `${pb.pct}%`, backgroundColor: pb.color }}
                        />
                      </div>
                      <span className="text-[10.5px] leading-none typo-num text-[#A9BCD4] truncate">
                        {pb.range}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <SlideFooter slideId={10} />
      </div>
    );
  }

  if (slideId === 11) {
    const controls = [
      {
        title: 'Permisos de vuelo',
        risk: 'Una restricción aérea puede retrasar la inspección.',
        action: 'Revisamos la zona y tramitamos los permisos antes de fijar la fecha.',
        art: <>
          <path d="M5 31 43 14 92 25 139 9V78L96 95 48 82 5 99Z" fill="#08172C" stroke="#21497A"/>
          <path d="M43 14 48 82M92 25 96 95" stroke="#21497A"/>
          <circle cx="71" cy="50" r="20" fill="#00C2CB22" strokeDasharray="3 4"/>
          <path className="risk-route" d="M17 76 Q31 20 48 55 T90 75 L123 31" stroke="#9BE564" strokeWidth="3" strokeDasharray="6 5"/>
          <circle cx="17" cy="76" r="4" fill="#9BE564" stroke="none"/>
          <path d="M123 35 Q102 11 123 10 Q144 11 123 35Z" fill="#00C2CB"/>
          <circle cx="123" cy="20" r="4" fill="#071529"/>
        </>,
      },
      {
        title: 'Falsos positivos',
        risk: 'La IA puede confundir una sombra con una grieta.',
        action: 'Un técnico contrasta las imágenes y valida cada hallazgo del informe.',
        art: <>
          <path d="M3 73 Q47 34 139 17 L139 31 Q66 52 15 98Z" fill="#153560" stroke="#00C2CB"/>
          <path d="M61 44 70 50 66 57 81 59 80 66M70 50 83 46" stroke="#F4F7FB"/>
          <path d="M41 38V25H55 M91 25H105V38 M105 70V83H91 M55 83H41V70" strokeWidth="3"/>
          <path className="risk-scan" d="M33 53H113" stroke="#9BE564" strokeWidth="3"/>
        </>,
      },
      {
        title: 'Mal tiempo',
        risk: 'El viento, la lluvia o la niebla pueden impedir el vuelo.',
        action: 'Reservamos fechas alternativas y revisamos la previsión antes de salir.',
        art: <>
          <path d="M29 56C1 55 6 22 30 25C40 1 77 5 80 31C109 29 107 56 89 56Z" fill="#08172C" stroke="#00C2CB"/>
          <path d="M23 67 16 79M40 67 33 79M57 67 50 79M29 85 23 95" strokeWidth="3"/>
          <g className="risk-wind" stroke="#9BE564" strokeWidth="3">
            <path d="M59 63H116a11 11 0 1 0-11-11M75 74H128M65 85H98a8 8 0 1 1-8 8"/>
          </g>
        </>,
      },
      {
        title: 'Competencia',
        risk: 'Los fabricantes ofrecen su propio diagnóstico.',
        action: 'Inspeccionamos turbinas de distintas marcas con un mismo criterio.',
        art: <>
          <path d="M3 91 Q42 74 77 88 T141 83" stroke="#21497A"/>
          {[[27,50,.62],[113,49,.7],[70,36,1]].map(([x,y,k])=>(
            <g key={x} transform={'translate('+x+' '+y+') scale('+k+')'}>
              <path d="M-1 0 -3 56H3L1 0" fill="#21497A"/>
              <g className="risk-rotor" fill={k===1?'#9BE564':'#00C2CB'} stroke="none">
                {[0,120,240].map(angle=><path key={angle} transform={'rotate('+angle+')'} d="M0 0Q-7-10 0-34L2-6Z"/>)}
              </g>
              <circle r="3" fill="white"/>
            </g>
          ))}
        </>,
      },
    ];
    return (
      <div ref={slideRootRef} data-slide-root={11}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none">
        <SlideBackgroundScrim />
        <SlideHeader slideId={11} />
        <div className="relative z-10 px-11 flex-1 grid grid-cols-[1fr_306px] gap-6 pb-2 min-h-0">
          <div className="grid grid-rows-[28px_repeat(4,1fr)] gap-3 min-h-0">
            <div className="grid grid-cols-[136px_288px_36px_1fr] items-center gap-3 px-4 typo-label">
              <span aria-hidden="true" />
              <span className="text-[#00C2CB]">Riesgo</span>
              <span aria-hidden="true" />
              <span className="flex gap-2 items-center text-[#9BE564]"><ShieldCheck size={16}/>Cómo actuamos</span>
            </div>
            {controls.map(({title,risk,action,art})=>(
              <div key={title} data-anim-row
                className="grid grid-cols-[136px_288px_36px_1fr] items-center gap-3 rounded-2xl overflow-hidden border border-[#21497A] bg-[#112B4F] px-4">
                <svg aria-hidden="true" viewBox="0 0 144 108" width="128" fill="none" stroke="#00C2CB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {art}
                </svg>
                <div className="min-w-0">
                  <h3 className="typo-card-title text-[#F4F7FB] mb-1">{title}</h3>
                  <p className="typo-body-sm text-[#DCE7F5]">{risk}</p>
                </div>
                <svg aria-hidden="true" width="26" height="24" className="mx-auto" fill="none" stroke="#9BE564" strokeWidth="2" strokeLinecap="round"><path d="M1 12H23M16 5L23 12L16 19"/></svg>
                <p className="typo-body font-medium text-[#F4F7FB]">{action}</p>
              </div>
            ))}
          </div>
          <div data-anim-media="frame" className="self-center w-full aspect-[9/16] rounded-2xl border border-[#00C2CB]/60 overflow-hidden bg-[#08172C]">
            <SlideVideoPlayer src={IMAGES.mitigacionVideo} poster={IMAGES.mitigacionPoster}
              alt="Control operativo de Ventara" ariaLabel="Vídeo de gestión de riesgos de Ventara" enableAudioToggle />
          </div>
        </div>
        <SlideFooter slideId={11} />
      </div>
    );
  }

  if (slideId === 12) {
    return (
      <div
        ref={slideRootRef}
        data-slide-root={12}
        className="w-[1280px] h-[720px] bg-transparent text-[#F4F7FB] flex flex-col relative overflow-hidden select-none"
      >
        <SlideBackgroundScrim />
        <SlideHeader slideId={12} />

        <div className="relative z-10 flex-1 min-h-0 px-11 pb-2 flex items-center justify-center">
          <div className="w-[792px] h-full min-h-0 flex flex-col gap-3">
            <div
              data-anim-media="frame"
              data-anim-zoom="off"
              className="relative bg-[#08172C]/92 border border-[#00C2CB]/35 rounded-2xl p-2.5 flex flex-col shadow-[0_22px_54px_rgba(3,10,24,0.65)] shrink-0 overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-center px-1.5 pb-2 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00C2CB]" aria-hidden="true" />
                  <span className="typo-label text-[#00C2CB]">
                    Despliegue integral en parque
                  </span>
                </div>
              </div>

              <TeamPhotoBox
                src={IMAGES.equipo}
                alt="Equipo multidisciplinar de Ventara junto a sus camiones de control móvil y flota de drones en parque eólico"
              />
            </div>

            <div
              data-anim-card
              className="flex-1 min-h-0 bg-[#112B4F]/88 backdrop-blur-md border border-[#21497A] rounded-2xl px-5 py-2 flex items-center justify-start gap-4 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-15 blur-2xl bg-[#00C2CB]"
              />
              <div className="relative z-10 flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className="w-1 h-8 rounded-full bg-gradient-to-b from-[#00C2CB] via-[#9BE564] to-[#F2A541] shrink-0"
                />
                <div className="min-w-0">
                  <div className="typo-label text-[#00C2CB]">Equipo en campo</div>
                  <div className="typo-body-sm font-semibold text-[#F4F7FB] truncate">
                    Del aerogenerador a la sala de control
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SlideFooter slideId={12} />
      </div>
    );
  }

  // Slide 13: Cierre centrado con Liquid Glass y logotipo alargado
  return (
    <div
      ref={slideRootRef}
      data-slide-root={13}
      className="w-[1280px] h-[720px] relative bg-[#071529] text-[#F4F7FB] overflow-hidden select-none"
    >
      <SlideImageWithFallback
        src={IMAGES.cierre}
        alt="Flota de drones Ventara inspeccionando aerogeneradores"
        isBackground
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 74% 72% at 50% 50%, rgba(7,21,41,0.26) 0%, rgba(7,21,41,0.58) 70%, rgba(7,21,41,0.76) 100%)',
        }}
      />

      <div className="relative z-10 h-full px-14 py-11 flex items-center justify-center">
        <LiquidGlassCard
          className="cover-glass w-[680px] h-[560px]"
          borderRadius={42}
          refractionStrength={48}
          blurAmount={2.3}
          specularIntensity={0.25}
          tintOpacity={0.045}
          tiltIntensity={3.5}
          animateCard
        >
          <div className="w-full flex items-center justify-center typo-label text-[#EAF2FC] drop-shadow-[0_1px_6px_rgba(4,12,26,0.7)]">
            <span className="typo-num text-[#3DE8F0]">Ventara · CyL</span>
          </div>

          <div className="flex flex-col items-center justify-center my-auto text-center gap-4">
            <div
              data-anim-float
              className="relative rounded-[28px] flex items-center justify-center border border-white/70 px-8 py-4"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(255, 255, 255, 0.99) 0%, rgba(238, 247, 255, 0.95) 76%, rgba(208, 236, 255, 0.78) 100%)',
                boxShadow:
                  'inset 0 1px 2px rgba(255, 255, 255, 0.85), 0 14px 36px rgba(0, 194, 203, 0.30)',
              }}
            >
              <img
                src={IMAGES.logotipo}
                alt="Logotipo Ventara"
                referrerPolicy="no-referrer"
                className="w-[414px] h-[138px] object-contain select-none"
              />
            </div>

            <div
              data-anim-title
              className="typo-display-lg text-[#F4F7FB] drop-shadow-[0_2px_14px_rgba(4,12,26,0.75)]"
            >
              ¡Gracias!
            </div>

            <div
              data-anim-rule
              className="h-1 w-28 rounded-full bg-gradient-to-r from-[#00C2CB] via-[#9BE564] to-[#F2A541]"
            />

            <div
              data-anim-text
              className="typo-body font-medium text-[#F4F7FB] drop-shadow-[0_1px_8px_rgba(4,12,26,0.8)]"
            >
              Mantenimiento predictivo eólico · Castilla y León
            </div>
          </div>

          <div className="w-full border-t border-white/25 pt-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="typo-metric-sm text-[#3DE8F0] drop-shadow-[0_1px_8px_rgba(4,12,26,0.75)]">
                &lt; 45 min
              </div>
              <div className="typo-caption text-[#F4F7FB]/95 mt-0.5 drop-shadow-[0_1px_6px_rgba(4,12,26,0.7)]">
                Parada por unidad
              </div>
            </div>
            <div className="border-x border-white/25 px-2">
              <div className="typo-metric-sm text-[#9BE564] drop-shadow-[0_1px_8px_rgba(4,12,26,0.75)]">
                0
              </div>
              <div className="typo-caption text-[#F4F7FB]/95 mt-0.5 drop-shadow-[0_1px_6px_rgba(4,12,26,0.7)]">
                Trabajo en altura
              </div>
            </div>
            <div>
              <div className="typo-metric-sm text-[#F7B65E] drop-shadow-[0_1px_8px_rgba(4,12,26,0.75)]">
                9
              </div>
              <div className="typo-caption text-[#F4F7FB]/95 mt-0.5 drop-shadow-[0_1px_6px_rgba(4,12,26,0.7)]">
                Provincias de CyL
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>
    </div>
  );
};
