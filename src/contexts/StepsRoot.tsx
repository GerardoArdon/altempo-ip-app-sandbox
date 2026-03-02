import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { STEPS_DEFINITION, useStepsContext } from '@/contexts/ProviderMenuEvent'

const StepsRoot: React.FC = () => {
    const location = useLocation()
    const { setCurrentStep } = useStepsContext()

    // Sync current step with route
    useEffect(() => {
        const match = STEPS_DEFINITION.find(def => location.pathname.startsWith(def.route))
        if (match) setCurrentStep(match.key)
    }, [location.pathname, setCurrentStep])

    return <Outlet />
}

export default StepsRoot
