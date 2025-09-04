export const useApi = () => {
  const config = useRuntimeConfig()
  
  const api = $fetch.create({
    baseURL: config.public.apiBase,
    onRequest({ request, options }) {
      // Add auth headers, etc.
    },
    onRequestError({ request, options, error }) {
      console.error('Request error:', error)
    },
    onResponse({ request, response, options }) {
      // Handle response
    },
    onResponseError({ request, response, options }) {
      console.error('Response error:', response.status, response.body)
    }
  })

  return { api }
}