const fs = require('fs');
const path = require('path');

const videosDir = path.join(__dirname, 'public', 'videos');
const files = fs.readdirSync(videosDir).filter(f => f.endsWith('.mp4'));

files.forEach(file => {
  const filePath = path.join(videosDir, file);
  const buffer = Buffer.alloc(4096);
  const fd = fs.openSync(filePath, 'r');
  fs.readSync(fd, buffer, 0, 4096, 0);
  fs.closeSync(fd);
  
  // Search for codec info in the MP4 header
  const content = buffer.toString('utf-8', 0, 4096);
  
  // Look for codec boxes: avc1 (H.264), hvc1/hev1 (H.265), mp4v, etc.
  const codecMatch = content.match(/avc1|hvc1|hev1|mp4v|av01|vp09/g);
  const moovBeforeMdat = content.indexOf('moov') < content.indexOf('mdat');
  
  console.log(`\nFile: ${file}`);
  console.log(`  Size: ${(fs.statSync(filePath).size / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  Codec hints: ${codecMatch ? codecMatch.join(', ') : 'unknown'}`);
  console.log(`  moov before mdat: ${moovBeforeMdat}`);
});

// Check for hvc1/hev1 which indicates H.265/HEVC (unsupported in most browsers)
const hasHEVC = files.some(file => {
  const buffer = Buffer.alloc(4096);
  const fd = fs.openSync(path.join(videosDir, file), 'r');
  fs.readSync(fd, buffer, 0, 4096, 0);
  fs.closeSync(fd);
  return /hvc1|hev1/.test(buffer.toString('utf-8', 0, 4096));
});

console.log(`\n=== Summary ===`);
console.log(`Total videos: ${files.length}`);
if (hasHEVC) {
  console.log(`\x1b[33mWARNING: Detected H.265/HEVC codec - NOT supported by Chrome/Firefox/Edge!\x1b[0m`);
  console.log(`\x1b[33mThese videos will show black screen in browsers.\x1b[0m`);
  console.log(`\x1b[33mRun: powershell -ExecutionPolicy Bypass -File convert-videos.ps1\x1b[0m`);
} else {
  console.log(`\x1b[32mCodecs appear browser-compatible.\x1b[0m`);
}
