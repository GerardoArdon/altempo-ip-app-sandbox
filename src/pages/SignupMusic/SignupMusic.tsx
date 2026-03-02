import { useMemo } from 'react'
import { StepsProps } from '@/types'
import useHookSignupMusic from './hooks/useHookSignupMusic'
import {
  PassionClientCard,
  PersonalInformation,
  ServiceTypeClient
} from '../Signup/components'
import useSignupClientHook from '../Signup/hooks/useSignupClientHook'

const FirstStep: React.FC<StepsProps> = ({
  formik,
  totalSteps,
  next,
  prev
}) => (
  <ServiceTypeClient
    formik={formik}
    next={next}
    prev={prev}
    className="account-type"
    totalSteps={`1 de ${totalSteps}`}
    title={''}
    subtitle={''}
  />
)

const SecondFive: React.FC<StepsProps> = ({
  formik,
  totalSteps,
  rightChildComponent,
  successFetch,
  next,
  prev
}) => (
  <PersonalInformation
    totalSteps={`2 de ${totalSteps}`}
    className="estimate-client"
    formik={formik}
    next={next}
    prev={prev}
    rightChildComponent={rightChildComponent}
    successFetch={successFetch}
  />
)

const SignupMusic = () => {
  const totalSteps = 2
  const { formik, step, next, prev } = useHookSignupMusic(totalSteps)
  const { passionClient, setModalOpen } = useSignupClientHook({
    totalSteps
  })
  const PassionClientMemoized = useMemo(() => {
    return (
      <PassionClientCard
        passionClient={{
          id: 1,
          name: 'MUSICIAN',
          display_name: 'Músico',
          image:
            'https://altempo-develop-assets.s3.amazonaws.com/media/roles/unsplash_hxnBkzz9iL4_1.jpg',
          instrument_id: '1',
        }}
        setModalOpen={setModalOpen}
      />
    )
  }, [passionClient, setModalOpen])

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <FirstStep totalSteps="2" formik={formik} next={next} prev={prev} />
        )
      case 1:
        return (
          <SecondFive
            totalSteps="2"
            formik={formik}
            next={next}
            prev={prev}
            rightChildComponent={PassionClientMemoized}
          />
        )
    }
  }

  return <>{renderStep()}</>
}

export default SignupMusic
