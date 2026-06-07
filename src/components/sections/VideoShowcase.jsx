import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

// 分区四视频列表
const videoList = [
  { id: 1, title: '精彩瞬间 01', src: '/videos/0719b08dc84480b6e6ffbb75822654a7.mp4', poster: '/video-poster.webp' },
  { id: 2, title: '精彩瞬间 02', src: '/videos/5271e478401a136c524a13a9e0fd4361.mp4', poster: '/video-poster.webp' },
  { id: 3, title: '精彩瞬间 03', src: '/videos/67861722c6ad341774996bb8684a5929.mp4', poster: '/video-poster.webp' },
  { id: 4, title: '精彩瞬间 04', src: '/videos/a0d18850763ae2d8fe506f0767246651.mp4', poster: '/video-poster.webp' },
]

// 专长/链接列表 — 右侧展示区
const expertiseList = [
  { id: 1, mainTitle: '球员介绍', subtitle: '薪火相传，人文男足22-23级队员花名册来袭！', url: 'https://mp.weixin.qq.com/s/OYGoNYn37Oy9oKwq5z3zFA' },
  { id: 2, mainTitle: '官方整活', subtitle: '一个门将的自我修养', url: 'https://mp.weixin.qq.com/s/eCK_JyEO0aKD_234_H9X0Q' },
  { id: 3, mainTitle: '球赛战报', subtitle: '收官之战！大胜对手完美落幕', url: 'https://mp.weixin.qq.com/s/og22hGSdsxJzYhN1hLkBeA' },
  { id: 4, mainTitle: '球员介绍', subtitle: '2019级队员介绍', url: 'https://mp.weixin.qq.com/s/jB9hdG1TjSEptKmfrfyllg' },
  { id: 5, mainTitle: '球员介绍', subtitle: '2018级队员介绍', url: 'https://mp.weixin.qq.com/s/1Tn5XmYeFiLlUabu-K0RUg' },
]

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

function VideoShowcase() {
  const [playingId, setPlayingId] = useState(null)
  const scrollRef = useRef(null)

  return (
    <div className="absolute inset-0 flex flex-col md:flex-row">
      {/* 左半部分 — 视频展示栏 */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full border-b md:border-b-0 md:border-r border-white/[0.06] flex flex-col bg-[#0d0d0d]">
        {/* 标题栏 — 置于最上方不受过渡影响 */}
        <div className="shrink-0 px-4 md:px-5 py-3 md:py-4 border-b border-white/[0.06] relative z-40 bg-[#0d0d0d] text-center">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-1 md:mb-2">VIDEOS</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">精彩视频</h2>
        </div>

        {/* 可滚动视频列表 */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 md:px-6 py-4 md:py-6 space-y-4 md:space-y-5"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255,255,255,0.1) transparent',
          }}
        >
          {videoList.map((video, i) => (
            <motion.div
              key={video.id}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              className="relative rounded-xl overflow-hidden border border-white/[0.06] bg-black/40 group cursor-pointer hover:border-white/20 transition-all duration-300"
              onClick={() => setPlayingId(playingId === video.id ? null : video.id)}
            >
              {/* 视频/封面区域 */}
              <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center overflow-hidden">
                {video.src && playingId === video.id ? (
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    autoPlay
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    {/* 占位封面 */}
                    {video.poster ? (
                      <img src={video.poster} alt={video.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" />
                    ) : (
                      <div className="flex flex-col items-center gap-3 text-white/20">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
                        </svg>
                        <span className="text-xs tracking-wider">点击播放</span>
                      </div>
                    )}

                    {/* 播放按钮悬停效果 */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                        <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </>
                )}

                {/* 视频序号 */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="text-white/50 text-xs font-mono tracking-wider bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded">
                    {String(video.id).padStart(2, '0')}
                  </span>
                </div>

                {/* 播放中指示 */}
                {playingId === video.id && (
                  <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-primary/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span className="text-white text-[10px] font-medium tracking-wider">播放中</span>
                  </div>
                )}
              </div>

              {/* 视频标题栏 */}
              <div className="px-4 py-3 flex items-center justify-between">
                <span className="text-white/70 text-sm font-medium truncate">{video.title}</span>
                <svg className="w-4 h-4 text-white/30 shrink-0 ml-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m7-7H5" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 右半部分 — 专长链接列表 */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full bg-[#0a0a0a] flex flex-col">
        {/* 标题 — 置于最上方不受过渡影响 */}
        <div className="shrink-0 px-6 md:px-10 pt-6 md:pt-8 pb-3 md:pb-4 relative z-40 bg-[#0a0a0a] text-center">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-2 md:mb-3">Following us</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
            官方微信公众号
          </h2>
        </div>

        {/* 人文男足大事件 — 圆形图片 + 居中文字 */}
        <div className="shrink-0 px-6 md:px-10 pt-12 md:pt-40 pb-6 md:pb-8 flex items-center justify-center gap-3 md:gap-5">
          {/* 圆形图片展示框 */}
          <div className="w-12 md:w-16 h-12 md:h-16 rounded-full overflow-hidden shrink-0 border border-white/10">
            <img
              src="/event-icon.webp"
              alt="人文男足"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* 居中文字 */}
          <span className="text-white font-bold text-2xl md:text-4xl tracking-wider">人文男足大事件</span>
        </div>

        {/* 链接列表 */}
        <div className="flex-1 overflow-y-auto px-6 md:px-10 pb-8 md:pb-12">
          <div className="divide-y divide-white/[0.06] h-full flex flex-col justify-evenly">
            {expertiseList.map((item, i) => (
              <motion.a
                key={item.id}
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                viewport={{ once: true }}
                className="group flex items-center gap-4 md:gap-6 py-5 md:py-8 cursor-pointer no-underline"
                style={{ minHeight: '56px' }}
              >
                {/* 编号 */}
                <span
                  className="font-mono tracking-wider shrink-0"
                  style={{
                    width: 'clamp(30px, 5vw, 40px)',
                    fontSize: 'clamp(0.9rem, 1.8vw, 1.25rem)',
                    lineHeight: '1.4',
                    letterSpacing: '1px',
                    color: 'rgba(255,255,255,0.1)',
                  }}
                >
                  {String(item.id).padStart(2, '0')}
                </span>

                {/* 文字内容 */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white text-lg md:text-2xl font-bold group-hover:text-primary transition-colors duration-300 mb-1 md:mb-2">
                    {item.mainTitle}
                  </h3>
                  <p className="text-white text-sm md:text-base leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                {/* 箭头 */}
                <div className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center opacity-30 group-hover:opacity-100 group-hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-300">
                  <svg
                    className="w-3.5 h-3.5 md:w-4 md:h-4 text-white/50 group-hover:text-primary transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17l8-5-8-5" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoShowcase
