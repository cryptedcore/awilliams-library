<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2 text-center">
        <div class="alert alert-danger">
          <h1>Access Denied</h1>

          <p class="mb-0">
            You must be logged in to access this page.
          </p>
        </div>

        <router-link
          to="/login"
          class="btn btn-primary me-2"
        >
          Go to Login
        </router-link>

        <router-link
          to="/"
          class="btn btn-secondary"
        >
          Return Home
        </router-link>
      </div>
    </div>
  </div>
</template>