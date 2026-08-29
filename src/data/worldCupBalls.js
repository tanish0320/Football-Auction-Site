// Official FIFA World Cup Match Ball Dataset & Procedural Texture Mapping

export const worldCupBalls = [
  {
    year: 2022,
    name: 'Al Rihla',
    edition: 'QATAR 2022',
    description: 'Speedshell panel geometry with multi-color pearl gradient & golden accents.',
    renderTexture: (canvas, ctx) => {
      const w = canvas.width;
      const h = canvas.height;

      // Base Pearlescent White
      ctx.fillStyle = '#f6f8fb';
      ctx.fillRect(0, 0, w, h);

      // Micro leather grain texture
      ctx.fillStyle = 'rgba(0,0,0,0.02)';
      for (let i = 0; i < 100000; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
      }

      // Speedshell Triangle Panels (Vibrant Cyan, Ruby Red, Gold & Dark Blue)
      const colors = ['#0077ff', '#e6005c', '#ffb700', '#0a1931'];

      for (let x = 0; x < w; x += 320) {
        for (let y = 0; y < h; y += 240) {
          ctx.save();
          ctx.translate(x + 160, y + 120);

          // Triangle Speed Spears
          for (let k = 0; k < 3; k++) {
            ctx.rotate((k * 2 * Math.PI) / 3);
            ctx.fillStyle = colors[(k + Math.floor(x / 320)) % colors.length];
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(80, -30);
            ctx.lineTo(140, 0);
            ctx.lineTo(80, 30);
            ctx.closePath();
            ctx.fill();

            // Gold Seam Border
            ctx.strokeStyle = '#d4af37';
            ctx.lineWidth = 3;
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Al Rihla Gold Logo Stamp
      ctx.fillStyle = '#d4af37';
      ctx.font = 'bold 28px Oswald, sans-serif';
      ctx.fillText('AL RIHLA • FIFA WORLD CUP QATAR 2022', 150, 100);
      ctx.fillText('AL RIHLA • FIFA WORLD CUP QATAR 2022', 1150, 600);
    }
  },
  {
    year: 2018,
    name: 'Telstar 18',
    edition: 'RUSSIA 2018',
    description: 'Iconic pixelated digital black-and-white 6-panel design with metallic gold logos.',
    renderTexture: (canvas, ctx) => {
      const w = canvas.width;
      const h = canvas.height;

      // Base Pure White
      ctx.fillStyle = '#fafbfc';
      ctx.fillRect(0, 0, w, h);

      // Micro leather grain
      ctx.fillStyle = 'rgba(0,0,0,0.02)';
      for (let i = 0; i < 100000; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
      }

      // Digital Pixelated Black & Charcoal Panels
      ctx.fillStyle = '#11161b';
      const pixelSizes = [20, 30, 40, 25];

      for (let cx = 200; cx < w; cx += 500) {
        for (let cy = 150; cy < h; cy += 350) {
          // Render Pixel Grid Cluster
          for (let px = -120; px <= 120; px += 30) {
            for (let py = -80; py <= 80; py += 30) {
              if (Math.abs(px) + Math.abs(py) < 160) {
                const s = pixelSizes[Math.floor(Math.random() * pixelSizes.length)];
                ctx.fillStyle = Math.random() > 0.3 ? '#141a21' : '#323c46';
                ctx.fillRect(cx + px, cy + py, s, s);
              }
            }
          }
        }
      }

      // Metallic Gold Telstar 18 Stamp
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 30px Oswald, sans-serif';
      ctx.fillText('adidas TELSTAR 18 • RUSSIA 2018', 250, 200);
      ctx.fillText('adidas TELSTAR 18 • RUSSIA 2018', 1250, 700);
    }
  },
  {
    year: 2014,
    name: 'Brazuca',
    edition: 'BRAZIL 2014',
    description: 'Interlocking 6-ribbon panel geometry with blue, green, and orange Brazilian waves.',
    renderTexture: (canvas, ctx) => {
      const w = canvas.width;
      const h = canvas.height;

      // Base White
      ctx.fillStyle = '#f5f7fa';
      ctx.fillRect(0, 0, w, h);

      // Micro texture
      ctx.fillStyle = 'rgba(0,0,0,0.02)';
      for (let i = 0; i < 100000; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
      }

      // 6 Interlocking Curved Ribbons (Vibrant Blue, Green & Orange)
      const colors = ['#0055ff', '#00b33c', '#ff6600'];

      for (let x = 0; x < w; x += 400) {
        ctx.beginPath();
        ctx.lineWidth = 45;
        ctx.strokeStyle = colors[Math.floor(x / 400) % colors.length];
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 200, h * 0.3, x - 200, h * 0.7, x + 200, h);
        ctx.stroke();

        // Inner Black Seam Border
        ctx.beginPath();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#101418';
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 200, h * 0.3, x - 200, h * 0.7, x + 200, h);
        ctx.stroke();
      }

      // Brazuca Stamp
      ctx.fillStyle = '#101418';
      ctx.font = 'bold 28px Oswald, sans-serif';
      ctx.fillText('brazuca • FIFA WORLD CUP BRAZIL 2014', 200, 150);
      ctx.fillText('brazuca • FIFA WORLD CUP BRAZIL 2014', 1200, 650);
    }
  },
  {
    year: 2010,
    name: 'Jabulani',
    edition: 'SOUTH AFRICA 2010',
    description: 'Iconic 8-panel triangular star pattern with 11 African triband colors.',
    renderTexture: (canvas, ctx) => {
      const w = canvas.width;
      const h = canvas.height;

      // Base Pearl White
      ctx.fillStyle = '#f8f9fc';
      ctx.fillRect(0, 0, w, h);

      // Micro texture
      ctx.fillStyle = 'rgba(0,0,0,0.02)';
      for (let i = 0; i < 100000; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
      }

      // Triangular 11-Color Star Panels
      const colors = ['#e60000', '#009933', '#ffcc00', '#0033cc', '#ff6600', '#11161b'];

      for (let cx = 250; cx < w; cx += 450) {
        for (let cy = 200; cy < h; cy += 400) {
          for (let ring = 90; ring >= 30; ring -= 20) {
            ctx.fillStyle = colors[Math.floor(ring / 20) % colors.length];
            ctx.beginPath();
            ctx.arc(cx, cy, ring, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#d4af37'; // Gold border
            ctx.lineWidth = 3;
            ctx.stroke();
          }
        }
      }

      // Jabulani Stamp
      ctx.fillStyle = '#d4af37';
      ctx.font = 'bold 28px Oswald, sans-serif';
      ctx.fillText('adidas JABULANI • SOUTH AFRICA 2010', 180, 120);
      ctx.fillText('adidas JABULANI • SOUTH AFRICA 2010', 1180, 620);
    }
  },
  {
    year: 2026,
    name: 'Trionda',
    edition: 'NORTH AMERICA 2026',
    description: 'Modern 3-wave aerodynamic panel flow with metallic teal, red & gold ribbons.',
    renderTexture: (canvas, ctx) => {
      const w = canvas.width;
      const h = canvas.height;

      // Clean White
      ctx.fillStyle = '#f4f7fb';
      ctx.fillRect(0, 0, w, h);

      // Micro texture
      ctx.fillStyle = 'rgba(0,0,0,0.02)';
      for (let i = 0; i < 100000; i++) {
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2);
      }

      // 3 Aerodynamic Wavy Bands (Red, Teal, Gold)
      const colors = ['#e62e00', '#00b399', '#d4af37'];

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.lineWidth = 35;
        ctx.strokeStyle = colors[i];
        ctx.moveTo(0, 150 + i * 200);
        ctx.bezierCurveTo(w * 0.3, 50 + i * 150, w * 0.7, 450 + i * 150, w, 200 + i * 200);
        ctx.stroke();
      }

      // Dark Seam Accents
      ctx.strokeStyle = '#121820';
      ctx.lineWidth = 4;
      for (let x = 0; x < w; x += 300) {
        ctx.beginPath();
        ctx.arc(x, h / 2, 110, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Trionda 2026 Stamp
      ctx.fillStyle = '#121820';
      ctx.font = 'bold 28px Oswald, sans-serif';
      ctx.fillText('TRIONDA • FIFA WORLD CUP 2026', 220, 130);
      ctx.fillText('TRIONDA • FIFA WORLD CUP 2026', 1220, 630);
    }
  }
];
