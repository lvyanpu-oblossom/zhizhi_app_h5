import axios, { type IAxiosResponse } from '@/api/axios'
import { useMainStore } from '@/stores/main'
import { nanoid } from 'nanoid'

export async function useGet(url: string, query?: any): Promise<IAxiosResponse<any>> {
    return useRequest('GET', url, null, query)
}

export async function usePost(url: string, data?: any, query?: any): Promise<IAxiosResponse<any>> {
    return useRequest('POST', url, data, query)
}

export async function usePatch(url: string, data?: any, query?: any): Promise<IAxiosResponse<any>> {
    return useRequest('PATCH', url, data, query)
}

export async function useRequest(method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH', url: string, data?: any, query?: any, requestConfig?: { 'Content-Type': string } | undefined): Promise<IAxiosResponse<any>> {
    let response: IAxiosResponse<any> = { code: -1, msg: '', data: null }

    const resp = await axios.request<IAxiosResponse<any>>({
        method: method,
        url: url,
        data: data,
        params: query,
        headers: requestConfig,
    })

    if (resp.status == 200) {
        var responseData = resp.data
        response = { ...response, ...responseData }
    } else {
        response = { ...response, ...resp }
    }
    console.log('response', response)

    return response
}

/// 登录获取token
/// @returns token
export async function useDefaultLogin(): Promise<string> {
    const mainStore = useMainStore();
    console.log('app', import.meta.env.VITE_APP_ID)
    var response = await fetch(`${import.meta.env.VITE_ACCOUNT_API}/account/visitor/login`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json" // 设置请求头，表明发送的是JSON数据
        },
        body: JSON.stringify({
            'app': import.meta.env.VITE_APP_ID,
            'device_name': mainStore.getDeviceId()
        })
    }).then((res) => res.json());
    var responseData = response.data;
    mainStore.setDefaultLogin(responseData, responseData.user)
    return responseData.token;
}
