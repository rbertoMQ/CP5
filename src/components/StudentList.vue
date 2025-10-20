<template>
    <div class="student-list-container">
        <h2>Lista de Estudiantes</h2>

        <!-- Si hay estudiantes, muestra la tabla -->
        <table v-if="students.length" class="student-table">
        <thead>
            <tr>
            <th>Nombre</th>
            <th>Apellidos</th>
            <th>CI</th>
            <th>Nuevo Ingreso</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(student, index) in students" :key="index">
            <td>{{ student.nombre }}</td>
            <td>{{ student.apellidos }}</td>
            <td>{{ student.ci }}</td>
            <td>{{ student.nuevoIngreso ? "Sí" : "No" }}</td>
            </tr>
        </tbody>
        </table>

        <!-- Si no hay estudiantes, muestra mensaje -->
        <p v-else class="empty-message">No hay estudiantes registrados.</p>
    </div>
</template>

<script src="./studentList.js"></script>
<style src="../assets/styles/studentList.css"></style>
