import React, { useState } from 'react'
import StarRating from '@/components/StarRating'
import { DefaultButton } from '@/components/Buttons'
import { useTranslation } from 'react-i18next'

const ThumbUpIcon = ({ active }: { active?: boolean }) => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.33203 14.5833C2.33203 13.2946 3.3767 12.25 4.66536 12.25C6.59836 12.25 8.16536 13.817 8.16536 15.75V20.4167C8.16536 22.3497 6.59836 23.9167 4.66536 23.9167C3.3767 23.9167 2.33203 22.872 2.33203 21.5833V14.5833Z" stroke={active ? "#36DCDC" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.0598 9.10796L17.7491 10.1114C17.4945 10.9336 17.3673 11.3447 17.4651 11.6694C17.5444 11.932 17.7182 12.1585 17.9551 12.3075C18.248 12.4916 18.691 12.4916 19.5769 12.4916H20.0483C23.0467 12.4916 24.5459 12.4916 25.254 13.3792C25.3349 13.4806 25.4069 13.5885 25.4692 13.7016C26.0139 14.6914 25.3946 16.0249 24.156 18.6919C23.0193 21.1394 22.4509 22.3631 21.3956 23.0834C21.2936 23.153 21.1886 23.2188 21.081 23.2804C19.97 23.9173 18.5935 23.9173 15.8404 23.9173H15.2433C11.908 23.9173 10.2403 23.9173 9.20413 22.9134C8.16797 21.9094 8.16797 20.2935 8.16797 17.0619V15.926C8.16797 14.2277 8.16797 13.3786 8.46937 12.6014C8.77076 11.8241 9.34788 11.1851 10.5021 9.90696L15.2754 4.62131C15.3951 4.48875 15.455 4.42246 15.5078 4.37653C16.0004 3.94781 16.7607 3.99607 17.1914 4.48339C17.2376 4.5356 17.288 4.60888 17.3888 4.75545C17.5466 4.98471 17.6254 5.09935 17.6943 5.21291C18.3096 6.22964 18.4958 7.43741 18.2139 8.58399C18.1824 8.71206 18.1416 8.8441 18.0598 9.10796Z" stroke={active ? "#36DCDC" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const ThumbDownIcon = ({ active }: { active?: boolean }) => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.33203 13.4173C2.33203 14.706 3.3767 15.7507 4.66536 15.7507C6.59836 15.7507 8.16536 14.1837 8.16536 12.2507V7.58398C8.16536 5.65099 6.59836 4.08398 4.66536 4.08398C3.3767 4.08398 2.33203 5.12865 2.33203 6.41732V13.4173Z" stroke={active ? "#36DCDC" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.0598 18.8933L17.7491 17.89C17.4945 17.0677 17.3673 16.6566 17.4651 16.3319C17.5444 16.0693 17.7182 15.8428 17.9551 15.6938C18.248 15.5097 18.691 15.5097 19.5769 15.5097H20.0483C23.0467 15.5097 24.5459 15.5097 25.254 14.6221C25.3349 14.5208 25.4069 14.4128 25.4692 14.2997C26.0139 13.3099 25.3946 11.9764 24.156 9.30937C23.0193 6.86195 22.4509 5.63824 21.3956 4.91798C21.2936 4.84824 21.1886 4.78247 21.081 4.72082C19.97 4.08398 18.5935 4.08398 15.8404 4.08398H15.2433C11.908 4.08398 10.2403 4.08398 9.20413 5.08794C8.16797 6.09189 8.16797 7.70773 8.16797 10.9394V12.0753C8.16797 13.7736 8.16797 14.6227 8.46937 15.4C8.77076 16.1772 9.34788 16.8163 10.5021 18.0944L15.2754 23.38C15.3951 23.5126 15.455 23.5789 15.5078 23.6248C16.0004 24.0535 16.7607 24.0053 17.1914 23.518C17.2376 23.4657 17.288 23.3924 17.3888 23.2459C17.5466 23.0167 17.6254 22.902 17.6943 22.7883C18.3096 21.7717 18.4958 20.5639 18.2139 19.4174C18.1824 19.2893 18.1416 19.1572 18.0598 18.8933Z" stroke={active ? "#36DCDC" : "#6C6C7D"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

type Answer = {
    order_survey: number
    question: number
    score: 1 | 0
}

const FeedbackMusician: React.FC<{ dataOrder: any }> = ({ dataOrder }) => {
    const { t } = useTranslation('feedback')
    const [answers, setAnswers] = useState<Answer[]>([])
    const [score, setScore] = useState(0)
    const [comment, setComment] = useState('')
    console.log({dataOrder})

    const musico_asignado = dataOrder?.assings_musicprojects?.[0] || {}

    const handleSelect = (questionId: number, score: 1 | 0) => {
        setAnswers(prev => {
            const filtered = prev.filter(ans => ans.question !== questionId)
            return [
                ...filtered,
                { order_survey: 9, question: questionId, score }
            ]
        })
    }

    const getScore = (questionId: number) => {
        const found = answers.find(ans => ans.question === questionId)
        return found ? found.score : undefined
    }

    const handleFinish = () => {
        console.log('Star rating:', score)
        console.log('Comentario:', comment)
        console.log('Answers:', answers)
        alert('¡Datos enviados! (ver consola)')
    }

    const extraRatings = [
        { id: 1, label: t('common:ratings.service_offered') },
        { id: 2, label: t('common:ratings.arrived_on_time') },
        { id: 3, label: t('common:ratings.satisfied_attendees') },
        { id: 4, label: t('common:ratings.instrument_handling') }
    ]

    return (
        <div className="rounded-2xl p-6 w-full max-w-md mx-auto text-gray-900 bg-white shadow-md">
            <div className="flex flex-col items-center">
                {/* Avatar */}
                <div className="relative mb-2">
                    <img
                        src={musico_asignado?.cover_image}
                        alt="Inner Wave"
                        className="w-20 h-20 rounded-full border-4 border-white shadow"
                    />
                    {/* Verificado */}
                    <span className="absolute bottom-0 right-0 bg-white rounded-full p-1">
                        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-blue-500">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </span>
                </div>
                <div className="font-semibold text-lg text-gray-900">
                    {musico_asignado.name} <span className="inline-block align-middle ml-1 text-blue-500">✔️</span>
                </div>
                <div className="text-xl font-bold mt-2 mb-1 text-center text-gray-900">
                    {t('common:ratings.rate', { name: musico_asignado.name?.split(' ')[0] || t('common:ratings.musician', 'Músico') })}
                </div>
                <div className="text-gray-500 text-center text-sm mb-4">
                    {t('common:ratings.share_experience', { name: musico_asignado.name?.split(' ')[0] || t('common:ratings.musician', 'Músico') })}
                </div>
            </div>
            {/* Estrellas */}
            <div className="flex justify-center mb-4">
                <StarRating rating={score} onChange={setScore} size={40} />
            </div>
            {/* Comentarios */}
            <textarea
                className="w-full border rounded-lg p-2 mb-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-900"
                rows={3}
                placeholder={t('common:ratings.comments_placeholder')}
                value={comment}
                onChange={e => setComment(e.target.value)}
            />
            {/* Calificaciones extras */}
            <div className="mb-4">
                <div className="text-gray-500 text-xs mb-2">{t('common:ratings.extra_ratings')}</div>
                {extraRatings.map(({ id, label }) => (
                    <div key={id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                        <span className="text-sm">{label}</span>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => handleSelect(id, 1)}
                                className="focus:outline-none"
                            >
                                <ThumbUpIcon active={getScore(id) === 1} />
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSelect(id, 0)}
                                className="focus:outline-none"
                            >
                                <ThumbDownIcon active={getScore(id) === 0} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {/* Botón finalizar */}
            <DefaultButton
                className="!bg-[#36DCDC] hover:bg-primary-dark text-white !text-sm font-semibold py-2 rounded-full transition !px-6 mx-auto"
                onClick={handleFinish}
            >
                {t('common:ratings.finish')}
            </DefaultButton>
        </div>
    )
}

export default FeedbackMusician