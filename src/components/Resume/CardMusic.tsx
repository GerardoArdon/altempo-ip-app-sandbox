import React, { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  OptimizedImage,
  StarRating,
  Buttons
} from '@/components'
import Checkmark from '@assets/icons/checkmark.svg?react'
import ImageProfile from '@assets/images/image-profile.webp'
import { useAuthStore } from '@/store/authStore'
import { AccountTypes } from '@/enums/accountTypes.enum'
import { api } from '@/services/apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import { toast } from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import ConfirmModal from '@/components/Modals/ConfirmModal/ConfirmModal'

interface MusicProject {
  id: number
  name: string
  slug: string
  description: string
  profile_image: string
  score: number
  biography: string
  is_verified?: boolean
  status?: string
}

interface CardMusicProps {
  musician: MusicProject
  categoryId?: number
  assignedStatus?: string
}

const CardMusic: React.FC<CardMusicProps> = ({ musician, categoryId, assignedStatus }) => {
  const { id, name, profile_image: profileImage, score, is_verified: isVerified, status } = musician
  const [searchParams] = useSearchParams()
  const urlId = searchParams.get('id')
  const user = useAuthStore((state) => state.user)
  const musicProjectId = useAuthStore((state) => state.musicProjectId)
  const isMusician = user?.accountType === AccountTypes.MUSICIAN
  const isTalentHunter = user?.accountType === AccountTypes.TALENT_HUNTER
  const isOwnCard = isMusician && musicProjectId === id
  const isConfirmed = assignedStatus === 'accepted' || status === 'accepted'
  const { t } = useTranslation('common')

  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectNotes, setRejectNotes] = useState('')
  const [loading, setLoading] = useState(false)

  // Construir URL con query params si existen
  const profileUrl = useMemo(() => {
    const baseUrl = `/profile/musician/${id}`
    const params = new URLSearchParams()

    if (urlId) {
      params.append('id', urlId)
    }

    // Solo agregar category_id si existe y no es 0
    if (categoryId && categoryId !== 0) {
      params.append('category_id', categoryId.toString())
    }

    const queryString = params.toString()
    return queryString ? `${baseUrl}?${queryString}` : baseUrl
  }, [id, urlId, categoryId])
  // Usar imagen optimizada o placeholder
  const imageSrc = useMemo(() => profileImage || ImageProfile, [profileImage])

  const handleAccept = async () => {
    if (!urlId) return
    try {
      setLoading(true)
      const response = await api.patch(`/api/orders/${encodeURIComponent(urlId)}/music-projects/`, {
        status: 'accepted',
        notes: ''
      })
      if (isSuccessStatusCode(response.status)) {
        toast.success(t('notificacions.hiringAccepted'))
        setShowConfirmModal(false)
        window.location.reload()
      } else {
        toast.error(t('notificacions.hiringAcceptError'))
      }
    } catch {
      toast.error(t('notificacions.hiringAcceptError'))
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async () => {
    if (!urlId) return
    if (!rejectNotes.trim()) {
      toast.error(t('notificacions.hiringRejectNotesRequired'))
      return
    }
    try {
      setLoading(true)
      const response = await api.patch(`/api/orders/${encodeURIComponent(urlId)}/music-projects/`, {
        status: 'rejected',
        notes: rejectNotes.trim()
      })
      if (isSuccessStatusCode(response.status)) {
        toast.success(t('notificacions.hiringRejected'))
        setShowRejectModal(false)
        setRejectNotes('')
        window.location.reload()
      } else {
        toast.error(t('notificacions.hiringRejectError'))
      }
    } catch {
      toast.error(t('notificacions.hiringRejectError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Link
        to={profileUrl}
        className='musicos p-3 rounded-lg border border-gray-200 bg-purple-50 cursor-pointer transition-all duration-200 hover:border-purple-300 hover:bg-purple-100 block no-underline'
      >
        <div className="flex">
          <div className="relative w-[50px] h-[50px] rounded-full overflow-hidden flex-shrink-0">
            {profileImage ? (
              <OptimizedImage
                className="card-image w-full h-full rounded-full object-cover"
                src={imageSrc}
                alt={name}
                loading="lazy"
                blur
              />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
            )}
          </div>
          <div className="ml-2 flex flex-col w-full">
            <div className="flex justify-between items-center">
              <p className="text-sm">{name}</p>
              {isVerified && <Checkmark />}
            </div>
            <div className="flex justify-start">
              <StarRating rating={score} />
            </div>
          </div>
        </div>

        <div className="flex justify-start mt-2">
          {isOwnCard ? (
            isConfirmed ? (
              <div className="mx-auto">
                <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 rounded-full px-3 py-1.5">
                  {t('labels.musicianConfirmed')}
                </span>
              </div>
            ) : (
              <div className="flex gap-2 mx-auto">
                <Buttons.DefaultButton
                  className="!bg-[#36DCDC] !px-3 !py-1.5 !text-xs"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setShowConfirmModal(true)
                  }}
                >
                  <span className="text-[#023939] font-semibold">{t('buttons.confirmHiring')}</span>
                </Buttons.DefaultButton>
                <Buttons.OutlineButton
                  className="!px-3 !py-1.5 !text-xs !border-red-300 !bg-white"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setShowRejectModal(true)
                  }}
                >
                  <span className="text-red-600 font-semibold">{t('buttons.rejectHiring')}</span>
                </Buttons.OutlineButton>
              </div>
            )
          ) : (
            isTalentHunter && isConfirmed ? (
              <div className="mx-auto">
                <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 rounded-full px-3 py-1.5">
                  {t('labels.musicianConfirmed')}
                </span>
              </div>
            ) : (
              <Buttons.OutlineButton
                className="!px-3 !py-1.5 !text-xs !border-gray-300 !bg-white mx-auto"
              >
                <span className="text-gray-700">{t('buttons.viewProfile')}</span>
              </Buttons.OutlineButton>
            )
          )}
        </div>
      </Link>

      {/* Modal de confirmación para aceptar */}
      <ConfirmModal
        open={showConfirmModal}
        title={t('modals.acceptHiring.title')}
        description={t('modals.acceptHiring.description')}
        confirmText={t('buttons.confirm')}
        cancelText={t('buttons.cancel')}
        onConfirm={handleAccept}
        onCancel={() => setShowConfirmModal(false)}
        loading={loading}
      />

      {/* Modal de confirmación para rechazar (con textarea) */}
      <ConfirmModal
        open={showRejectModal}
        title={t('modals.rejectHiring.title')}
        description={t('modals.rejectHiring.description')}
        confirmText={t('buttons.rejectHiring')}
        cancelText={t('buttons.cancel')}
        onConfirm={handleReject}
        onCancel={() => {
          setShowRejectModal(false)
          setRejectNotes('')
        }}
        loading={loading}
      >
        <textarea
          className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-main-500 focus:border-transparent"
          rows={3}
          placeholder={t('modals.rejectHiring.notesPlaceholder')}
          value={rejectNotes}
          onChange={(e) => setRejectNotes(e.target.value)}
        />
      </ConfirmModal>
    </>
  )
}

export default CardMusic
