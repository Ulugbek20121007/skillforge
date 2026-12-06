import { Link } from 'react-router-dom'
import { 
  Sparkles, 
  FileText, 
  Zap, 
  Download, 
  Globe, 
  CheckCircle2,
  ArrowRight,
  Star
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { t } from '../i18n'

export default function Home() {
  const { lang } = useTheme()

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
      title: t(lang, 'feature1'),
      desc: t(lang, 'feature1Desc')
    },
    {
      icon: <Sparkles className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
      title: t(lang, 'feature2'),
      desc: t(lang, 'feature2Desc')
    },
    {
      icon: <Download className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
      title: t(lang, 'feature3'),
      desc: t(lang, 'feature3Desc')
    },
    {
      icon: <Globe className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
      title: t(lang, 'feature4'),
      desc: t(lang, 'feature4Desc')
    }
  ]

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-violet-200/40 dark:bg-violet-800/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-200/30 dark:bg-indigo-800/15 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300 text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-violet-500 text-violet-500" />
              CoddyCamp Start Up Arena 2026
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
              {t(lang, 'heroTitle1')}{' '}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
                {t(lang, 'heroTitle2')}
              </span>
              {' '}{t(lang, 'heroTitle3')}
              <br />{t(lang, 'heroTitle4')}
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl mx-auto">
              {t(lang, 'heroDesc')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/create"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold text-lg shadow-xl shadow-violet-200 dark:shadow-violet-900/40 hover:shadow-violet-300 hover:scale-[1.02] transition-all"
              >
                <FileText className="w-5 h-5" />
                {t(lang, 'createResume')}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-lg border border-slate-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-500 hover:bg-violet-50 dark:hover:bg-slate-700 transition-all"
              >
                {t(lang, 'viewPortfolio')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{t(lang, 'whyTitle')}</h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">{t(lang, 'whySubtitle')}</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div 
              key={i}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-violet-100 dark:hover:border-violet-800 transition-all float-animation"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-900/40 flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">{t(lang, 'howTitle')}</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">{t(lang, 'howSubtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: t(lang, 'step1'), desc: t(lang, 'step1Desc') },
              { step: "02", title: t(lang, 'step2'), desc: t(lang, 'step2Desc') },
              { step: "03", title: t(lang, 'step3'), desc: t(lang, 'step3Desc') }
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="text-5xl font-black text-violet-100 dark:text-violet-900/50 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-10 sm:p-14 text-center text-white relative overflow-hidden dark-glow">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t(lang, 'ctaTitle')}
            </h2>
            <p className="text-violet-100 text-lg mb-8 max-w-xl mx-auto">
              {t(lang, 'ctaDesc')}
            </p>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-violet-700 font-semibold text-lg hover:bg-violet-50 transition-colors shadow-lg"
            >
              <CheckCircle2 className="w-5 h-5" />
              {t(lang, 'ctaBtn')}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center text-slate-500 dark:text-slate-400 text-sm">
          <p>{t(lang, 'footer')}</p>
        </div>
      </footer>
    </div>
  )
}
