import os

os.makedirs("public/assets", exist_ok=True)

# Generate 5 placeholder SVG/images with luxury dark & gold framing
svg_template = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="bgGrad{id}" cx="50%" cy="45%" r="60%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="60%" stop-color="#0b0f17"/>
      <stop offset="100%" stop-color="#030712"/>
    </radialGradient>
    <linearGradient id="goldGrad{id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="40%" stop-color="#eab308"/>
      <stop offset="80%" stop-color="#ca8a04"/>
      <stop offset="100%" stop-color="#854d0e"/>
    </linearGradient>
    <linearGradient id="borderGrad{id}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#eab308" stop-opacity="0.6"/>
      <stop offset="50%" stop-color="#3b82f6" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#ca8a04" stop-opacity="0.5"/>
    </linearGradient>
    <filter id="glow{id}" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="25" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <rect width="800" height="1000" fill="url(#bgGrad{id})"/>
  
  <!-- Subtle decorative stars/particles -->
  <circle cx="200" cy="180" r="2" fill="#fef08a" opacity="0.6"/>
  <circle cx="620" cy="220" r="1.5" fill="#fef08a" opacity="0.4"/>
  <circle cx="150" cy="780" r="2.5" fill="#fef08a" opacity="0.5"/>
  <circle cx="680" cy="820" r="2" fill="#fef08a" opacity="0.7"/>
  <circle cx="400" cy="120" r="1" fill="#60a5fa" opacity="0.8"/>

  <!-- Golden Aura ring -->
  <circle cx="400" cy="460" r="240" fill="none" stroke="url(#goldGrad{id})" stroke-width="1.5" opacity="0.4"/>
  <circle cx="400" cy="460" r="260" fill="none" stroke="url(#goldGrad{id})" stroke-width="1" stroke-dasharray="8 12" opacity="0.3"/>
  <circle cx="400" cy="460" r="220" fill="#eab308" opacity="0.04" filter="url(#glow{id})"/>

  <!-- Portrait Silhouette Frame -->
  <g transform="translate(400, 460)">
    <!-- Shoulders -->
    <path d="M-170,260 C-160,180 -100,120 -60,95 C-40,85 -20,80 0,80 C20,80 40,85 60,95 C100,120 160,180 170,260 Z" fill="#1e293b" stroke="url(#goldGrad{id})" stroke-width="1.5" opacity="0.9"/>
    <!-- Head -->
    <ellipse cx="0" cy="-30" rx="90" ry="115" fill="#334155" stroke="url(#goldGrad{id})" stroke-width="1.5"/>
    <!-- Hair outline -->
    <path d="M-92,-50 C-95,-120 -60,-165 0,-165 C60,-165 95,-120 92,-50 C80,-100 40,-130 0,-130 C-40,-130 -80,-100 -92,-50 Z" fill="#0f172a"/>
    <!-- Crown icon / star over head -->
    <path d="M-25,-175 L-12,-150 L0,-185 L12,-150 L25,-175 L20,-140 L-20,-140 Z" fill="url(#goldGrad{id})" opacity="0.9"/>
  </g>

  <!-- Outer Frame -->
  <rect x="30" y="30" width="740" height="940" rx="16" fill="none" stroke="url(#borderGrad{id})" stroke-width="2"/>
  <rect x="42" y="42" width="716" height="916" rx="12" fill="none" stroke="#ca8a04" stroke-width="0.5" stroke-dasharray="6 8" opacity="0.4"/>

  <!-- Corner flourishes -->
  <path d="M30,70 L30,30 L70,30" fill="none" stroke="url(#goldGrad{id})" stroke-width="4"/>
  <path d="M770,70 L770,30 L730,30" fill="none" stroke="url(#goldGrad{id})" stroke-width="4"/>
  <path d="M30,930 L30,970 L70,970" fill="none" stroke="url(#goldGrad{id})" stroke-width="4"/>
  <path d="M770,930 L770,970 L730,970" fill="none" stroke="url(#goldGrad{id})" stroke-width="4"/>

  <!-- Label Badge -->
  <rect x="250" y="860" width="300" height="50" rx="25" fill="#0f172a" stroke="url(#goldGrad{id})" stroke-width="1.5"/>
  <text x="400" y="892" font-family="'Cinzel', Georgia, serif" font-size="18" font-weight="bold" fill="url(#goldGrad{id})" text-anchor="middle" letter-spacing="3">{label}</text>
</svg>
"""

items = [
    ("brother-1.jpg", "1", "THE BROTHER • HERO PORTRAIT"),
    ("brother-2.jpg", "2", "CHILDHOOD MEMORIES"),
    ("brother-3.jpg", "3", "UNFORGETTABLE MOMENT"),
    ("brother-4.jpg", "4", "THE CRAZY ADVENTURES"),
    ("brother-5.jpg", "5", "CELEBRATING TODAY"),
]

for filename, item_id, label in items:
    content = svg_template.format(id=item_id, label=label)
    # Save as svg or jpg alias
    with open(f"public/assets/{filename.replace('.jpg', '.svg')}", "w") as f:
        f.write(content)
    # also save with .jpg name so browser renders cleanly
    with open(f"public/assets/{filename}", "w") as f:
        f.write(content)

print("Generated placeholder assets in public/assets/")
