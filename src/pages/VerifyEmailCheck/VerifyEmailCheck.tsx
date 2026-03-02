import { useNavigate } from 'react-router-dom'
import cn from 'classnames'
import { Buttons, Spinner, Inputs } from '@/components'
import { useAuthStore } from '@/store/authStore'
import useVerifyEmailCheck from './hooks/useVerifyEmailCheck'
import styles from './styles'

import AltempoIcon from '@assets/icons/altempo.svg?react'

const VerifyEmailCheck = () => {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const { 
        status, 
        message, 
        isLoading, 
        checkVerificationStatus, 
        sendEmail, 
        loadingSend,
        isEditingEmail,
        newEmail,
        emailError,
        isUpdatingEmail,
        handleEmailChange,
        updateEmail,
        toggleEditEmail
    } = useVerifyEmailCheck()

    return (
        <div className={styles()}>
            <div className="icon-container">
                <AltempoIcon className="altempo-icon" />
            </div>
            <div className="content" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
                <div className="message-container">
                    <h2 className={cn('heading-4')}>{message.title}</h2>
                    <span className={cn('paragraph-base', 'message-description', status)}>
                        {message.description}
                    </span>
                    {user?.email && !isEditingEmail && (
                        <div style={{ marginTop: '12px', textAlign: 'center' }}>
                            <p className="paragraph-base" style={{ color: '#666', marginBottom: '8px' }}>
                                Correo actual: <strong>{user.email}</strong>
                            </p>
                            <button
                                onClick={toggleEditEmail}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: '#36DCDC',
                                    textDecoration: 'underline',
                                    cursor: 'pointer',
                                    fontSize: '14px'
                                }}
                                disabled={status === 'success'}
                            >
                                ¿Correo incorrecto? Cambiar correo
                            </button>
                        </div>
                    )}
                </div>

                {isEditingEmail && (
                    <div style={{ width: '100%', maxWidth: '400px', marginTop: '8px' }}>
                        <Inputs.Text
                            label="Nuevo correo electrónico"
                            name="newEmail"
                            type="email"
                            value={newEmail}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleEmailChange(e.target.value)}
                            error={emailError}
                            disabled={isUpdatingEmail}
                            placeholder="correo@ejemplo.com"
                        />
                        <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                            <Buttons.OutlineButton
                                onClick={toggleEditEmail}
                                type="button"
                                disabled={isUpdatingEmail}
                                style={{ flex: 1 }}
                            >
                                Cancelar
                            </Buttons.OutlineButton>
                            <Buttons.DefaultButton
                                onClick={updateEmail}
                                type="button"
                                disabled={isUpdatingEmail || !newEmail.trim()}
                                style={{ backgroundColor: "#36DCDC", flex: 1 }}
                            >
                                {isUpdatingEmail ? (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                                        <div style={{ 
                                            width: '16px', 
                                            height: '16px', 
                                            border: '2px solid white', 
                                            borderTop: '2px solid transparent', 
                                            borderRadius: '50%',
                                            animation: 'spin 1s linear infinite'
                                        }}></div>
                                        Actualizando...
                                    </div>
                                ) : (
                                    'Actualizar correo'
                                )}
                            </Buttons.DefaultButton>
                        </div>
                    </div>
                )}

                <div className="spinner-container">{isLoading && <Spinner />}</div>
                
                {!isEditingEmail && (
                    <>
                        <Buttons.DefaultButton
                            onClick={checkVerificationStatus}
                            type="button"
                            className="go-to-signin-button"
                            disabled={isLoading || status === 'success'}
                            style={{ backgroundColor: "#36DCDC", padding: "12px" }}
                        >
                            {status === 'success' ? 'Verificado' : 'He verificado mi correo'}
                        </Buttons.DefaultButton>
                        <Buttons.DefaultButton
                            onClick={sendEmail}
                            type="button"
                            className="go-to-signin-button"
                            disabled={loadingSend || status === 'success'}
                            style={{ backgroundColor: "#36DCDC", padding: "12px" }}
                        >
                            Reenviar correo
                        </Buttons.DefaultButton>
                    </>
                )}
                
                {status === 'error' && !isEditingEmail && (
                    <Buttons.DefaultButton
                        onClick={() => {
                            navigate('/logout')
                        }}
                        type="button"
                        className="go-to-signin-button self-center"
                    >
                        Ir a iniciar sesión
                    </Buttons.DefaultButton>
                )}
            </div>
        </div>
    )
}

export default VerifyEmailCheck
