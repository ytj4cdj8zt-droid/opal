import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Expertise({ data }) {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
        >
          我们的专长
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16"
        >
          专业领域
        </motion.h2>

        <div className="space-y-0">
          {data.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border-b border-white/10 py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-12 group cursor-pointer hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded"
            >
              <span className="text-primary text-sm font-mono min-w-[40px]">
                {item.id}
              </span>
              <Link
                to="/about"
                className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors flex-1"
              >
                {item.title}
              </Link>
              <p className="text-white/40 text-sm md:text-base md:max-w-md">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise