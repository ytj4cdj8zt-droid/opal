import { motion } from 'framer-motion'

function Mission({ data }) {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-dark/40 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {data.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-100px' }}
              className="relative"
            >
              <span className="absolute -top-6 left-0 text-7xl md:text-8xl font-bold text-white/[0.03] select-none">
                {item.id}
              </span>
              <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-10">
                {item.title}
              </h3>
              <p className="text-white/50 leading-relaxed relative z-10">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Mission