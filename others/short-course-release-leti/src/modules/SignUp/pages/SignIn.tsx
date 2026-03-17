import { Fragment, useState } from 'react'
import { CodeVerificationStep } from './components/AuthFlow/CodeVerificationStep'
import { UserInformationStep } from './components/AuthFlow/UserInformationStep'
import { PhoneNumberStep } from './components/AuthFlow/PhoneNumberStep'

export function SignIn() {
  const [step, setStep] = useState<'phone' | 'code' | 'userInfo'>('phone')
  const [submittedPhone, setSubmittedPhone] = useState<string>('')

  const goToCodeStep = (submittedPhone: string) => {
    setSubmittedPhone(submittedPhone)
    setStep('code')
  }

  const goToUserInfoStep = () => {
    setStep('userInfo')
  }

  const goBackToPhone = () => {
    setStep('phone')
  }

  return (
    <Fragment>
      <section className='flex w-full gap-[--space-x2] p-[--space-x4] !pt-[20vh] lg:p-[--space-x10]'>
        <div className='mx-auto flex w-full max-w-[450px] flex-col rounded-lg bg-[--background-surface-1]'>
          {step === 'phone' && <PhoneNumberStep onSuccess={goToCodeStep} />}

          {step === 'code' && (
            <CodeVerificationStep phoneNumber={submittedPhone} onBack={goBackToPhone} onSuccess={goToUserInfoStep} />
          )}
          {step === 'userInfo' && <UserInformationStep phoneNumber={submittedPhone} onBack={goBackToPhone} />}
        </div>
      </section>
    </Fragment>
  )
}
