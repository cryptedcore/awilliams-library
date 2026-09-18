<template>
  <section class="book-list mt-5">
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
      <div>
        <h2 class="mb-1">Firestore Book Records</h2>
        <p class="text-muted mb-0">
          {{ queryDescription }}
        </p>
      </div>

      <div class="d-flex gap-2">
        <button
          type="button"
          class="btn btn-outline-primary"
          :disabled="isLoading"
          @click="loadRequiredQuery"
        >
          Required Query
        </button>

        <button
          type="button"
          class="btn btn-outline-secondary"
          :disabled="isLoading"
          @click="loadAllBooks"
        >
          Show All
        </button>
      </div>
    </div>

    <div v-if="successMessage" class="alert alert-success">
      {{ successMessage }}
    </div>

    <div v-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div>

    <div v-if="isLoading" class="alert alert-info">
      Loading Firestore books...
    </div>

    <div v-else class="table-responsive">
      <table class="table table-bordered table-hover align-middle">
        <thead class="table-primary">
          <tr>
            <th>ISBN</th>
            <th>Book name</th>
            <th class="actions-column">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="books.length === 0">
            <td colspan="3" class="text-center text-muted py-4">
              No books match this query.
            </td>
          </tr>

          <tr v-for="book in books" :key="book.id">
            <template v-if="editingId === book.id">
              <td>
                <input
                  v-model.number="editIsbn"
                  type="number"
                  min="1"
                  step="1"
                  class="form-control"
                  required
                />
              </td>

              <td>
                <input
                  v-model.trim="editName"
                  type="text"
                  class="form-control"
                  required
                />
              </td>

              <td>
                <div class="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    class="btn btn-success btn-sm"
                    @click="saveBook"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    @click="cancelEditing"
                  >
                    Cancel
                  </button>
                </div>
              </td>
            </template>

            <template v-else>
              <td>{{ book.isbn }}</td>
              <td>{{ book.name }}</td>
              <td>
                <div class="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    class="btn btn-warning btn-sm"
                    @click="startEditing(book)"
                  >
                    Update
                  </button>

                  <button
                    type="button"
                    class="btn btn-danger btn-sm"
                    @click="removeBook(book)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </template>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore'
import { db } from '../firebase/init'

const props = defineProps({
  refreshKey: {
    type: Number,
    default: 0
  }
})

const books = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const queryDescription = ref('')

const editingId = ref(null)
const editIsbn = ref(null)
const editName = ref('')
const requiredQueryIsActive = ref(true)

const booksCollection = collection(db, 'books')

const runQuery = async (firestoreQuery, description) => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const querySnapshot = await getDocs(firestoreQuery)

    books.value = querySnapshot.docs.map((bookDocument) => ({
      id: bookDocument.id,
      ...bookDocument.data()
    }))

    queryDescription.value = description
  } catch (error) {
    console.error('Firestore query error:', error)
    errorMessage.value = `Unable to retrieve books: ${error.message}`
  } finally {
    isLoading.value = false
  }
}

const loadRequiredQuery = async () => {
  requiredQueryIsActive.value = true

  const requiredBookQuery = query(
    booksCollection,
    where('isbn', '>', 1000),
    orderBy('isbn', 'asc'),
    limit(3)
  )

  await runQuery(
    requiredBookQuery,
    'Query: ISBN > 1000, ordered by ISBN, limited to 3 results.'
  )
}

const loadAllBooks = async () => {
  requiredQueryIsActive.value = false

  const allBooksQuery = query(
    booksCollection,
    orderBy('isbn', 'asc')
  )

  await runQuery(
    allBooksQuery,
    'All books ordered by ISBN.'
  )
}

const reloadCurrentQuery = async () => {
  if (requiredQueryIsActive.value) {
    await loadRequiredQuery()
  } else {
    await loadAllBooks()
  }
}

const startEditing = (book) => {
  editingId.value = book.id
  editIsbn.value = book.isbn
  editName.value = book.name
  successMessage.value = ''
  errorMessage.value = ''
}

const cancelEditing = () => {
  editingId.value = null
  editIsbn.value = null
  editName.value = ''
}

const saveBook = async () => {
  const numericIsbn = Number(editIsbn.value)
  const trimmedName = editName.value.trim()

  if (!trimmedName || !Number.isFinite(numericIsbn) || numericIsbn <= 0) {
    errorMessage.value =
      'Enter a valid book name and a positive numeric ISBN.'
    return
  }

  try {
    await updateDoc(doc(db, 'books', editingId.value), {
      isbn: numericIsbn,
      name: trimmedName
    })

    successMessage.value = 'Book updated successfully in Firestore.'
    cancelEditing()
    await reloadCurrentQuery()
  } catch (error) {
    console.error('Firestore update error:', error)
    errorMessage.value = `Unable to update the book: ${error.message}`
  }
}

const removeBook = async (book) => {
  const confirmed = window.confirm(
    `Delete "${book.name}" from Firestore?`
  )

  if (!confirmed) {
    return
  }

  try {
    await deleteDoc(doc(db, 'books', book.id))
    successMessage.value = 'Book deleted successfully from Firestore.'
    await reloadCurrentQuery()
  } catch (error) {
    console.error('Firestore delete error:', error)
    errorMessage.value = `Unable to delete the book: ${error.message}`
  }
}

watch(
  () => props.refreshKey,
  async () => {
    await reloadCurrentQuery()
  }
)

onMounted(loadRequiredQuery)
</script>

<style scoped>
.book-list {
  border-top: 1px solid #dee2e6;
  padding-top: 2rem;
}

.actions-column {
  width: 190px;
}
</style>