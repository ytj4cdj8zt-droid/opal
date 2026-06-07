import { motion } from 'framer-motion'

const weeklySchedule = [
  { day: '周一', sessions: [{ time: '06:30 - 07:30', type: '晨跑体能', location: '田径场' }] },
  { day: '周二', sessions: [{ time: '18:00 - 20:00', type: '技术训练', location: '足球场' }] },
  { day: '周三', sessions: [{ time: '18:00 - 20:00', type: '战术配合', location: '足球场' }] },
  { day: '周四', sessions: [{ time: '06:30 - 07:30', type: '力量训练', location: '体育馆' }] },
  { day: '周五', sessions: [{ time: '16:00 - 18:00', type: '队内对抗赛', location: '足球场' }] },
  { day: '周六', sessions: [{ time: '09:00 - 11:00', type: '专项训练', location: '足球场' }] },
  { day: '周日', sessions: [{ time: '休息日', type: '恢复调整', location: '—' }] },
]

const trainingPhilosophy = [
  {
    title: '体能基础',
    desc: '科学的体能训练方案，涵盖耐力、爆发力、敏捷性与核心力量，确保队员具备全场比赛的体能储备。',
  },
  {
    title: '技术打磨',
    desc: '传控、射门、盘带、头球等核心技术反复锤炼，在训练中追求每个动作的精准与高效。',
  },
  {
    title: '战术素养',
    desc: '阵型演练、定位球战术、攻防转换训练，培养团队的战术理解力与场上默契。',
  },
  {
    title: '团队精神',
    desc: '通过团队协作训练与集体活动，增强队员间的信任与凝聚力，打造真正的战斗集体。',
  },
]

function Training() {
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
            磨砺锋芒
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            训练安排
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            成功没有捷径，唯有日复一日的刻苦训练
          </motion.p>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="py-12 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold mb-10 text-center"
          >
            <span className="text-primary-light">每周</span>训练表
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {weeklySchedule.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className={`bg-dark-secondary/50 border border-white/10 rounded-xl p-5 hover:border-primary/30 transition-all ${
                  day.day === '周日' ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-primary-light text-sm font-bold tracking-[0.1em]">{day.day}</span>
                  {day.day === '周日' && (
                    <span className="text-white/20 text-[10px] border border-white/10 rounded-full px-2 py-0.5">REST</span>
                  )}
                </div>
                {day.sessions.map((s, i) => (
                  <div key={i} className="space-y-1">
                    <p className="text-white text-sm font-medium">{s.type}</p>
                    <p className="text-white/40 text-xs">{s.time}</p>
                    <p className="text-white/30 text-xs">📍 {s.location}</p>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Philosophy */}
      <section className="py-16 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold mb-12 text-center"
          >
            训练<span className="text-primary-light">理念</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {trainingPhilosophy.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-secondary/50 border border-white/10 rounded-xl p-6 hover:border-primary/30 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-dark border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors">
                    <span className="text-primary-light text-xs font-bold">{`0${index + 1}`}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold mb-2">{item.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold mb-6"
          >
            训练<span className="text-primary-light">场地</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto"
          >
            <div className="bg-dark-secondary/50 border border-white/10 rounded-xl p-6 inline-block">
              <p className="text-white/80 text-sm mb-2">📍 江南大学足球场</p>
              <p className="text-white/40 text-xs">无锡市滨湖区蠡湖大道1800号</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Training
