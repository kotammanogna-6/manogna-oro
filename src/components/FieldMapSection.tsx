import { useState } from 'react';
import {
  FIELD_FORMATIONS,
  FieldFormationId,
  FielderSpot,
} from '../data/cricketData';

function mirrorSideLabel(side: FielderSpot['side'], isLeftHanded: boolean): string {
  if (!isLeftHanded) return side;
  if (side === 'Off side') return 'Leg side';
  if (side === 'Leg side') return 'Off side';
  return side;
}

export function FieldMapSection() {
  const [formationId, setFormationId] = useState<FieldFormationId>('attacking');
  const [handedness, setHandedness] = useState<'right' | 'left'>('right');
  const [showLabels, setShowLabels] = useState(true);
  const [selectedSpotId, setSelectedSpotId] = useState<string>('p1');

  const formation =
    FIELD_FORMATIONS.find((f) => f.id === formationId) ?? FIELD_FORMATIONS[0];
  const activeSpot =
    formation.positions.find((p) => p.id === selectedSpotId) ??
    formation.positions[0];

  const isLeftHanded = handedness === 'left';

  const getCoords = (spot: FielderSpot) => ({
    x: isLeftHanded ? 600 - spot.x : spot.x,
    y: spot.y,
  });

  const handleFormationChange = (nextId: FieldFormationId) => {
    setFormationId(nextId);
    const nextFormation = FIELD_FORMATIONS.find((f) => f.id === nextId);
    if (nextFormation && !nextFormation.positions.some((p) => p.id === selectedSpotId)) {
      setSelectedSpotId(nextFormation.positions[0].id);
    }
  };

  return (
    <section
      id="field-map"
      className="py-20 md:py-28 bg-surface border-b border-rule scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-rule">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-3">
              02. Interactive Field Map
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-ink">
              Reading the geometry of eleven fielders
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center p-1 bg-canvas border border-rule">
              <button
                type="button"
                onClick={() => setHandedness('right')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  handedness === 'right'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                Right-Handed
              </button>
              <button
                type="button"
                onClick={() => setHandedness('left')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  handedness === 'left'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                Left-Handed
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowLabels((prev) => !prev)}
              aria-pressed={showLabels}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                showLabels
                  ? 'border-pavilion bg-pavilion text-white'
                  : 'border-rule bg-canvas text-ink hover:bg-surface-muted'
              }`}
            >
              {showLabels ? 'Hide Labels' : 'Show Labels'}
            </button>
          </div>
        </div>

        {/* Formation Preset Tabs */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-5 border-b border-rule">
          {FIELD_FORMATIONS.map((fmt) => {
            const isActive = fmt.id === formationId;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => handleFormationChange(fmt.id)}
                className={`text-sm font-medium pb-1.5 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-pavilion text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {fmt.name}
              </button>
            );
          })}
          <span className="ml-auto text-xs text-ink-muted hidden sm:inline">
            {formation.formatTag}
          </span>
        </div>

        {/* Interactive Diagram + Tactical Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* SVG Ground Canvas */}
          <div className="lg:col-span-7">
            <div className="relative bg-canvas border border-rule p-4 sm:p-6">
              <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
                <span>{isLeftHanded ? 'Leg side ←' : 'Off side ←'}</span>
                <span className="font-mono">Bowler delivers ↑</span>
                <span>{isLeftHanded ? '→ Off side' : '→ Leg side'}</span>
              </div>

              <svg
                viewBox="0 0 600 600"
                className="w-full max-w-[540px] mx-auto block select-none"
                role="img"
                aria-label={`Interactive cricket field diagram showing ${formation.name} formation`}
              >
                {/* Outer mowing stripes */}
                <defs>
                  <clipPath id="ground-oval-clip">
                    <ellipse cx="300" cy="300" rx="268" ry="256" />
                  </clipPath>
                </defs>

                {/* Outfield base */}
                <ellipse cx="300" cy="300" rx="268" ry="256" fill="#2A6E3F" />

                {/* Subtle turf stripes */}
                <g clipPath="url(#ground-oval-clip)" opacity="0.14">
                  <rect x="30" y="30" width="540" height="45" fill="#FFFFFF" />
                  <rect x="30" y="120" width="540" height="45" fill="#FFFFFF" />
                  <rect x="30" y="210" width="540" height="45" fill="#FFFFFF" />
                  <rect x="30" y="300" width="540" height="45" fill="#FFFFFF" />
                  <rect x="30" y="390" width="540" height="45" fill="#FFFFFF" />
                  <rect x="30" y="480" width="540" height="45" fill="#FFFFFF" />
                </g>

                {/* Boundary Rope */}
                <ellipse
                  cx="300"
                  cy="300"
                  rx="256"
                  ry="244"
                  fill="none"
                  stroke="#F6F4EF"
                  strokeWidth="2.5"
                />

                {/* 30-yard Fielding Circle */}
                <ellipse
                  cx="300"
                  cy="300"
                  rx="145"
                  ry="138"
                  fill="#317D49"
                  fillOpacity="0.45"
                  stroke="#F6F4EF"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />

                {/* Close-in 15-yard reference */}
                <circle
                  cx="300"
                  cy="262"
                  r="58"
                  fill="none"
                  stroke="#F6F4EF"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                {/* Central Pitch Strip */}
                <rect
                  x="284"
                  y="246"
                  width="32"
                  height="108"
                  rx="2"
                  fill="#DECFA8"
                  stroke="#C4B185"
                  strokeWidth="1"
                />

                {/* Crease lines */}
                <line x1="274" y1="262" x2="326" y2="262" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="274" y1="338" x2="326" y2="338" stroke="#FFFFFF" strokeWidth="1.5" />

                {/* Stumps */}
                <circle cx="295" cy="256" r="1.5" fill="#17201B" />
                <circle cx="300" cy="256" r="1.5" fill="#17201B" />
                <circle cx="305" cy="256" r="1.5" fill="#17201B" />
                <circle cx="295" cy="344" r="1.5" fill="#17201B" />
                <circle cx="300" cy="344" r="1.5" fill="#17201B" />
                <circle cx="305" cy="344" r="1.5" fill="#17201B" />

                {/* Bowler marker */}
                <g transform="translate(300, 366)">
                  <circle r="10" fill="#17201B" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text
                    y="3.5"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    B
                  </text>
                </g>

                {/* Batter indicator */}
                <g transform="translate(300, 266)">
                  <rect
                    x="-4"
                    y="-4"
                    width="8"
                    height="8"
                    fill="#8C2420"
                    transform="rotate(45)"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                </g>

                {/* Fielder Markers */}
                {formation.positions.map((spot) => {
                  const coords = getCoords(spot);
                  const isSelected = spot.id === activeSpot.id;
                  return (
                    <g
                      key={spot.id}
                      className="fielder-marker cursor-pointer"
                      style={{
                        transform: `translate(${coords.x}px, ${coords.y}px)`,
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${spot.label} (${mirrorSideLabel(spot.side, isLeftHanded)})`}
                      onClick={() => setSelectedSpotId(spot.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedSpotId(spot.id);
                        }
                      }}
                    >
                      {isSelected && (
                        <circle
                          r="20"
                          fill="#FFFFFF"
                          fillOpacity="0.22"
                          stroke="#FFFFFF"
                          strokeWidth="1.25"
                        />
                      )}
                      <circle
                        r="13.5"
                        fill={isSelected ? '#8C2420' : '#F6F4EF'}
                        stroke={isSelected ? '#FFFFFF' : '#17201B'}
                        strokeWidth={isSelected ? '2.2' : '1.5'}
                      />
                      <text
                        y="3.5"
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="600"
                        fill={isSelected ? '#FFFFFF' : '#17201B'}
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {spot.shortLabel}
                      </text>
                      {showLabels && (
                        <text
                          y={coords.y > 460 ? -20 : 25}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="600"
                          fill="#FFFFFF"
                          style={{
                            paintOrder: 'stroke',
                            stroke: 'rgba(20, 62, 34, 0.92)',
                            strokeWidth: '3px',
                            strokeLinejoin: 'round',
                          }}
                          fontFamily="DM Sans, sans-serif"
                        >
                          {spot.label}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-4 pt-3 border-t border-rule text-xs text-ink-muted">
                <span>Diamond: Striker</span>
                <span aria-hidden="true">·</span>
                <span>B: Bowler</span>
                <span aria-hidden="true">·</span>
                <span>Dashed line: 30-yard circle</span>
                <span aria-hidden="true">·</span>
                <span>10 outfielders + bowler = 11</span>
              </div>
            </div>
          </div>

          {/* Selected Position Inspector & Roster */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="pb-6 border-b border-rule">
              <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-2">
                Selected Formation · {formation.name}
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {formation.summary}
              </p>
            </div>

            <div className="pb-6 border-b border-rule">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted mb-2">
                <span className="font-mono text-seam font-medium">{activeSpot.shortLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeSpot.zone}</span>
                <span aria-hidden="true">·</span>
                <span>{mirrorSideLabel(activeSpot.side, isLeftHanded)}</span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-ink mb-3">
                {activeSpot.label}
              </h3>
              <p className="text-sm text-ink leading-relaxed mb-4">
                {activeSpot.description}
              </p>
              <p className="text-xs text-ink-secondary leading-relaxed">
                <span className="font-medium text-ink">Tactical purpose: </span>
                {activeSpot.tacticalUse}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-3">
                Positions in this Setup
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {formation.positions.map((spot) => {
                  const isActive = spot.id === activeSpot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedSpotId(spot.id)}
                      className={`flex items-center justify-between py-2 px-2.5 text-left text-sm transition-colors duration-150 border-b border-rule/60 cursor-pointer ${
                        isActive
                          ? 'bg-canvas text-ink font-medium'
                          : 'text-ink-secondary hover:text-ink hover:bg-canvas/60'
                      }`}
                    >
                      <span className="truncate">{spot.label}</span>
                      <span className="font-mono text-xs text-ink-muted ml-2 shrink-0">
                        {spot.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
