import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const photoList = [
  '/photos/photos2/Group%201.webp',
  '/photos/photos2/Group%202.webp',
  '/photos/photos2/Group%203.webp',
  '/photos/photos2/Group%204.webp',
  '/photos/photos2/Group%205.webp',
  '/photos/photos2/Group%206.webp',
  '/photos/photos2/Group%207.webp',
  '/photos/photos2/Group%208.webp',
  '/photos/photos2/Group%209.webp',
  '/photos/photos2/Group%2010.webp',
]

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0,
  }),
}

function PhotoCarousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goNext = useCallback(() => {
    setDirection(1)
    setIndex((prev) => (prev + 1) % photoList.length)
  }, [])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setIndex((prev) => (prev - 1 + photoList.length) % photoList.length)
  }, [])

  // 每3秒自动切换
  useEffect(() => {
    const timer = setInterval(goNext, 10000)
    return () => clearInterval(timer)
  }, [goNext])

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: '#F5F0E8' }}>
      {/* 胶片风格相框容器 */}
      <div className="absolute top-2 md:top-6 right-2 md:right-6 bottom-2 md:bottom-6 left-2 md:left-6 z-10 flex items-center justify-center">
        {/* 胶片外框 - 深色边框 */}
        <div
          className="relative w-full h-full overflow-hidden film-frame"
          style={{
            background: '#111',
            boxShadow:
              '0 0 0 3px #1a1a1a, 0 0 0 4px rgba(255,255,255,0.12), 0 0 0 5px #1a1a1a, 0 0 20px rgba(0,0,0,0.3)',
          }}
        >
          <style>{`@media (min-width: 768px) { .film-frame { box-shadow: 0 0 0 6px #1a1a1a, 0 0 0 8px rgba(255,255,255,0.12), 0 0 0 10px #1a1a1a, 0 0 40px rgba(0,0,0,0.3) !important; } }`}</style>
          {/* 胶片齿孔 - 顶部 */}
          <div
            className="absolute top-0 left-0 right-0 z-20 pointer-events-none flex justify-between opacity-30"
            style={{
              height: '14px',
              background: 'repeating-linear-gradient(90deg, #000 0px, #000 12px, transparent 12px, transparent 16px)',
            }}
          />
          {/* 胶片齿孔 - 底部 */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none flex justify-between opacity-30"
            style={{
              height: '14px',
              background: 'repeating-linear-gradient(90deg, #000 0px, #000 12px, transparent 12px, transparent 16px)',
            }}
          />

          {/* 照片展示区 */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'tween', duration: 0.6, ease: [0.32, 0.72, 0, 1] },
                opacity: { duration: 0.4 },
              }}
              className="absolute inset-0 flex items-center justify-center"
              style={{ padding: 'clamp(8px, 2vw, 20px)', backgroundColor: '#F5F0E8' }}
            >
              <img
                src={photoList[index]}
                alt={`photo-${index + 1}`}
                className="max-w-full max-h-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 左下角切换按钮 */}
      <div className="absolute bottom-4 md:bottom-10 left-4 md:left-10 z-30 flex items-center gap-3">
        <button
          onClick={goPrev}
          className="w-10 h-10 rounded-full bg-black/10 backdrop-blur-sm border border-black/15 flex items-center justify-center hover:bg-black/20 hover:border-primary/50 transition-all group"
          aria-label="上一张"
        >
          <svg
            className="w-4 h-4 text-gray-600 group-hover:text-primary transition-colors"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goNext}
          className="w-10 h-10 rounded-full bg-black/10 backdrop-blur-sm border border-black/15 flex items-center justify-center hover:bg-black/20 hover:border-primary/50 transition-all group"
          aria-label="下一张"
        >
          <svg
            className="w-4 h-4 text-gray-600 group-hover:text-primary transition-colors"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* 页码指示器 */}
        <span className="text-gray-400 text-xs ml-1 tracking-wider">
          {String(index + 1).padStart(2, '0')} / {String(photoList.length).padStart(2, '0')}
        </span>
      </div>
    </div>
  )
}

export default PhotoCarousel
