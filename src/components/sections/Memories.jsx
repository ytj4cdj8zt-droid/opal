import { motion } from 'framer-motion'

function Memories() {
  const memories = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `精彩瞬间 ${i + 1}`,
    date: '2026',
  }))

  return (
    <section id="memories" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
        >
          精彩瞬间
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16"
        >
          我们的回忆
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] bg-dark-secondary border border-white/10 rounded-lg overflow-hidden mb-4 group-hover:border-primary/50 transition-colors">
                <div className="w-full h-full flex items-center justify-center text-white/10 text-6xl select-none">
                  📸
                </div>
              </div>
              <h3 className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">
                {memory.title}
              </h3>
              <p className="text-white/30 text-xs mt-1">{memory.date}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Memories