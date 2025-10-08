import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: '#008080',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#EBF4F4',
          borderRadius: '8px',
          fontWeight: 800,
          fontFamily: 'Inter',
        }}
      >
        EL
      </div>
    ),
    {
      ...size,
    }
  );
}
