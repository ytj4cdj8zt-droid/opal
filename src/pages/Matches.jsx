import { motion } from 'framer-motion'

const upcomingMatches = [
  {
    id: 1,
    opponent: '生工男足',
    type: '校际联赛',
    date: '2026年6月15日',
    time: '15:00',
    location: '江南大学西北足球场',
    status: 'upcoming',
    score: '2 : 6',
  },
  {
    id: 2,
    opponent: '医学院男足',
    type: '校际联赛',
    date: '2026年7月1日',
    time: '14:00',
    location: '江南大学西北足球场',
    status: 'upcoming',
    score: '1 : 1',
  },
  {
    id: 3,
    opponent: '自动化男足',
    type: '校际联赛',
    date: '2026年7月8日',
    time: '16:00',
    location: '江南大学西北足球场',
    status: 'upcoming',
    score: '1 : 2',
  },
]

const pastResults = [
  { opponent: '化工男足', result: '2 : 2', outcome: 'draw', date: '2024.05.20', competition: '校际联赛' },
  { opponent: '生法联队', result: '2 : 0', outcome: 'win', date: '2022.05.10', competition: '校际联赛' },
  { opponent: '理学院男足', result: '5 : 0', outcome: 'win', date: '2022.04.25', competition: '校际联赛' },
  { opponent: '环土男足', result: '0 : 1', outcome: 'loss', date: '2022.04.18', competition: '校际联赛' },
  { opponent: '纺服男足', result: '5 : 5', outcome: 'draw', date: '2021.11.08', competition: '校际联赛' },
]

function Matches() {
  return (
    <div className="min-h-screen bg-dark">
      {/* 分区一：Matches Hero */}
      <section
        id="section-1"
        className="relative min-h-screen overflow-hidden bg-dark"
      >
        {/* 背景图案层 */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/training-player-clean.png)',
            backgroundRepeat: 'repeat',
            backgroundSize: '300px auto',
            backgroundPosition: 'center',
          }}
        />

        {/* 文字区域 - 居中显示 */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-8 md:px-16 lg:px-24">
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-primary-light text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
            >
              MATCHES
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl md:text-6xl lg:text-7xl font-medium text-white"
              style={{ fontFamily: "'Audiowide', sans-serif" }}
            >
              Match Schedule
            </motion.h1>
          </div>
        </div>
      </section>

      {/* 分区二：近期战绩 + 历史战绩 */}
      <section id="section-2" className="flex flex-col items-center justify-center min-h-screen px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto w-full">
          {/* Upcoming Matches */}
          <div className="mb-16 md:mb-24">
            <div className="flex items-center gap-3 mb-10 justify-center">
              <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold"
              >
                近期<span className="text-primary-light">战绩</span>
              </motion.h2>
            </div>

            <div className="space-y-5 max-w-4xl mx-auto">
              {upcomingMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-dark-secondary/50 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-all group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    {/* Match type */}
                    <div className="flex-shrink-0">
                      <div className="bg-dark border border-primary/20 rounded-xl px-5 py-4 text-center group-hover:border-primary transition-colors">
                        <span className="text-primary-light text-sm md:text-base font-bold tracking-[0.1em]">{match.type}</span>
                      </div>
                    </div>

                    {/* Match info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-white text-xl md:text-2xl font-bold">人文男足</span>
                        <span className="text-white/20 text-base md:text-lg">VS</span>
                        <span className="text-white/60 text-xl md:text-2xl">{match.opponent}</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-white/40 text-sm md:text-base">
                        <span>📅 2026年</span>
                        <span>📍 {match.location}</span>
                      </div>
                    </div>

                    {/* Status badge */}
                    <div className="flex-shrink-0">
                      <span className="inline-block border border-primary/30 text-primary-light text-sm md:text-base px-5 py-2.5 rounded-full">
                        {match.score || '即将开始'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Past Results */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
            >
              历史<span className="text-primary-light">战绩</span>
            </motion.h2>

            <div className="max-w-4xl mx-auto overflow-x-auto">
              <div className="min-w-[600px]">
                {/* Table header */}
                <div className="grid grid-cols-5 gap-4 pb-3 border-b border-white/10 mb-2 text-white/30 text-sm tracking-[0.1em] uppercase">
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
                    className="grid grid-cols-5 gap-4 py-4 border-b border-white/5 items-center hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-white/50 text-sm">{match.date}</span>
                    <span className="text-white/40 text-sm">{match.competition}</span>
                    <span className="text-white/80 text-base md:text-lg">{match.opponent}</span>
                    <span className="text-white text-base md:text-lg font-bold">{match.result}</span>
                    <span className="text-right">
                      <span
                        className={`inline-block text-sm px-4 py-1.5 rounded-full border ${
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
        </div>
      </section>

    </div>
  )
}

export default Matches
