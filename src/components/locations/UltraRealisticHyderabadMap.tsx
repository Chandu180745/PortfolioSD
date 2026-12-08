import React, { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LandmarkPin {
  id: string;
  name: string;
  corridor: string;
  note: string;
  x: number; // % from left (0-100)
  y: number; // % from top (0-100)
}

const HYDERABAD_LANDMARKS: LandmarkPin[] = [
  {
    id: 'kompally',
    name: 'Kompally',
    corridor: 'North Corridor',
    note: 'Villa enclaves, gated communities & NH-44 access',
    x: 53,
    y: 15,
  },
  {
    id: 'suchitra',
    name: 'Suchitra',
    corridor: 'North Corridor',
    note: 'Independent homes & northern residential belt',
    x: 55,
    y: 24,
  },
  {
    id: 'miyapur',
    name: 'Miyapur',
    corridor: 'West Corridor',
    note: 'NH-65 metro terminus & residential developments',
    x: 21,
    y: 27,
  },
  {
    id: 'kukatpally',
    name: 'Kukatpally',
    corridor: 'West Corridor',
    note: 'Mixed-use apartments & urban retail corridors',
    x: 32,
    y: 31,
  },
  {
    id: 'kondapur',
    name: 'Kondapur',
    corridor: 'West Corridor',
    note: 'High-density apartments & commercial streets',
    x: 25,
    y: 38,
  },
  {
    id: 'secunderabad',
    name: 'Secunderabad',
    corridor: 'Central-North Core',
    note: 'Established residences & institutional corridors',
    x: 65,
    y: 36,
  },
  {
    id: 'begumpet',
    name: 'Begumpet',
    corridor: 'Central Core',
    note: 'Legacy commercial buildings & central residences',
    x: 56,
    y: 40,
  },
  {
    id: 'ameerpet',
    name: 'Ameerpet',
    corridor: 'Central Core',
    note: 'Central commercial complexes & transit hub',
    x: 50,
    y: 45,
  },
  {
    id: 'hitec-city',
    name: 'HITEC City',
    corridor: 'West Corridor',
    note: 'IT campuses, office spaces & executive residences',
    x: 30,
    y: 45,
  },
  {
    id: 'madhapur',
    name: 'Madhapur',
    corridor: 'West Corridor',
    note: 'Commercial offices, showrooms & apartments',
    x: 34,
    y: 48,
  },
  {
    id: 'gachibowli',
    name: 'Gachibowli',
    corridor: 'West Corridor',
    note: 'Corporate residences, villas & office towers',
    x: 21,
    y: 52,
  },
  {
    id: 'jubilee-hills',
    name: 'Jubilee Hills',
    corridor: 'Central Core',
    note: 'Independent villas & boutique commercial spaces',
    x: 40,
    y: 51,
  },
  {
    id: 'banjara-hills',
    name: 'Banjara Hills',
    corridor: 'Central Core',
    note: 'Established homes, apartments & retail',
    x: 48,
    y: 53,
  },
  {
    id: 'uppal',
    name: 'Uppal',
    corridor: 'East Corridor',
    note: 'NH-163 industrial & eastern residential belt',
    x: 80,
    y: 49,
  },
  {
    id: 'financial-district',
    name: 'Financial District',
    corridor: 'West Corridor',
    note: 'Grade-A commercial towers & high-rise housing',
    x: 14,
    y: 57,
  },
  {
    id: 'manikonda',
    name: 'Manikonda',
    corridor: 'West Corridor',
    note: 'Residential apartments & independent houses',
    x: 26,
    y: 59,
  },
  {
    id: 'nagole',
    name: 'Nagole',
    corridor: 'East Corridor',
    note: 'Metro-linked residential layouts & retail',
    x: 81,
    y: 58,
  },
  {
    id: 'kokapet',
    name: 'Kokapet',
    corridor: 'West Corridor',
    note: 'Luxury villas, high-rises & ORR growth zone',
    x: 11,
    y: 63,
  },
  {
    id: 'narsingi',
    name: 'Narsingi',
    corridor: 'West Corridor',
    note: 'Gated villas & residential towers near ORR',
    x: 18,
    y: 67,
  },
  {
    id: 'lb-nagar',
    name: 'LB Nagar',
    corridor: 'East Corridor',
    note: 'South-east commercial gateway & housing',
    x: 74,
    y: 66,
  },
  {
    id: 'attapur',
    name: 'Attapur',
    corridor: 'South Corridor',
    note: 'PVNR Expressway residential & retail corridor',
    x: 36,
    y: 68,
  },
  {
    id: 'rajendranagar',
    name: 'Rajendranagar',
    corridor: 'South Corridor',
    note: 'Gated communities, villas & plotted land',
    x: 37,
    y: 77,
  },
  {
    id: 'shamshabad',
    name: 'Shamshabad',
    corridor: 'South Corridor',
    note: 'RGIA zone warehouses, industrial & plotted land',
    x: 43,
    y: 88,
  },
];

export const UltraRealisticHyderabadMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkPin>(
    HYDERABAD_LANDMARKS.find((l) => l.id === 'jubilee-hills') ?? HYDERABAD_LANDMARKS[0]
  );
  const [pressedPoint, setPressedPoint] = useState<{ x: number; y: number } | null>(null);

  const handleMapPress = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    let nearest = HYDERABAD_LANDMARKS[0];
    let minDist = Number.POSITIVE_INFINITY;

    for (const pin of HYDERABAD_LANDMARKS) {
      const dx = pin.x - clickX;
      const dy = pin.y - clickY;
      const d = dx * dx + dy * dy;
      if (d < minDist) {
        minDist = d;
        nearest = pin;
      }
    }

    setSelectedLandmark(nearest);
    setPressedPoint({ x: clickX, y: clickY });
  };

  return (
    <div className="space-y-3">
      {/* Interactive Cartographic Canvas */}
      <div
        ref={containerRef}
        onClick={handleMapPress}
        role="region"
        aria-label="Interactive Hyderabad Map — press anywhere or tap red landmark marks to inspect area names"
        className="relative aspect-[4/3] w-full cursor-crosshair overflow-hidden border border-[#265E50] bg-[#0A1510] select-none sm:aspect-[16/10]"
      >
        <svg
          viewBox="0 0 1000 720"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hyd-terrain-bg" cx="46%" cy="48%" r="68%">
              <stop offset="0%" stopColor="#162A21" />
              <stop offset="55%" stopColor="#0E1C16" />
              <stop offset="100%" stopColor="#07100C" />
            </radialGradient>
            <linearGradient id="hyd-water" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1A4B5C" />
              <stop offset="100%" stopColor="#0E303D" />
            </linearGradient>
            <filter id="hyd-soft-glow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base Topographic Terrain */}
          <rect x="0" y="0" width="1000" height="720" fill="url(#hyd-terrain-bg)" />

          {/* Subtle Urban Block Texture / District Shading */}
          <path
            d="M 140 240 Q 450 180, 740 250 Q 840 380, 760 520 Q 470 590, 190 500 Q 110 380, 140 240 Z"
            fill="#193328"
            fillOpacity="0.45"
          />

          {/* Deccan Ridge Contour Lines (Jubilee / Banjara Hills Elevation & Golconda Ridge) */}
          <path
            d="M 320 340 Q 420 295, 515 355 Q 535 425, 425 450 Q 335 430, 320 340 Z"
            fill="none"
            stroke="#265E50"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <path
            d="M 355 355 Q 425 325, 485 365 Q 495 405, 425 420 Q 365 405, 355 355 Z"
            fill="none"
            stroke="#265E50"
            strokeOpacity="0.42"
            strokeWidth="0.9"
          />

          {/* KBR National Park & Urban Green Reserves */}
          <path
            d="M 388 352 Q 418 338, 438 356 Q 434 384, 405 388 Q 382 374, 388 352 Z"
            fill="#1D4A35"
            fillOpacity="0.85"
            stroke="#347D61"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          <path
            d="M 255 282 Q 282 272, 294 290 Q 282 308, 258 302 Z"
            fill="#1B4431"
            fillOpacity="0.7"
          />

          {/* Real Water Bodies: Osman Sagar (Gandipet), Himayat Sagar, Hussain Sagar, Durgam Cheruvu */}
          {/* Osman Sagar (West-SW) */}
          <path
            d="M 48 455 Q 88 432, 134 452 Q 160 482, 132 518 Q 84 526, 54 495 Q 36 472, 48 455 Z"
            fill="url(#hyd-water)"
            stroke="#3B8299"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Himayat Sagar (SW-South) */}
          <path
            d="M 162 538 Q 204 516, 252 544 Q 268 584, 226 604 Q 176 598, 162 566 Z"
            fill="url(#hyd-water)"
            stroke="#3B8299"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          {/* Hussain Sagar Lake (Iconic Central Heart Lake) */}
          <path
            d="M 526 292 Q 558 282, 574 304 Q 586 332, 560 352 Q 530 358, 514 334 Q 508 306, 526 292 Z"
            fill="url(#hyd-water)"
            stroke="#4CA2BD"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            filter="url(#hyd-soft-glow)"
          />
          {/* Durgam Cheruvu (Madhapur / Jubilee Hills Edge) */}
          <path
            d="M 326 322 Q 346 316, 354 334 Q 344 352, 326 346 Q 316 334, 326 322 Z"
            fill="url(#hyd-water)"
            stroke="#3B8299"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
          {/* Fox Sagar (Kompally North) */}
          <path
            d="M 505 130 Q 528 122, 542 138 Q 532 154, 508 150 Z"
            fill="url(#hyd-water)"
            stroke="#3B8299"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          {/* Mir Alam Tank (South) */}
          <path
            d="M 412 486 Q 436 478, 448 498 Q 434 516, 412 508 Z"
            fill="url(#hyd-water)"
            stroke="#3B8299"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          {/* Saroornagar Lake (East) */}
          <path
            d="M 690 456 Q 714 448, 722 468 Q 708 484, 688 476 Z"
            fill="url(#hyd-water)"
            stroke="#3B8299"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />

          {/* Musi River Winding W -> Central -> E */}
          <path
            d="M 135 504 Q 250 478, 355 466 Q 465 456, 560 442 Q 675 426, 795 408 Q 905 406, 995 432"
            fill="none"
            stroke="#1C576B"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M 135 504 Q 250 478, 355 466 Q 465 456, 560 442 Q 675 426, 795 408 Q 905 406, 995 432"
            fill="none"
            stroke="#3E8DA8"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Secondary City Arterial Grid (Banjara, HITEC, Secunderabad, Uppal) */}
          <g stroke="#2B5947" strokeWidth="1.4" strokeOpacity="0.6" fill="none">
            <path d="M 210 375 L 405 368 L 560 288" />
            <path d="M 300 325 L 340 345 L 480 382 L 575 352" />
            <path d="M 140 410 L 260 425 L 415 445" />
            <path d="M 645 258 L 690 365 L 795 355" />
            <path d="M 580 352 L 695 440 L 745 475" />
          </g>

          {/* Major Highways (NH-44, NH-65, NH-163, PVNR Expressway) */}
          <g stroke="#397761" strokeWidth="2.8" strokeOpacity="0.75" fill="none">
            {/* NH-44 North-South: Kompally -> Begumpet -> Airport */}
            <path d="M 525 20 L 548 175 L 562 288 L 538 415 L 450 560 L 430 695" />
            {/* NH-65 Mumbai-Vijayawada Hwy: Miyapur -> Kukatpally -> Ameerpet -> LB Nagar */}
            <path d="M 120 140 L 210 195 L 320 225 L 500 324 L 580 385 L 740 475 L 970 560" />
            {/* IT Expressway & Old Mumbai Hwy: Kokapet -> Gachibowli -> HITEC -> Jubilee Hills */}
            <path d="M 105 455 L 145 412 L 210 375 L 300 324 L 402 368 L 480 382" />
            {/* Warangal Highway NH-163: Secunderabad -> Uppal -> Ghatkesar */}
            <path d="M 650 260 L 800 352 L 985 280" />
            {/* PVNR Elevated Expressway: Mehdipatnam -> Attapur -> RGIA */}
            <path d="M 412 430 L 360 490 L 372 555 L 430 635" />
          </g>

          {/* Nehru Outer Ring Road (158km Orbital Expressway Casing + Core) */}
          <path
            d="M 165 110 C 375 35, 650 40, 825 140 C 950 225, 955 460, 845 570 C 690 678, 345 695, 190 595 C 72 512, 48 250, 165 110 Z"
            fill="none"
            stroke="#173F35"
            strokeWidth="8"
            strokeOpacity="0.85"
          />
          <path
            d="M 165 110 C 375 35, 650 40, 825 140 C 950 225, 955 460, 845 570 C 690 678, 345 695, 190 595 C 72 512, 48 250, 165 110 Z"
            fill="none"
            stroke="#4EA888"
            strokeWidth="2.2"
            strokeOpacity="0.72"
          />

          {/* Subtle Cartographic Labels */}
          <g
            fontFamily="monospace"
            fontSize="12"
            fontWeight="600"
            letterSpacing="2"
            fill="#8BBFB0"
            opacity="0.75"
          >
            <text x="590" y="316">HUSSAIN SAGAR</text>
            <text x="58" y="478" fontSize="10">OSMAN SAGAR</text>
            <text x="172" y="578" fontSize="10">HIMAYAT SAGAR</text>
            <text x="615" y="450" fontSize="11">MUSI RIVER</text>
            <text x="772" y="138" fontSize="11">NEHRU ORR</text>
            <text x="728" y="618" fontSize="11">NEHRU ORR</text>
            <text x="480" y="656" fontSize="11">RGIA SHAMSHABAD</text>
          </g>
        </svg>

        {/* Pressed Crosshair Pulse Anywhere on Map */}
        {pressedPoint && (
          <span
            aria-hidden="true"
            style={{ left: `${pressedPoint.x}%`, top: `${pressedPoint.y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className="block h-5 w-5 animate-ping rounded-full border border-[#EF4444]/80" />
          </span>
        )}

        {/* Red Landmark Area Pins */}
        {HYDERABAD_LANDMARKS.map((pin) => {
          const isSelected = selectedLandmark.id === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedLandmark(pin);
                setPressedPoint({ x: pin.x, y: pin.y });
              }}
              aria-label={`${pin.name} (${pin.corridor})`}
              aria-pressed={isSelected}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              className={cn(
                'group absolute z-10 -translate-x-1/2 -translate-y-1/2 p-1.5 focus:outline-none',
                isSelected ? 'z-20' : 'hover:z-20'
              )}
            >
              {isSelected && (
                <span className="pointer-events-none absolute inset-0 -m-1 animate-ping rounded-full bg-[#EF4444]/40" />
              )}

              {/* Red Landmark Dot */}
              <span
                className={cn(
                  'relative flex items-center justify-center rounded-full border border-[#FFFFFF] bg-[#DC2626] shadow-[0_2px_8px_rgba(0,0,0,0.65)] transition-transform duration-200',
                  isSelected
                    ? 'h-4 w-4 scale-115 ring-2 ring-[#EF4444]/50'
                    : 'h-3 w-3 group-hover:scale-125'
                )}
              >
                <span className="h-1 w-1 rounded-full bg-[#FFFFFF]" />
              </span>

              {/* Floating Pin Tooltip on Active Landmark */}
              {isSelected && (
                <span className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 border border-[#265E50] bg-[#081511]/95 px-2 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider whitespace-nowrap text-[#FFFFFF] shadow-lg">
                  {pin.name}
                </span>
              )}
            </button>
          );
        })}

        {/* Floating Active Area Pill (Top Left of Map) */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex items-center gap-2 border border-[#265E50] bg-[#081511]/90 px-2.5 py-1 text-[10px] text-[#FFFFFF] backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
          <span className="font-mono-tech tracking-wider uppercase">{selectedLandmark.name}</span>
        </div>
      </div>

      {/* Minimal Active Area Readout Bar Below Map */}
      <div className="flex flex-wrap items-center justify-between gap-2 border border-[#265E50] bg-[#081511] px-4 py-3 text-xs text-[#FFFFFF]">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-[#EF4444]" />
          <div>
            <span className="font-display text-base font-medium text-[#FFFFFF]">
              {selectedLandmark.name}
            </span>
            <span className="mx-2 text-[#265E50]">|</span>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C2D6CD] uppercase">
              {selectedLandmark.corridor}
            </span>
          </div>
        </div>
        <p className="text-xs text-[#C2D6CD]">{selectedLandmark.note}</p>
      </div>
    </div>
  );
};
