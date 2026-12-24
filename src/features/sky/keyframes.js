// Warna langit & laut Klandasan per jam (WITA). Nilai di antaranya diinterpolasi.
// daylight: 0 = malam, 1 = siang; dipakai untuk mewarnai atap, pohon, kapal, dan lampu.

export const SKY_KEYFRAMES = [
  { hour: 0, top: '#07142b', horizon: '#14364f', seaFar: '#0f2f46', seaNear: '#071b2a', daylight: 0 },
  { hour: 4.8, top: '#07142b', horizon: '#14364f', seaFar: '#0f2f46', seaNear: '#071b2a', daylight: 0 },
  { hour: 5.8, top: '#2f4c7a', horizon: '#eda287', seaFar: '#8a8ea4', seaNear: '#1b4760', daylight: 0.4 },
  { hour: 7, top: '#86c0dc', horizon: '#fbe6cd', seaFar: '#6fb9c8', seaNear: '#1f7088', daylight: 0.85 },
  { hour: 10, top: '#6cc0e0', horizon: '#e2f3f5', seaFar: '#3da6bf', seaNear: '#146d87', daylight: 1 },
  { hour: 15, top: '#74c2df', horizon: '#eaf4f0', seaFar: '#42a5bc', seaNear: '#166c85', daylight: 1 },
  { hour: 17, top: '#8fc3d9', horizon: '#fddcaa', seaFar: '#6fa9b2', seaNear: '#1c6076', daylight: 0.85 },
  { hour: 18, top: '#3d4e86', horizon: '#f8925f', seaFar: '#b98482', seaNear: '#234e68', daylight: 0.45 },
  { hour: 18.6, top: '#222f61', horizon: '#d2686a', seaFar: '#75607f', seaNear: '#173a55', daylight: 0.2 },
  { hour: 19.4, top: '#0d1d40', horizon: '#33476f', seaFar: '#1d3b59', seaNear: '#0a2538', daylight: 0.03 },
  { hour: 20.5, top: '#07142b', horizon: '#14364f', seaFar: '#0f2f46', seaNear: '#071b2a', daylight: 0 },
  { hour: 24, top: '#07142b', horizon: '#14364f', seaFar: '#0f2f46', seaNear: '#071b2a', daylight: 0 },
]
