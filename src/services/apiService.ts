import { useAuthStore } from '@/store/authStore'
import { ApiResponse } from '@/types/api.model'
import i18n from 'i18next'

const { ATP_API_DOMAIN_URL } = atpenv

export class ApiService {
  private static instance: ApiService
  private baseURL: string

  private constructor() {
    this.baseURL = ATP_API_DOMAIN_URL
  }

  public static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService()
    }
    return ApiService.instance
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json'
    }

    const token = useAuthStore.getState().accessToken
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    // Add current language to headers
    const currentLanguage = i18n.language || 'es'
    headers['Accept-Language'] = currentLanguage

    return headers
  }

  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const status = response.status

    if (status === 401) {
      useAuthStore.getState().logout()
      const isSigninEndpoint = response.url.endsWith('/signin')
      if (!isSigninEndpoint) {
        window.location.href = '/signin'
      }
      throw new Error('Unauthorized')
    }

    let data
    const contentType = response.headers.get('content-type')

    if (contentType?.includes('application/json')) {
      data = await response.json()
    } else {
      data = await response.text()
    }

    if (!response.ok) {
      return {
        data,
        status,
        message: data.message || 'An error occurred'
      }
    }

    return {
      data,
      status
    }
  }

  private createUrl(endpoint: string, params?: Record<string, string>): string {
    const url = new URL(endpoint, this.baseURL)
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value)
      })
    }
    
    return url.toString()
  }

  public async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders()
    })
    return this.handleResponse<T>(response)
  }

  public async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data)
    })
    return this.handleResponse<T>(response)
  }

  public async postFormData<T>(
    endpoint: string,
    formData: FormData
  ): Promise<ApiResponse<T>> {
    const token = useAuthStore.getState().accessToken
    const headers: HeadersInit = {}

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    // Add current language to headers
    const currentLanguage = i18n.language || 'es'
    headers['Accept-Language'] = currentLanguage

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers,
      body: formData
    })
    return this.handleResponse<T>(response)
  }

  public async patchFormData<T>(
    endpoint: string,
    formData: FormData
  ): Promise<ApiResponse<T>> {
    const token = useAuthStore.getState().accessToken
    const headers: HeadersInit = {}

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    // Add current language to headers
    const currentLanguage = i18n.language || 'es'
    headers['Accept-Language'] = currentLanguage

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PATCH',
      headers,
      body: formData
    })
    return this.handleResponse<T>(response)
  }

  public async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const url = this.createUrl(endpoint)
    const response = await fetch(url, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data)
    })
    return this.handleResponse<T>(response)
  }

  public async patch<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    const url = this.createUrl(endpoint)
    const response = await fetch(url, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data)
    })
    return this.handleResponse<T>(response)
  }

  public async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    const url = this.createUrl(endpoint)
    
    const response = await fetch(url, {
      method: 'DELETE',
      headers: this.getHeaders()
    })
    return this.handleResponse<T>(response)
  }
}

export const api = ApiService.getInstance()
