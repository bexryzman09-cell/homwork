import { useMutation } from '@tanstack/react-query'
import axiosInstance from '../config/axios'

export const usePostRegister = () => {
  return useMutation({
    mutationFn: async (userData) => {
      const { data } = await axiosInstance.post('/register', userData)
      return data
    },
  })
}