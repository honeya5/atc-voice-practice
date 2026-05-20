import fs from 'fs'

const svg192 = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192">
  <rect width="192" height="192" rx="32" fill="#1a2d6e"/>
  <rect x="16" y="16" width="160" height="160" rx="24" fill="#0d1635"/>
  <text x="96" y="85" font-size="42" font-family="Arial" font-weight="bold" fill="#3b82f6" text-anchor="middle">ATC</text>
  <text x="96" y="118" font-size="18" font-family="Arial" fill="white" text-anchor="middle">VOICE</text>
  <text x="96" y="142" font-size="18" font-family="Arial" fill="white" text-anchor="middle">PRACTICE</text>
</svg>`

const svg512 = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
  <rect width="512" height="512" rx="80" fill="#1a2d6e"/>
  <rect x="40" y="40" width="432" height="432" rx="60" fill="#0d1635"/>
  <text x="256" y="220" font-size="110" font-family="Arial" font-weight="bold" fill="#3b82f6" text-anchor="middle">ATC</text>
  <text x="256" y="310" font-size="48" font-family="Arial" fill="white" text-anchor="middle">VOICE</text>
  <text x="256" y="370" font-size="48" font-family="Arial" fill="white" text-anchor="middle">PRACTICE</text>
</svg>`

fs.writeFileSync('public/pwa-192x192.svg', svg192)
fs.writeFileSync('public/pwa-512x512.svg', svg512)
console.log('SVG icons created in public folder!')