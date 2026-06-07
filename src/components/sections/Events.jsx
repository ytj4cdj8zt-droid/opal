import { motion } from 'framer-motion'

function Events() {
  const events = [
    {
      id: 1,
      title: '常规训练',
      time: '每周三 18:00 - 20:00',
      location: '学校足球场',
      status: '进行中',
    },
    {
      id: 2,
      title: '队内对抗赛',
      time: '每周五 16:00 - 18:00',
      location: '学校足球场',
      status: '进行中',
    },
    {
      id: 3,
      title: '友谊赛 vs 理工男足',
      time: '2026年6月15日 15:00',
      location: '主体育场',
      status: '即将到来',
    },
    {
      id: 4,
      title: '校际联赛第一轮',
      time: '2026年7月1日 14:00',
      location: '待定',
      status: '预告',
    },
    {
      id: 5,
      title: '球队聚餐',
      time: '2026年6月20日 19:00',
      location: '学校餐厅',
      status: '即将到来',
    },
  ]

  return (
    <section id="events" className="py-24 md:py-32 px-6 md:px-12 bg-dark/40 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
        >
          赛程与活动
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-16"
        >
          近期活动
        </motion.h2>

        <div className="space-y-4 max-w-3xl">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 bg-dark-secondary/50 border border-white/10 rounded-lg p-5 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-full bg-dark border border-white/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-light text-xs font-bold">
                    {String(event.id).padStart(2, '0')}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-white font-medium truncate">
                    {event.title}
                  </h3>
                  <p className="text-white/40 text-xs mt-0.5">{event.time}</p>
                  <p className="text-white/30 text-xs">{event.location}</p>
                </div>
              </div>
              <span
                className={`flex-shrink-0 text-xs px-3 py-1 rounded-full border ${
                  event.status === '进行中'
                    ? 'border-green-500/30 text-green-400'
                    : event.status === '即将到来'
                    ? 'border-primary/30 text-primary-light'
                    : 'border-white/20 text-white/40'
                }`}
              >
                {event.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events