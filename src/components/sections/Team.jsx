import { motion } from 'framer-motion'

function Team() {
  const players = [
    { number: '1', name: '待定', position: '守门员' },
    { number: '2', name: '待定', position: '后卫' },
    { number: '3', name: '待定', position: '后卫' },
    { number: '4', name: '待定', position: '后卫' },
    { number: '5', name: '待定', position: '后卫' },
    { number: '6', name: '待定', position: '中场' },
    { number: '7', name: '待定', position: '中场' },
    { number: '8', name: '待定', position: '中场' },
    { number: '9', name: '待定', position: '前锋' },
    { number: '10', name: '待定', position: '中场' },
    { number: '11', name: '待定', position: '前锋' },
  ]

  return (
    <section id="team" className="py-24 md:py-32 px-6 md:px-12 bg-dark/40 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
        >
          我们的阵容
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16"
        >
          球队队员
        </motion.h2>

        <div className="relative max-w-lg mx-auto">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,79,0,0.08),transparent_70%)]" />

          <div className="relative bg-dark-secondary/50 border border-white/10 rounded-2xl p-8 md:p-10">
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="text-6xl md:text-8xl font-bold text-white/5 select-none">11</span>
              <span className="text-white/30 text-lg tracking-[0.3em] uppercase">PLAYERS</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {players.map((player, index) => (
                <motion.div
                  key={player.number}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="text-center group cursor-pointer"
                >
                  <div className="w-14 h-14 md:w-18 md:h-18 rounded-full bg-dark border border-white/10 mx-auto mb-2 flex items-center justify-center group-hover:border-primary transition-colors">
                    <span className="text-lg font-bold text-white/80 group-hover:text-primary transition-colors">
                      {player.number}
                    </span>
                  </div>
                  <p className="text-white/80 text-xs md:text-sm">{player.name}</p>
                  <p className="text-white/30 text-[10px] md:text-xs">{player.position}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Team