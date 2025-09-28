<template lang="pug">
// Затемняющий фон (оверлей) для модального окна
// Появляется только если show === true
// Клик по фону закрывает окно (генерирует событие 'cancel')
div(
	v-if="show",
	class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50",
	@click="$emit('cancel')"
)
	// Контентная часть модального окна
	// @click.stop предотвращает "всплытие" клика до фона, чтобы окно не закрывалось при клике на него
	.bg-white.rounded-lg.shadow-xl.max-w-sm.w-full.mx-4.modal-content(
		@click.stop
	)
		// Заголовок модального окна
		.p-6.pb-4
			h3.text-lg.font-semibold.text-gray-900.text-balance
				| {{ type === 'single' ? 'Подтвердите удаление' : 'Подтвердите групповое удаление' }}

		// Основное сообщение в теле окна
		.px-6.pb-6
			p.text-gray-600.text-sm.leading-relaxed.text-pretty
				| {{ getMessage() }}

		// Блок с кнопками действий (Отмена, Удалить)
		.flex.gap-3.p-6.pt-0
			// Кнопка "Отмена"
			button(
				@click="$emit('cancel')",
				class="flex-1 px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors touch-manipulation"
			)
				| Отмена

			// Кнопка "Удалить" / "Удалить все"
			button(
				@click="$emit('confirm')",
				class="flex-1 px-4 py-3 text-sm font-medium text-white bg-red-500 border border-red-500 rounded-md hover:bg-red-600 transition-colors touch-manipulation"
			)
				| {{ type === 'single' ? 'Удалить' : 'Удалить все' }}
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
	// Управляет видимостью модального окна
	show: {
		type: Boolean,
		default: false
	},
	// Определяет тип удаления: 'single' (одиночное) или 'group' (групповое)
	type: {
		type: String,
		default: 'single',
		validator: (value) => ['single', 'group'].includes(value)
	},
	// Количество удаляемых элементов (для группового удаления)
	count: {
		type: Number,
		default: 1
	}
})

defineEmits(['confirm', 'cancel'])

// Функция для получения текста сообщения в зависимости от типа удаления
const getMessage = () => {
	if (props.type === 'single') {
		return 'Вы уверены, что хотите навсегда удалить этот элемент?'
	} else {
		return `Вы уверены, что хотите навсегда удалить ${props.count} выбранных элементов?`
	}
}
</script>