<template>
    <div class="common-layout">
        <el-container>
            <el-header>Smart Admin - {{ userStore.username }}</el-header>
            <el-container>
                <el-aside width="200px">
                    <el-menu router>
                        <el-menu-item index="/dashboard">数据看板</el-menu-item>
                        <el-menu-item index="/user">用户管理</el-menu-item>
                    </el-menu>
                </el-aside>
                <el-main>
                    <router-view />
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
</script>