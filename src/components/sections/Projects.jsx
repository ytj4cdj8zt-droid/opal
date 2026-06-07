import { useRef } from 'react'
import { motion } from 'framer-motion'

function Projects({ data }) {
  const carouselRef = useRef(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)

  const handleMouseDown = (e) => {
    isDragging.current = true
    startX.current = e.pageX - carouselRef.current.offsetLeft
    scrollLeft.current = carouselRef.current.scrollLeft
    carouselRef.current.style.cursor = 'grabbing'
  }

  const handleMouseUp = () => {
    isDragging.current = false
    carouselRef.current.style.cursor = 'grab'
  }

  const handleMouseMove = (e) => {
    if (!isDragging.current) return
    e.preventDefault()
    const x = e.pageX - carouselRef.current.offsetLeft
    const walk = (x - startX.current) * 2
    carouselRef.current.scrollLeft = scrollLeft.current - walk
  }

  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="mb-16 px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
        >
          精选案例
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold"
        >
          我们的项目
        </motion.h2>
      </div>

      <div
        ref={carouselRef}
        className="flex gap-6 px-6 md:px-12 overflow-x-auto cursor-grab select-none scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {data.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[40vw] group"
          >
            <div className="relative aspect-[16/9] bg-dark-secondary mb-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center text-white/10 text-8xl font-bold select-none">
                {project.id}
              </div>
            </div>
            <p className="text-primary-light text-xs tracking-[0.2em] uppercase mb-2">
              {project.brand}
            </p>
            <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-white/40 text-sm leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Projects