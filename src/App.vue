<template lang="pug">
//Alert(message="Hello!")
//- Обертка для мобильного вида
.mobile-container.min-h-screen.bg-gray-50.safe-area-top.safe-area-bottom
	//- Шапка с заголовком и табами
	header(
		class="sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-gray-200 safe-area-top"
	)
		.px-4.py-4
			h1.text-2xl.font-bold.text-gray-900.text-balance {{ currentTab === 'all' ? 'Все товары' : 'Недавно измененные' }}
			//- Навигация по табам
			.mt-3
				TabNavigation(
					:active-tab="currentTab"
					@tab-change="handleTabChange"
				)

	//- Основной контент со списком продуктов
	main.flex-1.p-4.pb-24
		.space-y-3
			ProductCard(
				v-for="product in filteredProducts",
				:key="product.id",
				:product="product",
				:selected="selectedItems.has(product.id)",
				:show-price-change="currentTab === 'recent'",
				@toggle-select="toggleSelection",
				@delete="showDeleteModal",
				@copy="copyArticleNumber"
			)

		//- Состояние, когда список пуст
		div(v-if="filteredProducts.length === 0").text-center.py-12.px-4
			.text-gray-500
				.w-16.h-16.mx-auto.mb-4.bg-gray-100.rounded-full.flex.items-center.justify-center
					Bird.w-8.h-8.text-gray-400.is-animating
				p.text-lg.font-medium.text-balance Ничего не найдено
				p.text-sm.mt-1.text-pretty
					| {{ currentTab === 'recent' ? 'За последние 7 дней цен не менялось.' : 'Добавьте свой первый товар, чтобы начать отслеживать цены' }}

	//- Кнопка группового удаления
	Transition(name="slide-up")
		div(v-if="selectedItems.size > 0").fixed.bottom-4.left-4.right-4.z-40.safe-area-bottom
			button(
				@click="showGroupDeleteModal"
				class="w-full bg-red-500 text-white py-3 px-4 rounded-lg font-medium shadow-lg hover:bg-red-600 transition-colors touch-manipulation"
			)
				| Удалить выбранные ({{ selectedItems.size }})

	//- Плавающая кнопка добавления
	Transition(name="fade")
		button(
			v-if="selectedItems.size === 0"
			@click="showAddModal = true"
			class="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-all hover:scale-105 z-40 safe-area-bottom touch-manipulation"
		)
			PlusIcon.w-6.h-6.mx-auto

	//- Модальные окна
	Transition(name="fade")
		AddItemModal(
			:show="showAddModal"
			@close="showAddModal = false"
			@add="addProduct"
		)

	Transition(name="fade")
		DeleteModal(
			:show="deleteModal.show"
			:type="deleteModal.type"
			:count="deleteModal.count"
			@confirm="confirmDelete"
			@cancel="deleteModal.show = false"
		)
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import TabNavigation from '@/components/TabNavigation.vue'
import ProductCard from '@/components/ProductCard.vue'
import AddItemModal from '@/components/AddItemModal.vue'
import DeleteModal from '@/components/DeleteModal.vue'
import { PlusIcon, Bird  } from 'lucide-vue-next'
// import { Alert } from 'vue-tg'

// State
const currentTab = ref('all')
const selectedItems = ref(new Set())
const showAddModal = ref(false)
const deleteModal = reactive({
	show: false,
	type: 'single', // 'single' or 'group'
	itemId: null,
	count: 0
})

// Sample data
const products = ref([
	{
		id: 1,
		title: 'iPhone 15 Pro Max',
		articleNumber: '123456789',
		initialPrice: 1199.99,
		currentPrice: 1099.99,
		imageUrl: '/placeholder.svg?height=60&width=60',
		lastChanged: new Date('2024-01-15'),
		priceChange: 'decrease'
	},
	{
		id: 2,
		title: 'MacBook Air M3',
		articleNumber: '987654321',
		initialPrice: 1299.99,
		currentPrice: 1399.99,
		imageUrl: '/placeholder.svg?height=60&width=60',
		lastChanged: new Date('2024-01-14'),
		priceChange: 'increase'
	},
	{
		id: 3,
		title: 'AirPods Pro 2nd Gen',
		articleNumber: '456789123',
		initialPrice: 249.99,
		currentPrice: 199.99,
		imageUrl: '/placeholder.svg?height=60&width=60',
		lastChanged: new Date('2024-01-13'),
		priceChange: 'decrease'
	}
])

// Computed
const filteredProducts = computed(() => {
	if (currentTab.value === 'recent') {
		return products.value.filter(product =>
			product.lastChanged >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
		)
	}
	return products.value
})

// Methods
const toggleSelection = (productId) => {
	if (selectedItems.value.has(productId)) {
		selectedItems.value.delete(productId)
	} else {
		selectedItems.value.add(productId)
	}
}

const showDeleteModal = (productId) => {
	deleteModal.show = true
	deleteModal.type = 'single'
	deleteModal.itemId = productId
	deleteModal.count = 1
}

const showGroupDeleteModal = () => {
	deleteModal.show = true
	deleteModal.type = 'group'
	deleteModal.count = selectedItems.value.size
}

const confirmDelete = () => {
	if (deleteModal.type === 'single') {
		products.value = products.value.filter(p => p.id !== deleteModal.itemId)
	} else {
		products.value = products.value.filter(p => !selectedItems.value.has(p.id))
		selectedItems.value.clear()
	}
	deleteModal.show = false
}

const copyArticleNumber = (articleNumber) => {
	navigator.clipboard.writeText(articleNumber)
	// You could add a toast notification here
}

const addProduct = (articleNumber) => {
	const newProduct = {
		id: Date.now(),
		title: `Product ${articleNumber}`,
		articleNumber,
		initialPrice: Math.floor(Math.random() * 1000) + 100,
		currentPrice: Math.floor(Math.random() * 1000) + 100,
		imageUrl: '/placeholder.svg?height=60&width=60',
		lastChanged: new Date(),
		priceChange: Math.random() > 0.5 ? 'increase' : 'decrease'
	}
	products.value.unshift(newProduct)
	showAddModal.value = false
}

const handleTabChange = (tab) => {
	currentTab.value = tab
	// Clear selections when switching tabs
	selectedItems.value.clear()
}
</script>

<style scoped>
/* Определяем ключевые кадры для нашей сложной анимации */
@keyframes flip-and-wait {
	/*
	  Общая длительность цикла: 0.4с (поворот) + 1с (пауза) + 0.4с (поворот) + 3с (пауза) = 4.8с
	  Теперь нужно рассчитать проценты для каждого этапа.
	*/

	/* Начало: иконка в исходном положении */
	0% {

		transform: rotateY(0);
	}

	/* Поворот влево (длится 0.4с, это ~8% от 4.8с) */
	8% {
		transform: rotateY(-180deg);
	}

	/* Пауза 1 секунда (иконка остается повернутой). 8% + (1с / 4.8с * 100) = 8% + 21% = 29% */
	29% {
		transform: rotateY(-180deg);
	}

	/* Поворот обратно вправо (длится 0.4с). 29% + 8% = 37% */
	37% {
		transform: rotateY(0);
	}

	/* Пауза 3 секунды до конца цикла. Иконка остается в исходном положении */
	100% {
		transform: rotateY(0);
	}
}

/* Применяем анимацию к иконке, когда у нее есть класс is-animating */
.is-animating {
	animation: flip-and-wait 4.8s infinite ease-in-out;
}
</style>