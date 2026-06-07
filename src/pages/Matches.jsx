import { motion } from 'framer-motion'

const upcomingMatches = [
  {
    id: 1,
    opponent: '理工男足',
    type: '友谊赛',
    date: '2026年6月15日',
    time: '15:00',
    location: '主体育场',
    status: 'upcoming',
  },
  {
    id: 2,
    opponent: '商学男足',
    type: '校际联赛',
    date: '2026年7月1日',
    time: '14:00',
    location: '足球场A区',
    status: 'upcoming',
  },
  {
    id: 3,
    opponent: '法学男足',
    type: '校际联赛',
    date: '2026年7月8日',
    time: '16:00',
    location: '足球场B区',
    status: 'upcoming',
  },
  {
    id: 4,
    opponent: '传媒男足',
    type: '友谊赛',
    date: '2026年8月20日',
    time: '15:30',
    location: '待定',
    status: 'upcoming',
  },
]

const pastResults = [
  { opponent: '外语男足', result: '3 : 1', outcome: 'win', date: '2026.05.20', competition: '友谊赛' },
  { opponent: '设计男足', result: '2 : 2', outcome: 'draw', date: '2026.05.10', competition: '友谊赛' },
  { opponent: '理工男足', result: '1 : 0', outcome: 'win', date: '2026.04.25', competition: '校际联赛' },
  { opponent: '商学男足', result: '0 : 2', outcome: 'loss', date: '2026.04.18', competition: '校际联赛' },
  { opponent: '法学男足', result: '2 : 1', outcome: 'win', date: '2026.04.10', competition: '校际联赛' },
]

function Matches() {
  return (
    <div className="min-h-screen bg-dark">
      {/* Hero Banner */}
      <section className="relative pt-40 pb-20 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,79,0,0.08),transparent_70%)]" />
        <div className="relative max-w-[1440px] mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
          >
            为荣誉而战
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            比赛日程
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            每一场比赛都是证明自己的机会
          </motion.p>
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="py-12 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-center gap-3 mb-10 justify-center">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold"
            >
              即将到来的<span className="text-primary-light">比赛</span>
            </motion.h2>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {upcomingMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-secondary/50 border border-white/10 rounded-xl p-5 md:p-6 hover:border-primary/30 transition-all group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Match type */}
                  <div className="flex-shrink-0">
                    <div className="bg-dark border border-primary/20 rounded-lg px-4 py-3 text-center group-hover:border-primary transition-colors">
                      <span className="text-primary-light text-xs font-bold tracking-[0.1em]">{match.type}</span>
                    </div>
                  </div>

                  {/* Match info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-white text-lg font-bold">人文男足</span>
                      <span className="text-white/20 text-sm">VS</span>
                      <span className="text-white/60 text-lg">{match.opponent}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-white/40 text-xs">
                      <span>📅 {match.date}</span>
                      <span>⏰ {match.time}</span>
                      <span>📍 {match.location}</span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <div className="flex-shrink-0">
                    <span className="inline-block border border-primary/30 text-primary-light text-xs px-4 py-2 rounded-full">
                      即将开始
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Results */}
      <section className="py-16 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold mb-10 text-center"
          >
            历史<span className="text-primary-light">战绩</span>
          </motion.h2>

          <div className="max-w-3xl mx-auto overflow-x-auto">
            <div className="min-w-[500px]">
              {/* Table header */}
              <div className="grid grid-cols-5 gap-4 pb-3 border-b border-white/10 mb-2 text-white/30 text-xs tracking-[0.1em] uppercase">
                <span>日期</span>
                <span>赛事</span>
                <span>对手</span>
                <span>比分</span>
                <span className="text-right">结果</span>
              </div>

              {pastResults.map((match, index) => (
                <motion.div
                  key={`${match.opponent}-${match.date}`}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-5 gap-4 py-3 border-b border-white/5 items-center hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-white/50 text-xs">{match.date}</span>
                  <span className="text-white/40 text-xs">{match.competition}</span>
                  <span className="text-white/80 text-sm">{match.opponent}</span>
                  <span className="text-white text-sm font-bold">{match.result}</span>
                  <span className="text-right">
                    <span
                      className={`inline-block text-xs px-3 py-1 rounded-full border ${
                        match.outcome === 'win'
                          ? 'border-green-500/30 text-green-400'
                          : match.outcome === 'draw'
                          ? 'border-yellow-500/30 text-yellow-400'
                          : 'border-red-500/30 text-red-400'
                      }`}
                    >
                      {match.outcome === 'win' ? '胜' : match.outcome === 'draw' ? '平' : '负'}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Summary */}
      <section className="py-16 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: '总场次', value: '5', suffix: '场' },
              { label: '胜场', value: '3', suffix: '胜', highlight: true },
              { label: '平局', value: '1', suffix: '平' },
              { label: '进球', value: '8', suffix: '球', highlight: true },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-secondary/50 border border-white/10 rounded-xl p-5 text-center"
              >
                <p className={`text-3xl md:text-4xl font-bold mb-1 ${stat.highlight ? 'text-primary-light' : 'text-white'}`}>
                  {stat.value}
                </p>
                <p className="text-white/40 text-xs">{stat.suffix}</p>
                <p className="text-white/30 text-[10px] mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Matches
