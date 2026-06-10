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
      {/* 分区一：Training Program Hero */}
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
              TRAINING
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-5xl md:text-6xl lg:text-7xl font-medium text-white"
              style={{ fontFamily: "'Audiowide', sans-serif" }}
            >
              Training Program
            </motion.h1>
          </div>
        </div>
      </section>

      {/* 分区二：现有训练内容 */}
      <section id="section-2">
        {/* Hero Banner */}
        <section className="relative flex items-center justify-center py-24 md:py-32 px-6 md:px-12 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,79,0,0.08),transparent_70%)]" />
          <div className="relative max-w-[1440px] mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-primary-light text-sm tracking-[0.3em] uppercase mb-4"
            >
              磨砺锋芒
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white"
            >
              训练安排
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-white/50 text-lg max-w-2xl mx-auto"
            >
              成功没有捷径，唯有日复一日的刻苦训练
            </motion.p>
          </div>
        </section>

        {/* Weekly Schedule */}
        <section className="flex items-center justify-center min-h-screen px-6 md:px-12">
          <div className="max-w-[1440px] mx-auto w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold mb-10 text-center text-white"
            >
              <span className="text-primary-light">每周</span>训练表
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {weeklySchedule.map((day, index) => (
                <motion.div
                  key={day.day}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className={`bg-dark-secondary/50 border border-white/10 rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-all text-center ${
                    day.day === '周日' ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-center justify-center mb-4">
                    <span className="text-primary-light text-lg md:text-xl font-bold tracking-[0.1em]">{day.day}</span>
                    {day.day === '周日' && (
                      <span className="ml-2 text-white/20 text-xs border border-white/10 rounded-full px-2 py-0.5">REST</span>
                    )}
                  </div>
                  {day.sessions.map((s, i) => (
                    <div key={i} className="space-y-2">
                      <p className="text-white text-base md:text-lg font-semibold">{s.type}</p>
                      <p className="text-white/50 text-sm md:text-base">{s.time}</p>
                      <p className="text-white/40 text-xs md:text-sm">📍 {s.location}</p>
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Training Philosophy */}
        <section className="flex items-center justify-center min-h-screen px-6 md:px-12 border-t border-white/5">
          <div className="max-w-[1440px] mx-auto w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center text-white"
            >
              训练<span className="text-primary-light">理念</span>
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {trainingPhilosophy.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-dark-secondary/50 border border-white/10 rounded-2xl p-8 md:p-10 hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-dark border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors">
                      <span className="text-primary-light text-base md:text-lg font-bold">{`0${index + 1}`}</span>
                    </div>
                    <div>
                      <h3 className="text-white text-xl md:text-2xl font-bold mb-3">{item.title}</h3>
                      <p className="text-white/50 text-base md:text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="flex items-center justify-center min-h-screen px-6 md:px-12 border-t border-white/5">
          <div className="max-w-[1440px] mx-auto text-center w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-white"
            >
              训练<span className="text-primary-light">场地</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="max-w-xl mx-auto"
            >
              <div className="bg-dark-secondary/50 border border-white/10 rounded-2xl p-8 md:p-10 inline-block">
                <p className="text-white/80 text-lg md:text-xl mb-3">📍 江南大学西北足球场</p>
                <p className="text-white/40 text-sm md:text-base">无锡市滨湖区蠡湖大道1800号</p>
              </div>
            </motion.div>
          </div>
        </section>
      </section>
    </div>
  )
}

export default Training
