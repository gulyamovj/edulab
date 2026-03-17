import React from 'react'
import Countdown from 'react-countdown'
import { useTranslation } from 'react-i18next'

type Props = {
  contact?: string
  type?: 'EMAIL' | 'PHONE'
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>
}

export default function Timer({ setIsActive }: Props) {
  const { t } = useTranslation()

  const renderer = ({ seconds }: { seconds: number }) => {
    return <span>{t('resendCode', { seconds })}</span>
  }

  return <Countdown date={Date.now() + 59000} autoStart renderer={renderer} onComplete={() => setIsActive(false)} />
}
