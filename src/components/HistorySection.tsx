import { useState } from 'react';
import { HISTORICAL_ERAS, ICONIC_GROUNDS, IMAGES } from '../data/cricketData';
import { ResilientImage } from './ResilientImage';

export function HistorySection() {
  const [activeEraId, setActiveEraId] = useState(HISTORICAL_ERAS[1].id);
  const [activeGroundId, setActiveGroundId] = useState(ICONIC_GROUNDS[0].id);

  const activeEra =
    HISTORICAL_ERAS.find((era) => era.id === activeEraId) ?? HISTORICAL_ERAS[0];
  const activeGround =
    ICONIC_GROUNDS.find((ground) => ground.id === activeGroundId) ?? ICONIC_GROUNDS[0];

  return (
    <section id="history" className="py-20 md:py-28 border-b border-rule scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Eras Timeline */}
        <div className="max-w-2xl pb-10">
          <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-3">
            03. History &amp; Grounds
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-ink">
            Nearly three centuries of evolving laws and cathedrals
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-rule">
          <div className="lg:col-span-5 flex flex-col divide-y divide-rule border-t border-b border-rule">
            {HISTORICAL_ERAS.map((era, index) => {
              const isActive = era.id === activeEraId;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setActiveEraId(era.id)}
                  className={`py-4 px-3 text-left transition-colors duration-150 flex items-baseline justify-between gap-4 cursor-pointer ${
                    isActive ? 'bg-surface' : 'hover:bg-surface/60'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-ink-muted block mb-0.5 tabular-nums">
                      {String(index + 1).padStart(2, '0')} · {era.range}
                    </span>
                    <span
                      className={`font-serif text-lg block ${
                        isActive ? 'text-ink font-medium' : 'text-ink-secondary'
                      }`}
                    >
                      {era.title}
                    </span>
                  </div>
                  <span
                    className={`text-xs shrink-0 ${
                      isActive ? 'text-pavilion font-medium' : 'text-ink-muted'
                    }`}
                  >
                    {isActive ? 'Selected' : 'Read'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="font-mono text-xs text-seam mb-2 tabular-nums">
              {activeEra.range}
            </p>
            <h3 className="font-serif text-2xl md:text-3xl font-medium text-ink mb-4">
              {activeEra.headline}
            </h3>
            <p className="text-base text-ink-secondary leading-relaxed max-w-[65ch] mb-8">
              {activeEra.narrative}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-rule">
              <div>
                <dt className="text-xs text-ink-muted mb-1">Defining shift</dt>
                <dd className="text-sm font-medium text-ink">{activeEra.turningPoint}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted mb-1">Landmark milestone</dt>
                <dd className="text-sm font-medium text-ink">{activeEra.landmarkEvent}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Iconic Grounds Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-16 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <ResilientImage
              src={IMAGES.historicGround}
              alt="Architectural view across a classic circular cricket ground toward a brick Victorian pavilion"
              aspectClass="aspect-[16/9]"
              fallbackTitle="Historic Cricket Pavilion"
              className="border border-rule"
            />
            <p className="mt-3 font-serif italic text-xs text-ink-muted">
              Fig. 5 — The oval symmetry and classical pavilion architecture of heritage Test venues.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-3">
                Notable Grounds
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-2 pb-5 border-b border-rule">
                {ICONIC_GROUNDS.map((ground) => {
                  const isActive = ground.id === activeGroundId;
                  return (
                    <button
                      key={ground.id}
                      type="button"
                      onClick={() => setActiveGroundId(ground.id)}
                      className={`text-sm pb-1 border-b transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'border-pavilion text-ink font-medium'
                          : 'border-transparent text-ink-muted hover:text-ink'
                      }`}
                    >
                      {ground.city}
                    </button>
                  );
                })}
              </div>

              <div className="pt-6">
                <p className="text-xs text-ink-muted mb-1">
                  {activeGround.city}, {activeGround.country}
                </p>
                <h3 className="font-serif text-2xl font-medium text-ink mb-3">
                  {activeGround.name}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mb-6">
                  {activeGround.description}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-6 pt-5 border-t border-rule">
              <div>
                <dt className="text-xs text-ink-muted mb-1">Established</dt>
                <dd className="font-mono text-lg font-medium text-ink tabular-nums">
                  {activeGround.established}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted mb-1">Capacity</dt>
                <dd className="font-mono text-lg font-medium text-ink tabular-nums">
                  {activeGround.capacity}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-ink-muted mb-1">Playing character</dt>
                <dd className="text-sm text-ink">{activeGround.signatureTrait}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
