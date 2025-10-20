<template>
    <div class="add-student-container">
        <h2>Agregar Estudiante</h2>

        <form @submit.prevent="handleSubmit" class="form-container">
        <!-- Campo: Nombre -->
        <div class="form-group">
            <label>Nombre:</label>
            <input
            v-model="student.nombre"
            type="text"
            placeholder="Ingrese el nombre"
            required
            />
        </div>

        <!-- Campo: Apellidos -->
        <div class="form-group">
            <label>Apellidos:</label>
            <input
            v-model="student.apellidos"
            type="text"
            placeholder="Ingrese los apellidos"
            required
            />
        </div>

        <!-- Campo: CI -->
        <div class="form-group">
            <label>CI:</label>
            <input
            v-model="student.ci"
            type="text"
            placeholder="Ingrese el carné de identidad"
            required
            />
        </div>

        <!-- Checkbox: Nuevo ingreso -->
        <div class="checkbox-group">
            <input
            v-model="student.nuevoIngreso"
            type="checkbox"
            id="nuevoIngreso"
            />
            <label for="nuevoIngreso">Nuevo Ingreso</label>
        </div>

        <!-- Botón para agregar -->
        <button type="submit" class="btn-agregar">
            Agregar Estudiante
        </button>
        </form>
    </div>
    </template>

<script>
import logic from "./addStudent.js";

export default {
    ...logic,
};
</script>

<style src="../assets/styles/addStudent.css"></style>
