import { api } from './apiService'
import { isSuccessStatusCode } from '@/utils/apiUtils'

// Estructura de una respuesta individual
export interface SurveyAnswer {
  order_survey: number
  slug: string
  value: string | string[]
  comment?: string
}

// Payload completo para enviar
export interface SurveyAnswersPayload {
  answers: SurveyAnswer[]
}

// Respuesta del servidor (ajustar según lo que devuelva realmente)
export interface SurveySubmissionResponse {
  message?: string
  // Agregar otros campos según la respuesta real del endpoint
}

// Respuesta individual de una answer guardada
export interface SurveyAnswerItem {
  id: number
  value: number | string | (string | number)[]
  comment: string
  order_survey: number
  question: number
}

// Respuesta del GET surveys
export interface SurveyResponse {
  order_survey_id: number
  // Agregar otros campos si son necesarios
}

class FeedbackApi {
  /**
   * Obtiene la información de la encuesta de una orden
   * @param orderNumber - Número de orden (ej: "ORD-20260101-00002")
   */
  static async getSurvey(orderNumber: string) {
    try {
      const response = await api.get<SurveyResponse>(
        `/orders/${orderNumber}/surveys/`
      )
      
      return {
        success: isSuccessStatusCode(response.status),
        status: response.status,
        data: response.data
      }
    } catch (error) {
      console.error('Error fetching survey:', error)
      throw error
    }
  }
  /**
   * Obtiene las respuestas ya enviadas de una encuesta
   * @param orderNumber - Número de orden (ej: "ORD-20260101-00002")
   */
  static async getAnswers(orderNumber: string) {
    try {
      const response = await api.get<any>(
        `/orders/${orderNumber}/surveys/answers/`
      )
      const raw = response.data
      const list = Array.isArray(raw) ? raw : (raw?.results || raw?.answers || [])
      return {
        success: isSuccessStatusCode(response.status),
        status: response.status,
        data: list as SurveyAnswerItem[]
      }
    } catch (error) {
      console.error('Error fetching survey answers:', error)
      throw error
    }
  }

  /**
   * Envía las respuestas de la encuesta al servidor
   * @param orderNumber - Número de orden (ej: "ORD-20260101-00002")
   * @param payload - Objeto con el array de respuestas
   */
  static async submitSurveyAnswers(
    orderNumber: string,
    payload: SurveyAnswersPayload
  ) {
    try {
      const response = await api.post<SurveySubmissionResponse>(
        `/orders/${orderNumber}/survey-answers/`,
        payload
      )
      
      return {
        success: isSuccessStatusCode(response.status),
        status: response.status,
        data: response.data
      }
    } catch (error) {
      console.error('Error submitting survey answers:', error)
      throw error
    }
  }
}

export default FeedbackApi
