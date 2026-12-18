<template>
  <div class="bg-blue-500 text-white flex items-center justify-center">
    <!-- 1. 在外层绑定鼠标事件，并加上 relative 定位 -->
    <div 
      v-for="item in navItem" 
      :key="item.title"
      class="relative"
      @mouseenter="handleMouseEnter(item)"
      @mouseleave="handleMouseLeave"
    >
      <!-- 场景 A：包含子项 -->
      <button
        v-if="handelSubItems(item)"
        class="flex flex-row justify-center items-center gap-1 p-2 hover:bg-red-600 rounded-md transition-colors"
      >
        <Icon :name="item.icon || 'mdi-menu'" :style="iconStyle.color" :size="iconStyle.size" />
        <span class="font-semibold">{{ item.title }}</span>
        <span class="text-xs">▼</span>
      </button>

      <!-- 场景 B：无子项 -->
      <NuxtLink
        v-else
        class="flex flex-row justify-center items-center gap-1 p-2 hover:bg-red-600 rounded-md transition-colors"
        :to="item.path || '/'"
      >
        <Icon :name="item.icon || 'mdi-menu'" :style="iconStyle.color" :size="iconStyle.size" />
        <span class="font-semibold">{{ item.title }}</span>
      </NuxtLink>

      <!-- 下拉菜单 -->
      <!-- 2. 修正 p-2，修复层级 z-50 -->
      <div
        v-if="handelSubItems(item) && activeMenu === item.title"
        class="absolute top-11 left-0 bg-white text-black p-2 rounded shadow-md z-50 w-48"
      >
        <NuxtLink
          v-for="subItem in item.subItems"
          :key="subItem.title"
          :to="subItem.path || '/'"
          class="block px-4 py-2 hover:bg-gray-200 rounded"
        >
          {{ subItem.title }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { NavItem } from '~/types'

const appConfig = useAppConfig()
const navItem = appConfig.nav?.items || []

const iconStyle = {
  color: "white",
  size: "24px",
}

// 3. 使用独立的 ref 记录当前展开的菜单，不修改 appConfig
const activeMenu = ref('')

const handelSubItems = (item: NavItem) => {
  return item.subItems && item.subItems.length > 0
}

let timeoutId: NodeJS.Timeout | null = null

const handleMouseEnter = (item: NavItem) => {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  // 如果当前项有子项，设为当前项；如果没有子项，直接清空
  activeMenu.value = handelSubItems(item) ? item.title : ''
}

const handleMouseLeave = () => {
  timeoutId = setTimeout(() => {
    activeMenu.value = ''
  }, 150)
}
</script>