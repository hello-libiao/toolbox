<template>
    <el-form ref="formRef" :model="form" label-width="auto" style="max-width: 600px" :rules="rules">
        <el-form-item label="用户名" prop="username">
            <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
            <el-input type="password" v-model="form.password" />
        </el-form-item>
        <el-form-item>
            <el-button type="primary" @click="onSubmit">登录</el-button>
        </el-form-item>
    </el-form>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { FormInstance } from 'element-plus'
import { useUserStore } from '@/stores/user'
const router = useRouter()
const userStore = useUserStore()

const formRef = ref<FormInstance>()

const form = ref({
    username: '',
    password: ''
})

// 定义规则
const rules = {
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, message: '密码至少6位', trigger: 'blur' }
    ]
}


const onSubmit = () => {
    formRef.value?.validate(valid => {
        if (valid) {
            userStore.login(form.value.username, 'dasdsadasdas')
            router.replace('/dashboard')
        }
    })
}
</script>