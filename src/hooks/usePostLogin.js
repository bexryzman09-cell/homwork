import { useMutation } from "@tanstack/react-query"
import { postLoginFunc } from "../function/postLoginFunc"


export const usePostLogin = () => {


    const { mutate, isPending, isError, isSuccess } = useMutation({
        mutationFn: item => postLoginFunc(item),
        onError: (error) => {
            return error

        },
        onSuccess: (item) => {
            return item

        },
        mutationKey: ["post-login"]
    })
    return { mutate, isSuccess, isError, isPending, }
}