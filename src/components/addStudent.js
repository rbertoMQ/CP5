import { ref } from "vue";

export default {
    name: "AddStudent",

  emits: ["add-student"], // ✅ Declaramos los eventos aquí

    setup(props, { emit }) {
        const student = ref({
        nombre: "",
        apellidos: "",
        ci: "",
        nuevoIngreso: false,
        });

        function handleSubmit() {
            emit("add-student", { ...student.value });
            student.value = { nombre: "", apellidos: "", ci: "", nuevoIngreso: false };
        }

        return {
            student,
            handleSubmit,
        };
    },
};
