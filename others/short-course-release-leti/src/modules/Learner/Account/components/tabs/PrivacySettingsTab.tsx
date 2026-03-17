import { ComingSoon } from '@/assets/images/illustrations'
import { EmptyState } from '@/new_components'
import { useTranslation } from 'react-i18next'

export function PrivacySettingsTab() {
  const { t } = useTranslation()
  return <EmptyState image={ComingSoon} title={t('comingSoon')} description={t('comingSoonDesc')} />
}
