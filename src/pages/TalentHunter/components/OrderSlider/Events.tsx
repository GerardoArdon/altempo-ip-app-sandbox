import { useTranslation } from 'react-i18next';
import EventPoint from './EventPoint'
import { useStepsContext, ORDER_STATUS_TO_STEP } from "@/contexts/ProviderMenuEvent"

const dictionary = {
    "conceptualization": 1,
    "scouting": 2,
    "execution": 3,
    "event_completed": 4
}

interface StateType {
    type: 1 | 2 | 3;
    subStepIndex?: number;
}

interface Step {
    id: string;
    name: string;
    key: 'conceptualization' | 'scouting' | 'execution' | 'event_completed';
    type: StateType;
    info: string;
    children: Array<{
        slug: string;
        name: string;
        info: string;
    }>;
}


const Events = ({ status }: { status: string }) => {
    const { t } = useTranslation(['functionality'])

    const stepsCtx = (() => {
        try { return useStepsContext() } catch { return undefined }
    })()

    const getChildrenForStep = (stepKey: 'conceptualization' | 'scouting' | 'execution' | 'event_completed'): string[] => {
        if (!stepsCtx) return []
        const stepDef = stepsCtx.steps.find(s => s.key === stepKey)
        return stepDef?.children || []
    }

    const getStatus = (step: 'conceptualization' | 'scouting' | 'execution' | 'event_completed', children: string | string[]): StateType => {
        // Validar que el status existe en el mapeo
        const statusMapping = ORDER_STATUS_TO_STEP[status]
        if (!statusMapping) {
            // Si no existe el mapping, retornar el primer step como current
            return dictionary[step] === 1 ? { type: 2, subStepIndex: 1 } : { type: 3 }
        }

        // Si todos los children están completados, el step está completo
        const stepKey = dictionary[statusMapping.step] || 1
        const subCurrent = statusMapping.childSlug
        const subStepIndex = children.indexOf(subCurrent as string) + 1

        if (dictionary[step] < stepKey) return { type: 1 }
        // Si es el step actual, marcarlo como current
        if (dictionary[step] === stepKey) return { type: 2, subStepIndex }
        // De lo contrario, es upcoming
        return { type: 3 }
    }

    const pasos: Step[] = [
        {
            id: '01',
            key: 'conceptualization',
            name: t('functionality:stepper.conceptualization.name'),
            info: t('functionality:stepper.conceptualization.info'),
            type: getStatus('conceptualization', getChildrenForStep('conceptualization')),
            children: t('functionality:stepper.conceptualization.child', { returnObjects: true }) as any[]
        },
        {
            id: '02',
            key: 'scouting',
            name: t('functionality:stepper.scouting.name'),
            info: t('functionality:stepper.scouting.info'),
            type: getStatus('scouting', getChildrenForStep('scouting')),
            children: t('functionality:stepper.scouting.child', { returnObjects: true }) as any[]
        },
        {
            id: '03',
            key: 'execution',
            name: t('functionality:stepper.execution.name'),
            info: t('functionality:stepper.execution.info'),
            type: getStatus('execution', getChildrenForStep('execution')),
            children: t('functionality:stepper.execution.child', { returnObjects: true }) as any[]
        },
        {
            id: '04',
            key: 'event_completed',
            name: t('functionality:stepper.event_completed.name'),
            info: t('functionality:stepper.event_completed.info'),
            type: getStatus('event_completed', getChildrenForStep('event_completed')),
            children: t('functionality:stepper.event_completed.child', { returnObjects: true }) as any[]
        },
    ]

    return (
        <>
            {pasos?.map((paso, idx) => (
                <EventPoint
                    key={idx}
                    id={idx + 1}
                    title={paso.name}
                    type={paso.type}
                    status={status}
                    stepKey={paso.key}
                    steps={paso?.children?.length}
                />
            ))}
        </>
    )
}

export default Events