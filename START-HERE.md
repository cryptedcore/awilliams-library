# AWilliams Library Recovery Starter

This project restores the minimum FIT5032 Week 2 Vue library application needed before Week 3.

## Run the project

1. Open this `awilliams-library` folder in Visual Studio Code.
2. Open **Terminal > New Terminal**.
3. Run:

```bash
npm install
npm run dev
```

4. Open the localhost address printed in the terminal.

## Restored Week 2 structure

- `src/assets/json/authors.json`
- `src/assets/json/bookstores.json`
- `src/components/JSON.vue`
- Vue one-way rendering with `v-for`
- `computed` author/work lists
- `v-if` / `v-else` and a click event
- attribute, class and style bindings
- George Orwell highlighting

## Beginning Week 3

Do not delete `JSON.vue`. Week 3 creates `src/components/LibraryRegistrationForm.vue`, imports it into `App.vue`, and comments out the old JSON component while the registration form is being developed.

