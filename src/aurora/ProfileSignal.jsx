import { useEffect, useRef } from 'react';

const marks = [
  ['01110','11011','11011','11111','11011','11011','11011'],
  ['11110','11011','11011','11110','11100','11010','11011'],
];

function paint(context) {
  const width = context.canvas.width;
  const height = context.canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const glow = context.createRadialGradient(cx, cy, 8, cx, cy, 224);
  glow.addColorStop(0, '#153e2b');
  glow.addColorStop(0.6, '#0a2119');
  glow.addColorStop(1, '#080e0c');
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  context.fillStyle = '#71ae9028';
  for (let x = 8; x < width; x += 12) {
    for (let y = 8; y < height; y += 12) {
      if ((x * 11 + y * 19) % 7 > 1) context.fillRect(x, y, 1, 1);
    }
  }

  context.strokeStyle = '#3e97744d';
  context.lineWidth = 1;
  for (const side of [-1, 1]) {
    for (let index = 0; index < 11; index++) {
      const y = cy - 65 + index * 13;
      const distance = 120 + (index % 4) * 13;
      const start = cx + side * 104;
      context.beginPath();
      context.moveTo(start, y + 0.5);
      context.lineTo(cx + side * distance, y + 0.5);
      context.lineTo(cx + side * (distance + 22), y + (index % 2 ? 22 : -22) + 0.5);
      context.lineTo(cx + side * (distance + 62), y + (index % 2 ? 22 : -22) + 0.5);
      context.stroke();
      context.fillStyle = index % 3 === 0 ? '#86d8ae' : '#427d65';
      context.fillRect(cx + side * (distance + 62) - 2, y + (index % 2 ? 22 : -22) - 1, 4, 4);
    }
  }

  context.strokeStyle = '#7edba393';
  context.strokeRect(cx - 103.5, cy - 79.5, 207, 159);
  context.strokeStyle = '#458367aa';
  context.strokeRect(cx - 94.5, cy - 70.5, 189, 141);
  context.fillStyle = '#06100be9';
  context.fillRect(cx - 89, cy - 65, 178, 130);

  const pixels = context.createLinearGradient(0, cy - 60, 0, cy + 64);
  pixels.addColorStop(0, '#effff4');
  pixels.addColorStop(0.55, '#aaffcf');
  pixels.addColorStop(1, '#4cae7b');
  context.fillStyle = pixels;
  context.shadowColor = '#61d797';
  context.shadowBlur = 12;
  marks.forEach((letter, index) => {
    letter.forEach((row, y) => {
      [...row].forEach((pixel, x) => {
        if (pixel === '1') context.fillRect(cx - 78 + index * 86 + x * 14, cy - 47 + y * 14, 12, 12);
      });
    });
  });
  context.shadowBlur = 0;
}

export default function ProfileSignal() {
  const ref = useRef(null);
  useEffect(() => {
    const context = ref.current?.getContext('2d');
    if (context) paint(context);
  }, []);
  return <div className="profile-signal" aria-hidden="true">
    <canvas ref={ref} width="580" height="300" />
  </div>;
}
