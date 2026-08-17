<template>
  <div class="form-page">
    <h1>New Task</h1>
    <form class="todo-form" @submit.prevent="handleSave">

      <div class="form-field">
        <label for="title">Title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          placeholder="What needs doing?"
        />
        <!-- shown when title validation fails -->
        <span class="form-error" v-if="errors.title">{{ errors.title }}</span>
      </div>

      <div class="form-field">
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="form.description"
          rows="4"
          placeholder="Any details..."
        ></textarea>
      </div>

      <div class="form-field">
        <label>Deadline</label>
        <VueDatePicker
          v-model="form.deadline"
          :enable-time-picker="false"
          format="dd/MM/yyyy"
          placeholder="Pick a date"
          auto-apply
        />
        <!-- shown when a deadline is provided but the date object is invalid -->
        <span class="form-error" v-if="errors.deadline">{{ errors.deadline }}</span>
      </div>

      <div class="form-field">
        <label>Status</label>
        <div class="status-toggle">
          <button
            type="button"
            :class="['status-btn', { 'status-btn--active': form.status === 'pending' }]"
            @click="form.status = 'pending'"
          >Pending</button>
          <button
            type="button"
            :class="['status-btn', { 'status-btn--active': form.status === 'finished' }]"
            @click="form.status = 'finished'"
          >Finished</button>
        </div>
      </div>

      <button type="submit" class="btn-primary">Save Task</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import { useTodoStore } from '../js/todo_store.js'

const router = useRouter()
const store = useTodoStore()

const form = ref({
  title: '',
  description: '',
  deadline: null,
  status: 'pending',
})

// each key matches a form field — empty string means no error
const errors = ref({
  title: '',
  deadline: '',
})

function validate() {
  // reset first so old errors don't linger
  errors.value.title = ''
  errors.value.deadline = ''

  let valid = true

  // title is required and needs at least 3 characters to be meaningful
  if (!form.value.title.trim()) {
    errors.value.title = 'Title is required.'
    valid = false
  } else if (form.value.title.trim().length < 3) {
    errors.value.title = 'Title must be at least 3 characters.'
    valid = false
  }

  // deadline is optional, but if something was picked, make sure it's a real date
  if (form.value.deadline !== null) {
    const d = new Date(form.value.deadline)
    if (isNaN(d.getTime())) {
      errors.value.deadline = 'Please pick a valid date.'
      valid = false
    }
  }

  return valid
}

function handleSave() {
  // run validation before doing anything — bail early if it fails
  if (!validate()) return

  store.addTodo({ ...form.value })
  router.push('/')
}
</script>