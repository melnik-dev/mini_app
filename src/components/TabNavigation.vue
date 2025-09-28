<template lang="pug">
// Контейнер для кнопок-табов
.flex.bg-gray-100.rounded-lg.p-1
	// Кнопка "All Items"
	button(
		@click="$emit('tab-change', 'all')",
		:class="['flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200', activeTab === 'all' ? 'bg-white text-gray-900 shadow-sm border border-gray-200' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
	) Все товары

	// Кнопка "Recently Changed"
	button(
		@click="$emit('tab-change', 'recent')",
		:class="['flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all duration-200', activeTab === 'recent' ? 'bg-white text-gray-900 shadow-sm border border-gray-200' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50']"
	) Недавно измененные
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
	activeTab: {
		type: String,
		required: true
	}
})

defineEmits(['tab-change'])
</script>