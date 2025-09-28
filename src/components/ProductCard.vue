<template lang="pug">
// Основной контейнер карточки. Классы меняются в зависимости от того, выбрана ли карточка
div(
	:class="['flex items-center p-4 bg-card border border-border rounded-lg transition-all duration-200', selected ? 'bg-blue-50 border-blue-300 shadow-sm' : 'hover:shadow-md hover:border-border/60']"
)
	// Блок с чекбоксом для выбора
	.flex-shrink-0.mr-3
		button(
			@click="$emit('toggle-select', product.id)",
			:class="['w-5 h-5 rounded border-2 flex items-center justify-center transition-colors', selected ? 'bg-blue-500 border-blue-500 text-white' : 'border-gray-300 hover:border-blue-400']"
		)
			// Иконка галочки, показывается только если элемент выбран
			CheckIcon(v-if="selected" class="w-3 h-3")

	// Изображение продукта
	.flex-shrink-0.mr-3(v-if="product.imageUrl")
		img(
			:src="product.imageUrl",
			:alt="product.title",
			class="w-12 h-12 rounded-md object-cover bg-gray-100"
		)
	.flex-shrink-0.mr-3(v-if="!product.imageUrl")
		ImageOff.w-12.h-12.rounded-md.object-cover.text-gray-300


	// Основная информация о продукте (название, цены)
	.flex-1.min-w-0
		// Название продукта (кликабельное)
		a(
			href="#",
			@click.prevent="openProductLink",
			class="font-medium text-gray-900 truncate hover:text-blue-600 cursor-pointer underline-offset-2 hover:underline block"
		)
			| {{ product.title }}

		// Блок с ценами
		.mt-1.space-y-1
			// Начальная цена
			p.text-sm.text-gray-600
				| Начальная цена: ${{ product.initialPrice.toFixed(2) }}

			// Текущая цена и индикаторы изменения
			.flex.items-center.gap-2
				span.text-sm.text-gray-600 Текущая цена:
				p.text-lg.font-semibold.text-green-600
					| ${{ product.currentPrice.toFixed(2) }}

				// Индикаторы изменения цены (показываются только для таба "Recently Changed")
				div(v-if="showPriceChange").flex.items-center
					TrendingUpIcon(
						v-if="product.priceChange === 'increase'",
						class="w-4 h-4 text-red-500"
					)
					TrendingDownIcon(
						v-if="product.priceChange === 'decrease'",
						class="w-4 h-4 text-green-500"
					)

	// Блок с иконками действий
	.flex-shrink-0.flex.items-center.gap-1.ml-3
		// Кнопка для копирования артикула
		button(
			@click="$emit('copy', product.articleNumber)",
			class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors",
			title="Скопировать артикул"
		)
			CopyIcon.w-4.h-4

		// Кнопка для удаления элемента
		button(
			@click="$emit('delete', product.id)",
			class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors",
			title="Удалить"
		)
			TrashIcon.w-4.h-4

</template>

<script setup>
import {CheckIcon, CopyIcon, TrashIcon, TrendingUpIcon, TrendingDownIcon, ImageOff} from 'lucide-vue-next'
import {defineProps, defineEmits} from 'vue'

const props = defineProps({
	product: {
		type: Object,
		required: true
	},
	selected: {
		type: Boolean,
		default: false
	},
	showPriceChange: {
		type: Boolean,
		default: false
	}
})

const emits = defineEmits(['toggle-select', 'delete', 'copy'])

const openProductLink = () => {
	// В реальном приложении здесь был бы переход на сайт продукта
	console.log('Opening product link for:', props.product.title)
}
</script>

<style scoped>
.card-selected {
	background-color: rgb(239 246 255);
	border-color: rgb(147 197 253);
}
</style>