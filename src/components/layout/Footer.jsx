import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
            <span className="text-primary-light text-xs font-bold">⚽</span>
          </div>
          <span className="text-white/40 text-sm tracking-wider">
            © 2026 人文男足. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/about" className="text-white/40 hover:text-primary text-sm tracking-[0.15em] transition-colors">
            关于
          </Link>
          <Link to="/team" className="text-white/40 hover:text-primary text-sm tracking-[0.15em] transition-colors">
            队员
          </Link>
          <Link to="/training" className="text-white/40 hover:text-primary text-sm tracking-[0.15em] transition-colors">
            训练
          </Link>
          <Link to="/matches" className="text-white/40 hover:text-primary text-sm tracking-[0.15em] transition-colors">
            比赛
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer