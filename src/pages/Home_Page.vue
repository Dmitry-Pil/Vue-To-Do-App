<template>
  <div class="home-page">
    <div class="home-page__header">
      <h1>Your Tasks</h1>
      <span class="home-page__count">
        {{ store.totalCount }} total · {{ store.pendingCount }} pending
      </span>
    </div>

    <div class="home-page__filters">
      <button
        v-for="f in filters"
        :key="f.value"
        class="filter-btn"
        :class="{ 'filter-btn--active': activeFilter === f.value }"
        @click="activeFilter = f.value"
      >
        {{ f.label }}
      </button>
    </div>

    <div class="home-page__list" v-if="filteredTodos.length">
      <TodoCard v-for="todo in filteredTodos" :key="todo.id" :todo="todo" />
    </div>

    <div class="home-page__empty" v-else>
      <p>No tasks here. <router-link to="/create">Create one →</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '../js/todo_store.js'
import TodoCard from '../components/To_Do-Card.vue'

const store = useTodoStore()

const activeFilter = ref('all')

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Finished', value: 'finished' },
  { label: 'Overdue', value: 'overdue' },
]

// map the active filter to the right getter or the full list
const filteredTodos = computed(() => {
  if (activeFilter.value === 'pending')  return store.pendingTodos
  if (activeFilter.value === 'finished') return store.finishedTodos
  if (activeFilter.value === 'overdue')  return store.overdueTodos
  return store.todos
})
</script>