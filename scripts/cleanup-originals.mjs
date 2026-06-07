/**
 * 清理 public/ 中已被 .webp 替代的原始大图文件
 * 运行: node scripts/cleanup-originals.mjs
 *
 * 注意：仅在确认网站正常运行后运行此脚本！
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.resolve(__dirname, '..', 'public');

const totalStats = { count: 0, size: 0 };

function fmt(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function deleteFile(filePath) {
  const stat = fs.statSync(filePath);
  fs.unlinkSync(filePath);
  totalStats.count++;
  totalStats.size += stat.size;
  console.log(`  🗑  ${path.basename(filePath)} (${fmt(stat.size)})`);
}

function deleteIfExists(filePath) {
  if (fs.existsSync(filePath)) {
    deleteFile(filePath);
  }
}

console.log('🧹 清理已转换为 .webp 的原始大图文件...\n');

// ─── 1. 杂项图片：删除原始 .jpg/.png（已有 .webp 版本） ───
console.log('[1/4] 清理杂项原始图...');
['team-huddle.jpg', 'video-poster.png', 'event-icon.jpg', 'logo.jpg'].forEach(f => {
  const old = path.join(PUBLIC, f);
  const webp = path.join(PUBLIC, f.replace(/\.(jpg|png)$/i, '.webp'));
  if (fs.existsSync(old) && fs.existsSync(webp)) {
    deleteFile(old);
  }
});

// ─── 2. 轮播图：删除原始 .jpg（已有 .webp 版本） ───
console.log('\n[2/4] 清理轮播图原始文件...');
const carouselDir = path.join(PUBLIC, 'photos', 'photos2');
if (fs.existsSync(carouselDir)) {
  fs.readdirSync(carouselDir).forEach(f => {
    const base = path.basename(f, path.extname(f));
    const oldPath = path.join(carouselDir, f);
    const webpPath = path.join(carouselDir, base + '.webp');
    if (/\.(jpg|jpeg)$/i.test(f) && fs.existsSync(webpPath)) {
      deleteFile(oldPath);
    }
  });
}

// ─── 3. 3D 画布照片：删除原始 .jpg（已有 .webp 版本） ───
console.log('\n[3/4] 清理3D画布原始照片...');
const photosDir = path.join(PUBLIC, 'photos');
if (fs.existsSync(photosDir)) {
  fs.readdirSync(photosDir).forEach(f => {
    if (fs.statSync(path.join(photosDir, f)).isDirectory()) return;
    const base = path.basename(f, path.extname(f));
    const oldPath = path.join(photosDir, f);
    const webpPath = path.join(photosDir, base + '.webp');
    if (/\.(jpg|jpeg)$/i.test(f) && fs.existsSync(webpPath)) {
      deleteFile(oldPath);
    }
  });
}

// ─── 4. 删除完全未使用的文件 ───
console.log('\n[4/4] 清理未使用文件...');
[
  'section2-bg.jpg',      // 未被任何代码引用
  'tactical-bg.png',      // 未被任何代码引用
].forEach(f => deleteIfExists(path.join(PUBLIC, f)));

console.log('\n═══════════════════════════════════════');
console.log(`✅ 清理完成！`);
console.log(`   共删除: ${totalStats.count} 个文件`);
console.log(`   释放空间: ${fmt(totalStats.size)}`);
console.log('═══════════════════════════════════════');
console.log('\n💡 提示: 根目录的球员 PNG 文件 (ca.png 等) 未被任何代码引用，');
console.log('   如果确认不需要，可手动删除以进一步减少部署体积。');
