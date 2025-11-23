import { nanoid } from "nanoid"
import { defineStore } from "pinia"

export const useMainStore = defineStore('zhizhiMain', {
    state: () => ({
        deviceId: '',
        isVisitor: true,
        token: '',
        userId: '',
        name: ''
    }),
    getters: {
    },
    actions: {
        getDeviceId() {
            if (this.deviceId) {
                return this.deviceId
            } else {
                this.deviceId = nanoid()
            }
        },
        setDefaultLogin(data: { token: string }, user: { id: string, name: string }) {
            this.token = data.token
            this.userId = user.id
            this.name = user.name
        }
    },
    persist: {
        storage: localStorage,
    },
})