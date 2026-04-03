import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
    const username = ref('')
    const token = ref('')

    const login = (name: string, tk: string) => {
        username.value = name
        token.value = tk
    }

    const logout = () => {
        username.value = ''
        token.value = ''
    }

    return { username, token, login, logout }
})