// Diccionario de acciones para cada child de los steps
// Cada acción puede ser una función o un link

type StepAction = {
    type: 'function' | 'link';
    action: (() => void) | string;
    // Para links dinámicos, guardamos la configuración base
    basePath?: string;
    additionalParams?: Record<string, string>;
};

// Función helper para construir URLs con parámetros existentes - ahora se llama dinámicamente
export const buildUrlWithParams = (basePath: string, additionalParams?: Record<string, string>): string => {
    const searchParams = new URLSearchParams(window.location.search);

    // Añadir parámetros adicionales si existen
    if (additionalParams) {
        Object.entries(additionalParams).forEach(([key, value]) => {
            searchParams.set(key, value);
        });
    }

    const params = searchParams.toString();
    return params ? `${basePath}?${params}` : basePath;
};

// Configuración estática de los step actions
export const stepActionsConfig: Record<string, { type: 'function' | 'link'; basePath?: string; additionalParams?: Record<string, string>; action?: () => void }> = {
    // Conceptualización
    conceptualization_brief_completed: {
        type: 'link',
        basePath: '/order',
    },

    // Scouting
    scouting_talent_recommended: {
        type: 'link',
        basePath: '/musics',
    },
    scouting_availability_confirmed: {
        type: 'link',
        basePath: '/order',
        additionalParams: { view: "confirm_music" },
    },
    scouting_logistics_reviewed: {
        type: 'link',
        basePath: '/order',
        additionalParams: { view: "scouting" },
    },

    // Ejecución
    execution_payments_completed: {
        type: 'link',
        basePath: '/payment',
    },
    execution_artist_checkin_completed: {
        type: 'link',
        basePath: '/order',
        additionalParams: { view: "checkin" },
    },

    // Evento completado
    event_completed_success: {
        type: 'function',
        action: () => {
            // TODO: Implementar acción para "Evento completado con éxito"
        },
    },
    event_completed_project_closed: {
        type: 'link',
        basePath: '/order',
        additionalParams: { view: "closed" },
    },
    event_completed_feedback_collected: {
        type: 'link',
        basePath: '/feedback',
    },
};

// Getter dinámico para obtener stepActions con URLs actualizadas
export const getStepAction = (slug: string): StepAction | undefined => {
    const config = stepActionsConfig[slug];
    if (!config) return undefined;

    if (config.type === 'link' && config.basePath) {
        return {
            type: 'link',
            action: buildUrlWithParams(config.basePath, config.additionalParams),
        };
    }

    return {
        type: config.type,
        action: config.action || (() => {}),
    };
};

// Objeto proxy para mantener compatibilidad con código existente
// Genera las URLs dinámicamente al acceder a cada propiedad
export const stepActions: Record<string, StepAction> = new Proxy({} as Record<string, StepAction>, {
    get(_, slug: string) {
        return getStepAction(slug);
    },
    has(_, slug: string) {
        return slug in stepActionsConfig;
    },
});

// Función helper para ejecutar una acción
export const executeStepAction = (slug: string) => {
    const stepAction = getStepAction(slug);
    if (!stepAction) {
        console.warn(`No action found for slug: ${slug}`);
        return;
    }

    if (stepAction.type === 'function' && typeof stepAction.action === 'function') {
        stepAction.action();
    } else if (stepAction.type === 'link' && typeof stepAction.action === 'string') {
        window.location.href = stepAction.action;
    }
};
