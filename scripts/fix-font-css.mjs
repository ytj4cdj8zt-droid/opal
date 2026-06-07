import fs from 'fs';

const cssPath = 'public/pixel/index-D7i6RFYv.css';
let content = fs.readFileSync(cssPath, 'utf-8');

// Add font-display:swap to @font-face
content = content.replace(
  '@font-face{font-family:WenQuanYi Bitmap Song;src:url(/pixel/WenQuanYi%20Bitmap%20Song%2016px.ttf) format("truetype")}',
  '@font-face{font-family:WenQuanYi Bitmap Song;src:url(/pixel/WenQuanYi%20Bitmap%20Song%2016px.ttf) format("truetype");font-display:swap}'
);

fs.writeFileSync(cssPath, content, 'utf-8');
console.log('Updated pixel CSS with font-display:swap');
