import apiClient from "./apiClient"


const ENDPOINT = {
 LOGIN: "auth/login",
}


const loginService = async(params, payload) => {
   const res = await apiClient.post(ENDPOINT.LOGIN, payload , {params})
   return res;
}

export const authService = {
  loginService
}