import { useDefaultLogin } from '@/hooks/request'
import { useMainStore } from '@/stores/main'
import axios, { AxiosError, type AxiosRequestConfig, type AxiosResponse } from 'axios'

export interface IAxiosResponse<T = unknown> {
  code: number
  data: T
  msg: string
}

//允许跨域携带cookie信息
axios.defaults.withCredentials = true
//设置超时
axios.defaults.timeout = 60000

axios.interceptors.request.use(
  async (config: any) => {
    config.baseURL = import.meta.env.VITE_BASE_API;
    // config.baseURL = '/'
    config.headers = {
      'Content-Type': 'application/json',
      ...config.headers,
    }
    //判断是否需要添加token
    const mainStore = useMainStore();
    var token = mainStore.token ?? '';
    if (!token) {
      token = await useDefaultLogin()
    }
    config.headers['Authorization'] = `Bearer ${token}`
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

axios.interceptors.response.use(
  async (response: AxiosResponse<IAxiosResponse>) => {
    var responseStatus = response.status
    var responseData = response.data

    var result: IAxiosResponse<any>
    if (responseStatus == 200) {
      result = { code: 200, data: responseData.data || responseData, msg: '' }
    } else if (responseStatus == 401) {
      result = { code: 401, data: responseData, msg: '' }
    } else {
      result = { code: responseStatus, data: responseData, msg: '' }
    }
    response.data = result
    return response
  },
  (error: AxiosError) => {
    console.log('axios error', error)
    const status = error.response?.status
    if (status == 400) {
      var errorResponseData: any = error.response?.data
      var errorMsg = error.message
      if (errorResponseData && errorResponseData?.msg) {
        errorMsg = errorResponseData?.msg
      }
      return { code: 400, data: errorResponseData, msg: errorMsg }
    }

    return { code: status, data: '网络请求失败', msg: error.message }
  },
)

export default axios
