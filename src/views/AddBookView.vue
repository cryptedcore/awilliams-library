<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-lg-9">
        <div class="card border-0 shadow-sm">
          <div class="card-body p-4 p-md-5">
            <div class="text-center mb-4">
              <h1 class="display-6 fw-bold">Add a Firestore Book</h1>
              <p class="text-muted mb-0">
                Add a numeric ISBN and book name to the books collection.
              </p>
            </div>

            <div
              v-if="successMessage"
              class="alert alert-success"
              role="alert"
            >
              {{ successMessage }}
            </div>

            <div
              v-if="errorMessage"
              class="alert alert-danger"
              role="alert"
            >
              {{ errorMessage }}
            </div>

            <form @submit.prevent="addBook">
              <div class="mb-3">
                <label for="isbn" class="form-label">ISBN</label>
                <input
                  id="isbn"
                  v-model.number="isbn"
                  type="number"
                  min="1"
                  step="1"
                  class="form-control"
                  placeholder="For example: 9780141036144"
                  required
                />
                <div class="form-text">
                  The ISBN is saved in Firestore as a number.
                </div>
              </div>

              <div class="mb-4">
                <label for="bookName" class="form-label">
                  Book name
                </label>
                <input
                  id="bookName"
                  v-model.trim="bookName"
                  type="text"
                  class="form-control"
                  placeholder="Enter the book name"
                  required
                />
              </div>

              <button
                type="submit"
                class="btn btn-primary w-100"
                :disabled="isSubmitting"
              >
                {{ isSubmitting ? 'Adding book...' : 'Add Book to Firestore' }}
              </button>
            </form>

            <BookList :refresh-key="refreshKey" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../firebase/init'
import BookList from '../components/BookList.vue'

const isbn = ref(null)
const bookName = ref('')
const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const refreshKey = ref(0)

const addBook = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  const numericIsbn = Number(isbn.value)
  const trimmedName = bookName.value.trim()

  if (!trimmedName || !Number.isFinite(numericIsbn) || numericIsbn <= 0) {
    errorMessage.value =
      'Enter a valid book name and a positive numeric ISBN.'
    return
  }

  isSubmitting.value = true

  try {
    const documentReference = await addDoc(
      collection(db, 'books'),
      {
        isbn: numericIsbn,
        name: trimmedName
      }
    )

    console.log(
      'Firestore book created with ID:',
      documentReference.id
    )

    successMessage.value =
      `"${trimmedName}" was added successfully to Firestore.`

    isbn.value = null
    bookName.value = ''
    refreshKey.value += 1
  } catch (error) {
    console.error('Firestore add-book error:', error)
    errorMessage.value = `Unable to add the book: ${error.message}`
  } finally {
    isSubmitting.value = false
  }
}
</script>