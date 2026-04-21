import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE = 'http://localhost:5000'

export const useAPI = (url, method = 'GET', data = null) => {
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const config = {
          method,
          url: `${API_BASE}${url}`,
          ...(data && { data })
        }
        const result = await axios(config)
        setResponse(result.data)
        setError(null)
      } catch (err) {
        setError(err.response?.data?.message || 'An error occurred')
        setResponse(null)
      } finally {
        setLoading(false)
      }
    }

    if (method === 'GET') {
      fetchData()
    }
  }, [url, method])

  const execute = async (customData = null) => {
    try {
      setLoading(true)
      const config = {
        method,
        url: `${API_BASE}${url}`,
        ...(customData && { data: customData })
      }
      const result = await axios(config)
      setResponse(result.data)
      setError(null)
      return result.data
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'An error occurred'
      setError(errorMsg)
      return null
    } finally {
      setLoading(false)
    }
  }

  return { response, loading, error, execute }
}
