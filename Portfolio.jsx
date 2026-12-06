import { Link } from 'react-router-dom'
import { 
  Github, 
  ExternalLink, 
  Code2, 
  Sparkles,
  ArrowRight
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { t } from '../i18n'

export default function Portfolio() {
  const { lang } = useTheme()

  const profile = {
    name: 'Azizbek Karimov',
    title: 'Frontend Developer',
    bio: lang === 'ru' 
      ? 'Junior-разработчик, работающий с React и современными веб-технологиями. Люблю создавать красивые и удобные интерфейсы.'
      : lang === 'en'
      ? 'Junior developer working with React and modern web technologies. Passionate about creating beautiful and user-friendly interfaces.'
      : 'React va zamonaviy web texnologiyalari bilan ishlaydigan junior developer. Foydalanuvchi tajribasini yaxshilash va chiroyli interfeyslar yaratishni yaxshi ko‘raman.',
    location: 'Toshkent, O‘zbekiston',
    skills: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Vite', 'Git', 'HTML/CSS'],
    projects: [
      {
        name: 'SkillForge',
        description: lang === 'ru'
          ? 'Платформа для генерации профессиональных резюме и портфолио с помощью ИИ. Создана для CoddyCamp Start Up Arena 2026.'
          : lang === 'en'
          ? 'AI-powered platform for generating professional resumes and portfolios. Built for CoddyCamp Start Up Arena 2026.'
          : 'AI yordamida professional resume va portfolio generatsiya qiluvchi platforma. CoddyCamp Start Up Arena 2026 uchun yaratilgan.',
        tech: ['React', 'Tailwind', 'Vite', 'html2pdf'],
        link: '#',
        github: '#'
      },
      {
        name: 'TaskMaster',
        description: lang === 'ru'
          ? 'Простое и удобное приложение для управления задачами. Работает на LocalStorage, поддерживает drag & drop.'
          : lang === 'en'
          ? 'Simple and convenient task management app. Works with LocalStorage, supports drag & drop.'
          : 'Oddiy va qulay vazifalar boshqaruv ilovasi. LocalStorage asosida ishlaydi, drag & drop qo‘llab-quvvatlaydi.',
        tech: ['React', 'CSS Modules'],
        link: '#',
        github: '#'
      },
      {
        name: 'Weather App',
        description: lang === 'ru'
          ? 'Минималистичное приложение для просмотра погоды в реальном времени. Использует OpenWeather API.'
          : lang === 'en'
          ? 'Minimalistic real-time weather app. Uses OpenWeather API.'
          : 'Real-time ob-havo ma’lumotlarini ko‘rsatuvchi minimalistik ilova. OpenWeather API dan foydalanadi.',
        tech: ['React', 'API', 'Tailwind'],
        link: '#',
        github: '#'
      }
    ]
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-4xl font-bold">
              {profile.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-1">{profile.name}</h1>
              <p className="text-violet-200 text-lg mb-3">{profile.title}</p>
              <p className="text-violet-100 max-w-xl leading-relaxed">{profile.bio}</p>
              <p className="text-violet-200 text-sm mt-3">{profile.location}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* Skills */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            {t(lang, 'mySkills')}
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill, i) => (
              <span 
                key={i}
                className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            {t(lang, 'myProjects')}
          </h2>
          <div className="grid gap-5">
            {profile.projects.map((project, i) => (
              <div 
                key={i}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md hover:border-violet-200 dark:hover:border-violet-800 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{project.name}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, j) => (
                        <span key={j} className="px-2.5 py-1 bg-violet-50 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-xs font-medium rounded-lg">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <a 
                      href={project.github}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                      title="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a 
                      href={project.link}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-950/40 dark:to-indigo-950/40 rounded-2xl p-8 text-center border border-violet-100 dark:border-violet-900/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{t(lang, 'createYourPortfolio')}</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-5">{t(lang, 'createYourPortfolioDesc')}</p>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-200 dark:shadow-violet-900/40 hover:shadow-violet-300 transition-all"
          >
            {t(lang, 'start')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  )
}
