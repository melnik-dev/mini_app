<template lang="pug">
// Затемняющий фон (оверлей) для модального окна
// Появляется только если props.show === true
// Клик по фону закрывает окно
div(
	v-if="show",
	class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50",
	@click="$emit('close')"
)
	// Контентная часть модального окна
	// @click.stop предотвращает закрытие окна при клике на его содержимое
	.bg-white.rounded-lg.shadow-xl.max-w-sm.w-full.mx-4.modal-content(
		@click.stop
	)
		// Заголовок модального окна
		.p-6.pb-4
			h3.text-lg.font-semibold.text-gray-900.text-balance
				| Добавить новый элемент

		// Тело модального окна с полем ввода
		.px-6.pb-4
			// Контейнер для поля ввода и счетчика
			.space-y-2
				// Поле для ввода артикула
				input(
					ref="inputRef",
					v-model="articleNumber",
					type="text",
					inputmode="numeric",
					pattern="[0-9]*",
					placeholder="Введите 9-значный артикул",
					maxlength="9",
					class="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base touch-manipulation",
					@input="handleInput",
					@keyup.enter="handleAdd"
				)

				// Счетчик символов и сообщение об ошибке
				.flex.justify-between.items-center.text-xs
					// Счетчик "текущее/макс"
					span(
						:class="['transition-colors', hasError ? 'text-red-500' : 'text-gray-500']"
					)
						| {{ articleNumber.length }}/9

					// Сообщение об ошибке (появляется при вводе нечисловых символов)
					span(v-if="hasError" class="text-red-500")
						| Допускаются только цифры

		// Блок с кнопками действий
		.flex.gap-3.p-6.pt-0
			// Кнопка "Отмена"
			button(
				@click="$emit('close')",
				class="flex-1 px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors touch-manipulation"
			)
				| Отмена

			// Кнопка "Добавить"
			button(
				@click="handleAdd",
				:disabled="!isValid",
				:class="['flex-1 px-4 py-3 text-sm font-medium rounded-md transition-colors touch-manipulation', isValid ? 'text-white bg-blue-500 border border-blue-500 hover:bg-blue-600' : 'text-gray-400 bg-gray-100 border border-gray-300 cursor-not-allowed opacity-50']"
			)
				| Добавить
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const props = defineProps({
	// Управляет видимостью модального окна
	show: {
		type: Boolean,
		default: false
	}
})

const emits = defineEmits(['close', 'add'])

// --- Состояние компонента ---
const articleNumber = ref('') // Значение в поле ввода
const hasError = ref(false)   // Флаг ошибки (если введены не цифры)
const inputRef = ref(null)    // Ссылка на DOM-элемент input для управления фокусом

// --- Вычисляемые свойства ---
// Проверяет, является ли введенный артикул валидным (ровно 9 цифр)
const isValid = computed(() => {
	return articleNumber.value.length === 9 && /^\d{9}$/.test(articleNumber.value)
})

// --- Методы ---
// Обрабатывает ввод в поле, оставляя только цифры
const handleInput = (event) => {
	const value = event.target.value
	const numericValue = value.replace(/\D/g, '') // Удаляем все нечисловые символы

	articleNumber.value = numericValue // Обновляем значение в поле

	// Показываем ошибку, если пользователь пытался ввести не цифру
	hasError.value = value !== numericValue

	// Скрываем сообщение об ошибке через 2 секунды
	if (hasError.value) {
		setTimeout(() => {
			hasError.value = false
		}, 2000)
	}
}

// Обрабатывает нажатие кнопки "Добавить" или Enter
const handleAdd = () => {
	if (isValid.value) {
		emits('add', articleNumber.value) // Генерируем событие "add" с артикулом
		articleNumber.value = '' // Очищаем поле
		hasError.value = false
	}
}

// --- Наблюдатели (Watchers) ---
// Следит за изменением props.show для управления фокусом и сброса состояния
watch(() => props.show, (newValue) => {
	if (newValue) {
		// Если окно открылось, устанавливаем фокус на поле ввода
		nextTick(() => {
			if (inputRef.value) {
				inputRef.value.focus()
			}
		})
	} else {
		// Если окно закрылось, сбрасываем форму
		articleNumber.value = ''
		hasError.value = false
	}
})
</script>