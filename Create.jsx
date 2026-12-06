import { useState, useRef, useEffect } from 'react'
import { 
  User, 
  Briefcase, 
  Code2, 
  GraduationCap, 
  Sparkles, 
  Download,
  Plus,
  Trash2,
  Eye,
  Save,
  FileText,
  Layout
} from 'lucide-react'
import html2pdf from 'html2pdf.js'
import { useTheme } from '../context/ThemeContext'
import { t } from '../i18n'

const initialData = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
  skills: '',
  experience: [
    { company: '', role: '', period: '', description: '' }
  ],
  education: [
    { school: '', degree: '', period: '' }
  ],
  projects: [
    { name: '', tech: '', description: '', link: '' }
  ],
  coverLetter: ''
}

const skillSuggestions = [
  'React', 'JavaScript', 'TypeScript', 'Vue', 'Angular', 'Node.js',
  'Python', 'Django', 'Flask', 'HTML', 'CSS', 'Tailwind CSS',
  'Git', 'GitHub', 'Vite', 'Next.js', 'MongoDB', 'PostgreSQL',
  'Figma', 'UI/UX', 'REST API', 'GraphQL', 'Docker', 'Linux'
]

export default function Create() {
  const { lang } = useTheme()
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('skillforge-resume')
    return saved ? JSON.parse(saved) : initialData
  })
  const [activeTab, setActiveTab] = useState('edit')
  const [template, setTemplate] = useState('modern')
  const [showCover, setShowCover] = useState(false)
  const [savedMsg, setSavedMsg] = useState(false)
  const previewRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('skillforge-resume', JSON.stringify(data))
  }, [data])

  const updateField = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const updateArrayItem = (arrayName, index, field, value) => {
    setData(prev => {
      const arr = [...prev[arrayName]]
      arr[index] = { ...arr[index], [field]: value }
      return { ...prev, [arrayName]: arr }
    })
  }

  const addArrayItem = (arrayName, emptyItem) => {
    setData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], emptyItem]
    }))
  }

  const removeArrayItem = (arrayName, index) => {
    setData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }))
  }

  const improveWithAI = () => {
    const improved = { ...data }
    
    if (!data.summary || data.summary.length < 30) {
      improved.summary = lang === 'ru' 
        ? "Результативный и мотивированный IT-специалист. Люблю работать с современными технологиями и постоянно развиваться."
        : lang === 'en'
        ? "Results-driven and motivated IT specialist. Passionate about modern technologies and continuous growth."
        : "Natijador va o‘rganishga intiluvchan IT mutaxassisi. Zamonaviy texnologiyalar bilan ishlashni yaxshi ko‘raman va doimiy rivojlanishga intilaman."
    } else if (!data.summary.includes('natijador') && !data.summary.includes('Results') && !data.summary.includes('Результатив')) {
      improved.summary = data.summary + (lang === 'en' 
        ? " Strong team player with excellent problem-solving skills."
        : lang === 'ru'
        ? " Сильный командный игрок с отличными навыками решения проблем."
        : " Natijador va jamoaviy ishlarda yuqori natijalarga erishaman.")
    }

    if (data.skills) {
      const skillsArr = data.skills.split(',').map(s => s.trim()).filter(Boolean)
      improved.skills = skillsArr.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')
    }

    // Improve experience descriptions
    improved.experience = data.experience.map(exp => {
      if (exp.description && exp.description.length < 40) {
        return {
          ...exp,
          description: exp.description + (lang === 'en' 
            ? " Contributed to team success and delivered quality results."
            : lang === 'ru'
            ? " Внёс вклад в успех команды и добился качественных результатов."
            : " Jamoa muvaffaqiyatiga hissa qo‘shdim va sifatli natijalar berdim.")
        }
      }
      return exp
    })

    setData(improved)
    alert(lang === 'ru' ? "✅ ИИ улучшил тексты!" : lang === 'en' ? "✅ AI improved the texts!" : "✅ AI matnlarni yaxshiladi!")
  }

  const generateCoverLetter = () => {
    const name = data.fullName || (lang === 'en' ? 'Candidate' : 'Nomzod')
    const title = data.title || 'Developer'
    
    const letter = lang === 'ru' 
      ? `Уважаемый работодатель,\n\nМеня зовут ${name}, я ${title}. С большим интересом рассматриваю возможность присоединиться к вашей команде.\n\nЯ имею опыт работы с современными технологиями и стремлюсь создавать качественные продукты. Готов внести свой вклад в развитие компании.\n\nБуду рад обсудить детали на собеседовании.\n\nС уважением,\n${name}`
      : lang === 'en'
      ? `Dear Hiring Manager,\n\nMy name is ${name}, and I am a ${title}. I am excited about the opportunity to join your team.\n\nI have experience with modern technologies and am passionate about building quality products. I am ready to contribute to your company's growth.\n\nI look forward to discussing this opportunity further.\n\nBest regards,\n${name}`
      : `Hurmatli ish beruvchi,\n\nMening ismim ${name}, men ${title}man. Sizning jamoangizga qo‘shilish imkoniyatini katta qiziqish bilan ko‘rib chiqyapman.\n\nZamonaviy texnologiyalar bilan ishlash tajribam bor va sifatli mahsulotlar yaratishga intilaman. Kompaniya rivojiga o‘z hissamni qo‘shishga tayyorman.\n\nSuhbatda batafsil muhokama qilishni xohlayman.\n\nHurmat bilan,\n${name}`
    
    setData(prev => ({ ...prev, coverLetter: letter }))
    setShowCover(true)
  }

  const downloadPDF = () => {
    const element = previewRef.current
    if (!element) return

    const opt = {
      margin: 0.4,
      filename: `${data.fullName || 'resume'}_SkillForge.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    }

    html2pdf().set(opt).from(element).save()
  }

  const saveData = () => {
    localStorage.setItem('skillforge-resume', JSON.stringify(data))
    setSavedMsg(true)
    setTimeout(() => setSavedMsg(false), 2000)
  }

  const fillDemo = () => {
    setData({
      fullName: 'Azizbek Karimov',
      title: 'Frontend Developer',
      email: 'azizbek@example.com',
      phone: '+998 90 123 45 67',
      location: 'Toshkent, O‘zbekiston',
      summary: 'React va zamonaviy frontend texnologiyalari bilan ishlaydigan junior developer. Foydalanuvchi interfeyslarini chiroyli va qulay qilib yaratishni yaxshi ko‘raman.',
      skills: 'React, JavaScript, TypeScript, Tailwind CSS, Git, HTML, CSS, Vite',
      experience: [
        {
          company: 'CoddyCamp',
          role: 'Frontend Intern',
          period: '2025 — hozirgi',
          description: 'React asosida loyihalar ishlab chiqish, UI komponentlar yaratish va team bilan ishlash.'
        }
      ],
      education: [
        {
          school: 'CoddyCamp IT Academy',
          degree: 'Frontend Development',
          period: '2025 — 2026'
        }
      ],
      projects: [
        {
          name: 'SkillForge',
          tech: 'React, Tailwind, Vite',
          description: 'AI yordamida resume va portfolio generatsiya qiluvchi platforma',
          link: 'https://skillforge.uz'
        },
        {
          name: 'Todo App',
          tech: 'React, LocalStorage',
          description: 'Oddiy va qulay vazifalar boshqaruv ilovasi',
          link: ''
        }
      ],
      coverLetter: ''
    })
  }

  const addSkillSuggestion = (skill) => {
    const current = data.skills ? data.skills.split(',').map(s => s.trim()) : []
    if (!current.includes(skill)) {
      updateField('skills', [...current, skill].filter(Boolean).join(', '))
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{t(lang, 'createTitle')}</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">{t(lang, 'createSubtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={fillDemo}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {t(lang, 'demoData')}
          </button>
          <button
            onClick={improveWithAI}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-sm font-medium hover:bg-violet-200 dark:hover:bg-violet-900/60 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            {t(lang, 'aiImprove')}
          </button>
          <button
            onClick={generateCoverLetter}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/60 transition-colors"
          >
            <FileText className="w-4 h-4" />
            {t(lang, 'coverLetter')}
          </button>
          <button
            onClick={saveData}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-sm font-medium hover:bg-emerald-200 dark:hover:bg-emerald-900/60 transition-colors"
          >
            <Save className="w-4 h-4" />
            {savedMsg ? '✓' : t(lang, 'saveLocal')}
          </button>
          <button
            onClick={downloadPDF}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium shadow-lg shadow-violet-200 dark:shadow-violet-900/40 hover:shadow-violet-300 transition-all"
          >
            <Download className="w-4 h-4" />
            {t(lang, 'downloadPdf')}
          </button>
        </div>
      </div>

      {/* Template switcher */}
      <div className="flex items-center gap-3 mb-6">
        <Layout className="w-4 h-4 text-slate-500" />
        <span className="text-sm text-slate-600 dark:text-slate-400">{t(lang, 'template')}:</span>
        <button
          onClick={() => setTemplate('modern')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            template === 'modern' 
              ? 'bg-violet-600 text-white' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          {t(lang, 'modern')}
        </button>
        <button
          onClick={() => setTemplate('classic')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            template === 'classic' 
              ? 'bg-violet-600 text-white' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          {t(lang, 'classic')}
        </button>
      </div>

      {/* Mobile tabs */}
      <div className="lg:hidden flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
            activeTab === 'edit' ? 'bg-violet-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
          }`}
        >
          {t(lang, 'edit')}
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
            activeTab === 'preview' ? 'bg-violet-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
          }`}
        >
          <Eye className="w-4 h-4" />
          {t(lang, 'preview')}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className={`${activeTab === 'preview' ? 'hidden lg:block' : ''}`}>
          <div className="space-y-6">
            {/* Personal */}
            <Section title={t(lang, 'personalInfo')} icon={<User className="w-5 h-5" />}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label={t(lang, 'fullName')} value={data.fullName} onChange={v => updateField('fullName', v)} placeholder="Azizbek Karimov" />
                <Input label={t(lang, 'jobTitle')} value={data.title} onChange={v => updateField('title', v)} placeholder="Frontend Developer" />
                <Input label={t(lang, 'email')} value={data.email} onChange={v => updateField('email', v)} placeholder="email@example.com" />
                <Input label={t(lang, 'phone')} value={data.phone} onChange={v => updateField('phone', v)} placeholder="+998 90 123 45 67" />
                <Input label={t(lang, 'location')} value={data.location} onChange={v => updateField('location', v)} placeholder="Toshkent" className="sm:col-span-2" />
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t(lang, 'aboutMe')}</label>
                <textarea
                  value={data.summary}
                  onChange={e => updateField('summary', e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-violet-400 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-900 outline-none transition-all text-sm"
                  placeholder="..."
                />
              </div>
            </Section>

            {/* Skills */}
            <Section title={t(lang, 'skills')} icon={<Code2 className="w-5 h-5" />}>
              <Input 
                label={t(lang, 'skillsHint')} 
                value={data.skills} 
                onChange={v => updateField('skills', v)} 
                placeholder="React, JavaScript, Tailwind..." 
              />
              <div className="flex flex-wrap gap-1.5 mt-3">
                {skillSuggestions.slice(0, 12).map(skill => (
                  <button
                    key={skill}
                    onClick={() => addSkillSuggestion(skill)}
                    className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-violet-100 dark:hover:bg-violet-900/40 hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
                  >
                    + {skill}
                  </button>
                ))}
              </div>
            </Section>

            {/* Experience */}
            <Section title={t(lang, 'experience')} icon={<Briefcase className="w-5 h-5" />}>
              {data.experience.map((exp, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 mb-3 relative">
                  {data.experience.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('experience', i)}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Input label={t(lang, 'company')} value={exp.company} onChange={v => updateArrayItem('experience', i, 'company', v)} />
                    <Input label={t(lang, 'role')} value={exp.role} onChange={v => updateArrayItem('experience', i, 'role', v)} />
                    <Input label={t(lang, 'period')} value={exp.period} onChange={v => updateArrayItem('experience', i, 'period', v)} placeholder="2024 — 2025" />
                  </div>
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t(lang, 'description')}</label>
                    <textarea
                      value={exp.description}
                      onChange={e => updateArrayItem('experience', i, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none text-sm"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => addArrayItem('experience', { company: '', role: '', period: '', description: '' })}
                className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 font-medium hover:text-violet-700"
              >
                <Plus className="w-4 h-4" /> {t(lang, 'add')}
              </button>
            </Section>

            {/* Education */}
            <Section title={t(lang, 'education')} icon={<GraduationCap className="w-5 h-5" />}>
              {data.education.map((edu, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 mb-3 relative">
                  {data.education.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('education', i)}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Input label={t(lang, 'school')} value={edu.school} onChange={v => updateArrayItem('education', i, 'school', v)} />
                    <Input label={t(lang, 'degree')} value={edu.degree} onChange={v => updateArrayItem('education', i, 'degree', v)} />
                    <Input label={t(lang, 'period')} value={edu.period} onChange={v => updateArrayItem('education', i, 'period', v)} placeholder="2023 — 2026" />
                  </div>
                </div>
              ))}
              <button
                onClick={() => addArrayItem('education', { school: '', degree: '', period: '' })}
                className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 font-medium hover:text-violet-700"
              >
                <Plus className="w-4 h-4" /> {t(lang, 'add')}
              </button>
            </Section>

            {/* Projects */}
            <Section title={t(lang, 'projects')} icon={<Code2 className="w-5 h-5" />}>
              {data.projects.map((proj, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 mb-3 relative">
                  {data.projects.length > 1 && (
                    <button
                      onClick={() => removeArrayItem('projects', i)}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Input label={t(lang, 'projectName')} value={proj.name} onChange={v => updateArrayItem('projects', i, 'name', v)} />
                    <Input label={t(lang, 'technologies')} value={proj.tech} onChange={v => updateArrayItem('projects', i, 'tech', v)} />
                    <Input label={t(lang, 'link')} value={proj.link} onChange={v => updateArrayItem('projects', i, 'link', v)} placeholder="https://..." className="sm:col-span-2" />
                  </div>
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{t(lang, 'description')}</label>
                    <textarea
                      value={proj.description}
                      onChange={e => updateArrayItem('projects', i, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none text-sm"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => addArrayItem('projects', { name: '', tech: '', description: '', link: '' })}
                className="inline-flex items-center gap-1.5 text-sm text-violet-600 dark:text-violet-400 font-medium hover:text-violet-700"
              >
                <Plus className="w-4 h-4" /> {t(lang, 'add')}
              </button>
            </Section>

            {/* Cover Letter */}
            {showCover && (
              <Section title={t(lang, 'coverLetter')} icon={<FileText className="w-5 h-5" />}>
                <textarea
                  value={data.coverLetter}
                  onChange={e => updateField('coverLetter', e.target.value)}
                  rows={8}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-violet-400 focus:ring-2 focus:ring-violet-100 outline-none transition-all text-sm"
                />
              </Section>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className={`${activeTab === 'edit' ? 'hidden lg:block' : ''}`}>
          <div className="sticky top-24">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden dark-glow">
              <div className="bg-slate-100 dark:bg-slate-800 px-4 py-2.5 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">Resume Preview</span>
              </div>
              
              <div ref={previewRef} className="p-8 bg-white min-h-[600px]">
                <ResumePreview data={data} template={template} lang={lang} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({ title, icon, children }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="text-violet-600 dark:text-violet-400">{icon}</div>
        <h2 className="font-semibold text-slate-900 dark:text-white">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Input({ label, value, onChange, placeholder, className = '' }) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-violet-400 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-900 outline-none transition-all text-sm"
      />
    </div>
  )
}

function ResumePreview({ data, template, lang }) {
  const skills = data.skills ? data.skills.split(',').map(s => s.trim()).filter(Boolean) : []
  const isClassic = template === 'classic'

  return (
    <div className={`text-slate-800 ${isClassic ? 'font-serif' : ''}`}>
      {/* Header */}
      <div className={`pb-4 mb-5 ${isClassic ? 'border-b border-slate-300 text-center' : 'border-b-2 border-violet-600'}`}>
        <h1 className={`font-bold text-slate-900 ${isClassic ? 'text-3xl tracking-wide' : 'text-2xl'}`}>
          {data.fullName || 'Ismingiz'}
        </h1>
        <p className={`mt-0.5 ${isClassic ? 'text-slate-600 italic' : 'text-violet-600 font-medium'}`}>
          {data.title || 'Lavozimingiz'}
        </p>
        <div className={`flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-slate-600 ${isClassic ? 'justify-center' : ''}`}>
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-5">
          <h2 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isClassic ? 'text-slate-800 border-b border-slate-200 pb-1' : 'text-violet-700'}`}>
            {lang === 'ru' ? 'О себе' : lang === 'en' ? 'About' : 'O‘zim haqimda'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">{data.summary}</p>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-5">
          <h2 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isClassic ? 'text-slate-800 border-b border-slate-200 pb-1' : 'text-violet-700'}`}>
            {lang === 'ru' ? 'Навыки' : lang === 'en' ? 'Skills' : 'Ko‘nikmalar'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <span key={i} className={`px-2.5 py-1 text-xs font-medium rounded-lg ${isClassic ? 'bg-slate-100 text-slate-700' : 'bg-violet-50 text-violet-700'}`}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {data.experience.some(e => e.company || e.role) && (
        <div className="mb-5">
          <h2 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isClassic ? 'text-slate-800 border-b border-slate-200 pb-1' : 'text-violet-700'}`}>
            {lang === 'ru' ? 'Опыт' : lang === 'en' ? 'Experience' : 'Ish tajribasi'}
          </h2>
          <div className="space-y-3">
            {data.experience.filter(e => e.company || e.role).map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">{exp.role || 'Lavozim'}</p>
                    <p className="text-sm text-slate-600">{exp.company}</p>
                  </div>
                  <span className="text-xs text-slate-500 whitespace-nowrap">{exp.period}</span>
                </div>
                {exp.description && (
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{exp.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.some(e => e.school || e.degree) && (
        <div className="mb-5">
          <h2 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isClassic ? 'text-slate-800 border-b border-slate-200 pb-1' : 'text-violet-700'}`}>
            {lang === 'ru' ? 'Образование' : lang === 'en' ? 'Education' : 'Ta’lim'}
          </h2>
          <div className="space-y-2">
            {data.education.filter(e => e.school || e.degree).map((edu, i) => (
              <div key={i} className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-sm">{edu.degree || 'Yo‘nalish'}</p>
                  <p className="text-sm text-slate-600">{edu.school}</p>
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.some(p => p.name) && (
        <div className="mb-5">
          <h2 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isClassic ? 'text-slate-800 border-b border-slate-200 pb-1' : 'text-violet-700'}`}>
            {lang === 'ru' ? 'Проекты' : lang === 'en' ? 'Projects' : 'Loyihalar'}
          </h2>
          <div className="space-y-3">
            {data.projects.filter(p => p.name).map((proj, i) => (
              <div key={i}>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm">{proj.name}</p>
                  {proj.tech && (
                    <span className={`text-xs px-2 py-0.5 rounded ${isClassic ? 'bg-slate-100 text-slate-600' : 'text-violet-600 bg-violet-50'}`}>
                      {proj.tech}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-sm text-slate-600 mt-0.5">{proj.description}</p>
                )}
                {proj.link && (
                  <a href={proj.link} className="text-xs text-violet-600 hover:underline">{proj.link}</a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cover Letter */}
      {data.coverLetter && (
        <div className="mt-6 pt-5 border-t border-slate-200">
          <h2 className={`text-sm font-bold uppercase tracking-wider mb-2 ${isClassic ? 'text-slate-800' : 'text-violet-700'}`}>
            {lang === 'ru' ? 'Сопроводительное письмо' : lang === 'en' ? 'Cover Letter' : 'Cover Letter'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">{data.coverLetter}</p>
        </div>
      )}

      {/* Empty state */}
      {!data.fullName && !data.summary && skills.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <p className="text-sm">Ma’lumotlarni kiriting — resume shu yerda ko‘rinadi</p>
        </div>
      )}
    </div>
  )
}
