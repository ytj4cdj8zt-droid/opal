import { motion } from 'framer-motion'

function CTA({ data }) {
  return (
    <section className="py-32 md:py-48 px-6 md:px-12 bg-dark/40 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4"
        >
          {data.title}
        </motion.h2>
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="text-4xl md:text-7xl lg:text-8xl font-bold text-primary block mb-12"
        >
          {data.highlight}
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-white/40 text-lg mb-10"
        >
          {data.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          viewport={{ once: true }}
        >
          <a
            href="mailto:hello@internationalorange.eu"
            className="inline-block border border-primary text-primary hover:bg-primary hover:text-white px-12 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-300"
          >
            {data.description}
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA