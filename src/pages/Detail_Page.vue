<template>
  <div class="form-page" v-if="todo">
    <div class="detail-page__actions-top">
      <router-link to="/" class="btn-back">← Back</router-link>
    </div>

    <h1 :class="{ 'title--done': todo.status === 'finished' }">{{ todo.title }}</h1>

    <div class="detail-page__meta">
      <span class="detail-badge" :class="`detail-badge--${todo.status}`">{{ todo.status }}</span>
      <span class="detail-deadline" v-if="todo.deadline">Due: {{ formatDate(todo.deadline) }}</span>
    </div>

    <p class="detail-page__description">{{ todo.description || 'No description.' }}</p>

    <div class="detail-page__actions">
      <button class="btn-done" @click="handleDone" :disabled="todo.status === 'finished'">
        {{ todo.status === 'finished' ? '✓ Done' : 'Mark as Done' }}
      </button>
      <button class="btn-delete" @click="handleDelete">Delete</button>
    </div>
  </div>

  <div class="form-page" v-else>
    <p>Task not found. <router-link to="/">Go back</router-link></p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTodoStore } from '../js/todo_store.js'

const route = useRoute()
const router = useRouter()
const store = useTodoStore()

// reactive lookup — re-evaluates if the store changes
const todo = computed(() => store.todoById(route.params.id))

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

function handleDelete() {
  store.deleteTodo(route.params.id)
  router.push('/')
}

function handleDone() {
  store.markDone(route.params.id)
}
</script>