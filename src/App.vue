<template>
  <div id="app">
    <header>
      <h1>Gestión de Estudiantes</h1>
    </header>

    <!-- Sección: Agregar estudiante -->
    <AddStudent @add-student="handleAddStudent" />

    <!-- Sección: Visualizar lista -->
    <StudentList :students="students" />
  </div>
</template>

<script>
import AddStudent from "./components/AddStudent.vue";
import StudentList from "./components/StudentList.vue";

export default {
  name: "App",
  components: { AddStudent, StudentList },

  data() {
    return {
      students: [],
    };
  },

  methods: {
    handleAddStudent(student) {
      this.students.push(student);
    },
  },
};
</script>

<style>
#app {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  padding: 2rem;
  background-color: #eef1f4;
  min-height: 100vh;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}

header h1 {
  font-size: 1.8rem;
  color: #222;
}
</style>
