import axios from "axios"
const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;
export const postLoginFunc = async function postLoginFunc(item) {

    try {
        const response = await axios.post(BASE_URL + "login",item,  {
            headers: {
                "Content-Type": "application/json", 
                "x-api-key": API_KEY,
            },
          
        })
        return response.data

    }
    catch (error) {
        console.error(error);
    }


}