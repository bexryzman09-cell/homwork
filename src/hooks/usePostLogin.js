import { useMutation } from '@tanstack/react-query'
import axiosInstance from '../config/axios'

export const usePostLogin = () => {
  return useMutation({
    mutationFn: async (userData) => {
      const { data } = await axiosInstance.post('/login', userData)
      return data
    },
  })
}