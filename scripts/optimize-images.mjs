import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.resolve(__dirname, '..', 'public');

// ─── 工具函数 ──────────────────────────────────
const ensureDir = (dir) => { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); };

const formatBytes = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
};

const totalStats = { original: 0, optimized: 0, count: 0, skipped: 0 };

/**
 * 转换后保留原有宽高比，仅当超出 maxWidth/maxHeight 时缩放
 */
async function convertToWebP(inputPath, outputPath, { maxWidth, maxHeight, quality = 80 } = {}) {
  const inputStats = fs.statSync(inputPath);
  totalStats.original += inputStats.size;

  try {
    let pipeline = sharp(inputPath);

    // 获取原始尺寸，仅在需要时缩放
    const meta = await pipeline.metadata();
    const resizeOpts = {};
    if (maxWidth && meta.width > maxWidth) resizeOpts.width = maxWidth;
    if (maxHeight && meta.height > maxHeight) resizeOpts.height = maxHeight;

    if (Object.keys(resizeOpts).length > 0) {
      pipeline = pipeline.resize({ ...resizeOpts, fit: 'inside', withoutEnlargement: true });
    }

    await pipeline.webp({ quality, effort: 4 }).toFile(outputPath);

    const outStats = fs.statSync(outputPath);
    totalStats.optimized += outStats.size;

    const reduction = ((1 - outStats.size / inputStats.size) * 100).toFixed(0);
    console.log(`  ✅ ${path.basename(inputPath)} → ${path.basename(outputPath)}   ${formatBytes(inputStats.size)} → ${formatBytes(outStats.size)}  (${reduction}%)`);
    totalStats.count++;
    return true;
  } catch (err) {
    console.error(`  ❌ ${inputPath}: ${err.message}`);
    totalStats.skipped++;
    return false;
  }
}

// ─── 1. 球员头像 (public/pixel/) → 300px 宽 WebP ───
async function optimizePlayerAvatars() {
  console.log('\n📷 [1/5] 压缩球员头像 (pixel/) → 300px WebP...');
  const srcDir = path.join(PUBLIC, 'pixel');
  const pngFiles = fs.readdirSync(srcDir).filter(f => f.toLowerCase().endsWith('.png'));

  for (const file of pngFiles) {
    const input = path.join(srcDir, file);
    const output = path.join(srcDir, file.replace(/\.png$/i, '.webp'));
    await convertToWebP(input, output, { maxWidth: 300, quality: 75 });
  }
  console.log(`  完成: ${pngFiles.length} 张头像`);
}

// ─── 2. 3D 画布照片 (public/photos/) → 1024px 宽 WebP ───
async function optimizeCanvasPhotos() {
  console.log('\n📷 [2/5] 压缩3D画布照片 (photos/) → 1024px WebP...');
  const srcDir = path.join(PUBLIC, 'photos');
  const allFiles = fs.readdirSync(srcDir).filter(f => !fs.statSync(path.join(srcDir, f)).isDirectory());

  for (const file of allFiles) {
    const input = path.join(srcDir, file);
    const ext = path.extname(file);
    const base = path.basename(file, ext);
    
    // 只处理 jpg/jpeg
    if (!/\.(jpg|jpeg)$/i.test(file)) continue;

    const output = path.join(srcDir, base + '.webp');
    await convertToWebP(input, output, { maxWidth: 1024, quality: 80 });
  }
  console.log(`  完成: ${allFiles.length} 张照片`);
}

// ─── 3. 轮播图 (public/photos/photos2/) → 800px 宽 WebP ───
async function optimizeCarouselPhotos() {
  console.log('\n📷 [3/5] 压缩轮播照片 (photos/photos2/) → 800px WebP...');
  const srcDir = path.join(PUBLIC, 'photos', 'photos2');
  const jpgFiles = fs.readdirSync(srcDir).filter(f => /\.(jpg|jpeg)$/i.test(f));

  for (const file of jpgFiles) {
    const input = path.join(srcDir, file);
    const baseName = path.basename(file, path.extname(file));
    const output = path.join(srcDir, baseName + '.webp');
    await convertToWebP(input, output, { maxWidth: 800, quality: 80 });
  }
  console.log(`  完成: ${jpgFiles.length} 张轮播图`);
}

// ─── 4. 杂项大图 → WebP ───
async function optimizeMiscImages() {
  console.log('\n📷 [4/5] 压缩杂项图片 → WebP...');

  const misc = [
    { src: 'team-huddle.jpg', maxWidth: 1200, quality: 80 },
    { src: 'video-poster.png', maxWidth: 800, quality: 80 },
    { src: 'event-icon.jpg', maxWidth: 300, quality: 80 },
    { src: 'logo.jpg', maxWidth: 200, quality: 80 },
  ];

  for (const item of misc) {
    const input = path.join(PUBLIC, item.src);
    if (!fs.existsSync(input)) {
      console.log(`  ⚠ 跳过 (不存在): ${item.src}`);
      continue;
    }
    const ext = path.extname(item.src);
    const base = path.basename(item.src, ext);
    const output = path.join(PUBLIC, base + '.webp');
    await convertToWebP(input, output, { maxWidth: item.maxWidth, quality: item.quality });
  }
}

// ─── 5. 更新 manifest.json → webp 路径 ───
async function updateManifest() {
  console.log('\n📄 [5/5] 更新 manifest.json 路径...');
  const manifestPath = path.join(PUBLIC, 'manifest.json');
  const raw = fs.readFileSync(manifestPath, 'utf-8').replace(/^\uFEFF/, '');
  const manifest = JSON.parse(raw);

  manifest.forEach(item => {
    item.url = item.url.replace(/\.(jpg|jpeg)$/i, '.webp');
  });

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
  console.log('  ✅ manifest.json 已更新为 .webp 路径');
}

// ─── 6. 更新 pixel JS → webp 路径 ───
async function updatePixelJS() {
  console.log('\n📄 更新 pixel JS 中的图片路径...');
  const jsFiles = fs.readdirSync(path.join(PUBLIC, 'pixel', 'assets')).filter(f => f.endsWith('.js'));
  
  for (const f of jsFiles) {
    const jsPath = path.join(PUBLIC, 'pixel', 'assets', f);
    let content = fs.readFileSync(jsPath, 'utf-8');
    const originalLen = content.length;
    
    // 替换 .png" 为 .webp" (双引号)
    content = content.replace(/\.png"/g, '.webp"');
    // 替换 .png' 为 .webp' (单引号)
    content = content.replace(/\.png'/g, ".webp'");
    
    if (content.length !== originalLen) {
      fs.writeFileSync(jsPath, content, 'utf-8');
      console.log(`  ✅ ${f} — 已替换 .png → .webp`);
    }
  }
}

// ─── 入口 ──────────────────────────────────────
async function main() {
  console.log('🚀 开始批量图片优化...\n');

  // 先单独更新 manifest（之前转换已跑完）
  await updateManifest().catch(e => console.error('  manifest 更新失败:', e.message));
  await updatePixelJS().catch(e => console.error('  pixel JS 更新失败:', e.message));

  // 检查是否还有未转换的图片需要处理
  try {
    await optimizePlayerAvatars();
  } catch (e) { console.error('玩家头像处理出错:', e.message); }
  try {
    await optimizeCanvasPhotos();
  } catch (e) { console.error('画布照片处理出错:', e.message); }
  try {
    await optimizeCarouselPhotos();
  } catch (e) { console.error('轮播图处理出错:', e.message); }
  try {
    await optimizeMiscImages();
  } catch (e) { console.error('杂项图片处理出错:', e.message); }

  console.log('\n═══════════════════════════════════════');
  console.log('🎉 全部完成！');
  console.log(`   共转换: ${totalStats.count} 张图片`);
  console.log(`   原始大小: ${formatBytes(totalStats.original)}`);
  console.log(`   优化后:   ${formatBytes(totalStats.optimized)}`);
  if (totalStats.optimized > 0) {
    console.log(`   节省:     ${formatBytes(totalStats.original - totalStats.optimized)} (${((1 - totalStats.optimized / totalStats.original) * 100).toFixed(0)}%)`);
  }
  console.log('═══════════════════════════════════════');
}

main().catch(err => {
  console.error('❌ 执行失败:', err);
  process.exit(1);
});
