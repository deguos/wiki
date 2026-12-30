import { useId } from 'react';

interface DeguLogoProps {
  className?: string;
  monochrome?: boolean;
}

const FACETS = [
  { rotate: 0, outer: '#1D62DD', inner: '#164EBB' },
  { rotate: 45, outer: '#17B6ED', inner: '#1297D3' },
  { rotate: 90, outer: '#36D6C7', inner: '#2BB9B2' },
  { rotate: 135, outer: '#2EC97E', inner: '#28AA6D' },
  { rotate: 180, outer: '#9CD85E', inner: '#84BE4F' },
  { rotate: 225, outer: '#FCC94E', inner: '#F3AE3E' },
  { rotate: 270, outer: '#FC825F', inner: '#EF6351' },
  { rotate: 315, outer: '#E42A6F', inner: '#C91A5E' },
];

export function DeguLogo({ className = 'w-9 h-9', monochrome = false }: DeguLogoProps) {
  const uid = useId();
  const outerId = `${uid}-outer-facet`;
  const innerId = `${uid}-inner-facet`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 1000"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <polygon
          id={outerId}
          points="-145.90,-260.64 -43.46,-299.71 43.46,-299.71 128.52,-151.27 114.84,-78.03 92.38,-141.50 20.12,-260.16"
        />
        <polygon
          id={innerId}
          points="-145.90,-260.64 20.12,-260.16 92.38,-141.50 114.84,-78.03 65.04,-123.93 0.00,-220.61"
        />
      </defs>
      <g transform="translate(500, 500)">
        {FACETS.map(({ rotate, outer, inner }) => (
          <g key={rotate} transform={rotate === 0 ? undefined : `rotate(${rotate})`}>
            <use href={`#${outerId}`} fill={monochrome ? 'currentColor' : outer} />
            <use
              href={`#${innerId}`}
              fill={monochrome ? 'currentColor' : inner}
              fillOpacity={monochrome ? 0.65 : undefined}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
