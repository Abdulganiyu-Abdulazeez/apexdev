import { ImageResponse } from 'next/og';
import { site } from '@/data/work';

export const alt = `${site.fullName.join(' ')}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const dots = Array.from({ length: 22 * 9 }, (_, i) => i);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 72,
          background: '#0D1719',
          color: '#ECE8DF',
          position: 'relative',
        }}
      >
        <div style={{ position: 'absolute', top: 60, right: 60, display: 'flex', flexWrap: 'wrap', width: 440, gap: 14 }}>
          {dots.map((i) => (
            <div
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                background: '#ECE8DF',
                opacity: 0.12 + 0.5 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11)),
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 0.9, letterSpacing: -3, display: 'flex', flexDirection: 'column' }}>
          <span>{site.fullName[0]}</span>
          <span>{site.fullName[1]}</span>
        </div>
        <div style={{ fontSize: 34, marginTop: 36, color: '#8FA09C' }}>Frontend and full-stack engineer in Lagos</div>
      </div>
    ),
    size,
  );
}
