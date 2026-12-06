import { Link, useLocation } from 'react-router-dom'
import { Sparkles, FileText, Briefcase, Moon, Sun, Snowflake, Languages } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { t } from '../i18n'

export default function Navbar() {
  const location = useLocation()
  const { darkMode, toggleDark, lang, setLang, snowEnabled, toggleSnow } = useTheme()

  const isActive = (path) => location.pathname === path

  const cycleLang = () => {
    const langs = ['uz', 'ru', 'en']
    const next = langs[(langs.indexOf(lang) + 1) % langs.length]
    setLang(next)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 theme-transition">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-200 dark:shadow-violet-900/40 group-hover:shadow-violet-300 transition-shadow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-700 to-indigo-700 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
              SkillForge
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {t(lang, 'home')}
            </Link>
            <Link
              to="/create"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                isActive('/create') 
                  ? 'bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">{t(lang, 'create')}</span>
            </Link>
            <Link
              to="/portfolio"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                isActive('/portfolio') 
                  ? 'bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span className="hidden sm:inline">{t(lang, 'portfolio')}</span>
            </Link>

            {/* Controls */}
            <div className="flex items-center gap-1 ml-2 pl-2 border-l border-slate-200 dark:border-slate-700">
              <button
                onClick={cycleLang}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Language"
              >
                <Languages className="w-4 h-4" />
              </button>
              <button
                onClick={toggleSnow}
                className={`p-2 rounded-lg transition-colors ${
                  snowEnabled 
                    ? 'text-sky-500 bg-sky-50 dark:bg-sky-900/30' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title="Snow"
              >
                <Snowflake className="w-4 h-4" />
              </button>
              <button
                onClick={toggleDark}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Theme"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
