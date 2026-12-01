import { useMutation } from "@tanstack/react-query"
import { postRegisterFunc } from "../function/postRegisterFunc"


export const usePostRegister = () => {


    const { mutate, isPending, isError, isSuccess } = useMutation({
        mutationFn: item => postRegisterFunc(item),
        onError: (error) => {
            return error

        },
        onSuccess: (item) => {
            return item

        },
        mutationKey: ["post-register"]
    })
    return { mutate, isSuccess, isError, isPending, }
}