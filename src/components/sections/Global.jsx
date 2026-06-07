import { motion } from 'framer-motion'

function Global({ data }) {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
        >
          {data.subtitle}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16"
        >
          {data.title}
        </motion.h2>

        <div className="space-y-10">
          {data.regions.map((region, regionIdx) => (
            <div key={region.name} className="border-t border-white/10 pt-8">
              <span className="text-primary-light text-xs tracking-[0.3em] uppercase mb-4 block">
                {region.name}
              </span>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: regionIdx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-wrap gap-x-8 gap-y-2"
              >
                {region.countries.map((country, idx) => (
                  <span
                    key={idx}
                    className="text-white/60 hover:text-white transition-colors text-lg md:text-xl"
                  >
                    {country}
                  </span>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Global