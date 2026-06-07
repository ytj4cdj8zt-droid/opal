import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/sections/Hero'
import PhotoCarousel from '../components/sections/PhotoCarousel'
import VideoShowcase from '../components/sections/VideoShowcase'
import { InfiniteCanvas } from '../components/infinite-canvas'
import { siteData } from '../data/siteData'

const aboutParagraphs = [
  {
    id: 1,
    text: '人文学院足球队成立于2014年秋天，由核心成员张砚博与王昊建立，吴泽童担任球队经理，建队之初成员仅有九人。之后经过2015年的招兵买马，冯思铭、韩齐盼、汪庆等人加入球队，慢慢成长为拥有十几人的队伍。',
  },
  {
    id: 2,
    text: '经过12年的梯队建设，人文学院足球队从现役队员到退役球员，已经是拥有不下百余人的大家庭。',
  },
  {
    id: 3,
    text: '我们曾经在赛场上一起拼搏，留下青春的喧嚣和汗水，此网站既是见证人文球队欢乐时光的家园，也希望未来能有更多同学在人文球队感受到足球的快乐与温暖。',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4,
      delayChildren: 0.3,
    },
  },
}

const paragraphVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

function Home() {
  const [media, setMedia] = useState([])

  useEffect(() => {
    fetch('/manifest.json')
      .then((res) => res.json())
      .then((data) => setMedia(data))
      .catch((err) => console.error('Failed to load manifest:', err))
  }, [])

  return (
    <div className="relative">
      {/* 3D 无限画布 — 固定全屏背景 */}
      {media.length > 0 && (
        <div className="fixed inset-0 z-0">
          <InfiniteCanvas
            media={media}
            backgroundColor="#420404"
            fogColor="#420404"
            fogNear={100}
            fogFar={320}
          />
        </div>
      )}

      {/* 页面内容 — 置于画布之上 */}
      <div className="relative z-10">
        {/* 分区一：Hero */}
        <section id="section-hero">
          <Hero data={siteData.hero} />
        </section>

        {/* 分区二：关于球队 — 团队合影背景 + 文字平铺 */}
        <section
          id="section-2"
          className="relative min-h-screen flex items-center justify-center px-6 md:px-12 border-t border-white/5 overflow-hidden"
        >
          {/* 深色底层背景 */}
          <div className="absolute inset-0 bg-[#1a0808]" />

          {/* 团队合影照片 — 占满整个分区，带白色边框 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="absolute top-5 right-5 bottom-5 left-5 z-10 overflow-hidden"
            style={{
              border: '2px solid rgba(255,255,255,0.25)',
              outline: '1px solid rgba(255,255,255,0.08)',
              outlineOffset: '-4px',
            }}
          >
            <img
              src="/team-huddle.webp"
              alt="人文男足团队合影"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />

            {/* 加深遮罩层 — 确保白色文字可读 */}
            <div className="absolute inset-0 bg-black/50 pointer-events-none" />

            {/* 四边暗角晕染 */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 35%, rgba(26,8,8,0.25) 70%, rgba(26,8,8,0.6) 100%)',
                boxShadow: 'inset 0 0 120px 50px rgba(26,8,8,0.5)',
              }}
            />
          </motion.div>

          {/* 文字内容 — 直接平铺于背景图之上，无框架 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: '-80px' }}
            className="relative w-full max-w-full md:max-w-3xl my-8 md:my-16 z-20"
          >
            {/* 标题 */}
            <div className="text-center mb-8 md:mb-12">
              <p
                className="uppercase mb-2 md:mb-3 tracking-[0.3em] text-primary-light"
                style={{ fontSize: 'clamp(0.7rem, 1.4vw, 0.875rem)', lineHeight: '1.4', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
              >
                ABOUT US
              </p>
              <h2
                className="font-bold text-white"
                style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)', lineHeight: '1.2', textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}
              >
                关于球队
              </h2>
            </div>

            {/* 正文段落 */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="flex flex-col gap-6 md:gap-10"
            >
              {aboutParagraphs.map((para) => (
                <motion.p
                  key={para.id}
                  variants={paragraphVariants}
                  className="text-white leading-relaxed"
                  style={{
                    fontSize: 'clamp(0.95rem, 2vw, 1.375rem)',
                    lineHeight: '1.8',
                    textShadow: '0 2px 10px rgba(0,0,0,0.7)',
                  }}
                >
                  {para.text}
                </motion.p>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* 分区三：照片轮播展示 */}
        <section
          id="section-3"
          className="relative min-h-screen border-t border-white/5 overflow-hidden"
        >
          <PhotoCarousel />
        </section>

        {/* 分区四：视频展示 */}
        <section
          id="section-4"
          className="relative min-h-screen border-t border-white/5 overflow-hidden"
        >
          <VideoShowcase />

          {/* 顶部过渡渐变 — 融入网页主背景 */}
          <div
            className="absolute top-0 left-0 right-0 z-30 pointer-events-none"
            style={{
              height: '80px',
              background: 'linear-gradient(180deg, #420404 0%, transparent 100%)',
            }}
          />

          {/* 底部过渡渐变 — 融入网页主背景 */}
          <div
            className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none"
            style={{
              height: '120px',
              background: 'linear-gradient(0deg, #420404 0%, transparent 100%)',
            }}
          />
        </section>
      </div>
    </div>
  )
}

export default Home