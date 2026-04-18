import prisma from '@/lib/prisma'
import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{ locale: string; id: string }>
}

export async function generateStaticParams() {
  return [{ locale: 'ja' }, { locale: 'zh' }, { locale: 'en' }]
}

async function getStudyProgram(id: string) {
  try {
    return await prisma.studyAbroad.findUnique({
      where: { id },
    })
  } catch {
    return null
  }
}

export default async function StudyDetailPage({ params }: Props) {
  const { locale, id } = await params
  setRequestLocale(locale)
  
  const program = await getStudyProgram(id)
  if (!program) {
    notFound()
  }
  
  const t = await getTranslations('study')

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Link 
        href={`/${locale}/study`}
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← {t('title')}に戻る
      </Link>

      {program.imageUrl && (
        <img 
          src={program.imageUrl} 
          alt={program.schoolName}
          className="w-full h-64 object-cover rounded-lg mb-6"
        />
      )}

      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {program.schoolName}
      </h1>
      <p className="text-lg text-gray-600 mb-6">{program.programName}</p>

      <div className="bg-white rounded-lg p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-gray-500">所在地</span>
            <p className="font-medium">{program.location}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">期間</span>
            <p className="font-medium">{program.duration}</p>
          </div>
          {program.tuition && (
            <div>
              <span className="text-sm text-gray-500">学費</span>
              <p className="font-medium">¥{program.tuition.toLocaleString()}</p>
            </div>
          )}
          {program.livingCost && (
            <div>
              <span className="text-sm text-gray-500">生活費</span>
              <p className="font-medium">¥{program.livingCost.toLocaleString()}</p>
            </div>
          )}
        </div>

        {program.language && program.language.length > 0 && (
          <div>
            <span className="text-sm text-gray-500">対応言語</span>
            <div className="flex gap-2 mt-1">
              {program.language.map(lang => (
                <span key={lang} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        )}

        {program.requirements && program.requirements.length > 0 && (
          <div>
            <span className="text-sm text-gray-500">応募条件</span>
            <div className="flex flex-wrap gap-2 mt-1">
              {program.requirements.map(req => (
                <span key={req} className="bg-gray-100 px-2 py-1 rounded text-sm">
                  {req}
                </span>
              ))}
            </div>
          </div>
        )}

        {program.description && (
          <div>
            <span className="text-sm text-gray-500">説明</span>
            <p className="mt-1">{program.description}</p>
          </div>
        )}

        {program.sourceUrl && (
          <div>
            <span className="text-sm text-gray-500">出典</span>
            <a 
              href={program.sourceUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline block mt-1"
            >
              {program.sourceSite}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}