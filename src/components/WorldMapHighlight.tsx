import { useMemo } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';
import type { CountryInfo } from '../data/countries';

interface WorldMapHighlightProps {
  country: CountryInfo;
}

const WIDTH = 800;
const HEIGHT = 420;

export function WorldMapHighlight({ country }: WorldMapHighlightProps) {
  const countries = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    return feature(topology, topology.objects.countries).features;
  }, []);

  const projection = useMemo(() => {
    return geoNaturalEarth1()
      .scale(155)
      .translate([WIDTH / 2, HEIGHT / 2 + 15]);
  }, []);

  const pathGenerator = useMemo(() => geoPath().projection(projection), [projection]);

  const pinPosition = projection(country.coordinates);

  // Calculate a zoom transform centered on the target country (1.5x closer than 2.1)
  const zoomTransform = useMemo(() => {
    if (!pinPosition) return 'translate(0, 0) scale(1)';
    const [px, py] = pinPosition;
    const scale = 3.2;
    const tx = WIDTH / 2 - px * scale;
    const ty = HEIGHT / 2 - py * scale;
    // Clamp translation so the map doesn't drift out of view
    const clampedTx = Math.max(-WIDTH * (scale - 1), Math.min(0, tx));
    const clampedTy = Math.max(-HEIGHT * (scale - 1), Math.min(0, ty));
    return `translate(${clampedTx.toFixed(1)}px, ${clampedTy.toFixed(1)}px) scale(${scale})`;
  }, [pinPosition]);

  return (
    <div className="map-wrapper">
      <div className="map-header">
        <span className="map-badge">📍 세계 지도 위치</span>
        <span className="map-country-tag">
          {country.nameKo} ({country.continentKo})
        </span>
      </div>
      <div className="map-viewport">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          className="world-map-svg"
          role="img"
          aria-label={`${country.nameKo} 세계 지도 위치`}
        >
          <rect width={WIDTH} height={HEIGHT} fill="#e8f4fd" rx={12} />
          <g
            style={{
              transform: zoomTransform,
              transformOrigin: '0 0',
              transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {countries.map((geo, idx) => {
              const geoId = String(geo.id ?? idx).padStart(3, '0');
              const isTarget = geoId === country.numericId;
              const d = pathGenerator(geo) || '';
              return (
                <path
                  key={geo.id ?? idx}
                  d={d}
                  fill={isTarget ? '#ff4d6d' : '#cbd5e1'}
                  stroke={isTarget ? '#991b1b' : '#ffffff'}
                  strokeWidth={isTarget ? 0.65 : 0.3}
                  className={isTarget ? 'target-country-path' : undefined}
                />
              );
            })}

            {pinPosition && (
              <g transform={`translate(${pinPosition[0]}, ${pinPosition[1]})`}>
                <circle r={7} fill="rgba(255, 77, 109, 0.3)" className="pin-pulse" />
                <circle r={3} fill="#ff1e4d" stroke="#ffffff" strokeWidth={1} />
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
}
