import * as ejercicios from "./ejercicios.js";

const menu = document.getElementById("menuEjercicios");
const resultado = document.getElementById("resultado");

menu.addEventListener("change", () => {
    const opcion = menu.value;

    // Limpiamos el área de resultado SOLO antes de ejecutar un ejercicio
    resultado.innerHTML = "";

    switch (opcion) {
        case "1":
            ejercicios.ejercicio1();
            break;
        case "2":
            ejercicios.ejercicio2();
            break;
        case "3":
            ejercicios.ejercicio3();
            break;
        case "4":
            ejercicios.ejercicio4();
            break;
        case "5":
            ejercicios.ejercicio5();
            break;
        case "6":
            ejercicios.ejercicio6();
            break;
        case "7":
            ejercicios.ejercicio7();
            break;
        case "8":
            ejercicios.ejercicio8();
            break;
        case "9":
            ejercicios.ejercicio9();
            break;
        case "10":
            ejercicios.ejercicio10();
            break;
        case "11":
            ejercicios.ejercicio11();
            break;
        case "12":
            ejercicios.ejercicio12();
            break;
        case "13":
            ejercicios.ejercicio13();
            break;
        case "14":
            ejercicios.ejercicio14();
            break;
        case "15":
            ejercicios.ejercicio15();
            break;
        case "16":
            ejercicios.ejercicio16();
            break;
        case "17":
            ejercicios.ejercicio17();
            break;
        case "18":
            ejercicios.ejercicio18();
            break;
        case "19":
            ejercicios.ejercicio19();
            break;
        case "20":
            ejercicios.ejercicio20();
            break;
        case "21":
            ejercicios.ejercicio21();
            break;
        case "22":
            ejercicios.ejercicio22();
            break;
        case "23":
            ejercicios.ejercicio23();
            break;
        case "24":
            ejercicios.ejercicio24();
            break;
        case "25":
            ejercicios.ejercicio25();
            break;
        case "26":
            ejercicios.ejercicio26();
            break;
        case "27":
            ejercicios.ejercicio27();
            break;
        case "28":
            ejercicios.ejercicio28();
            break;
        case "29":
            ejercicios.ejercicio29();
            break;
        case "30":
            ejercicios.ejercicio30();
            break;

        default:
            resultado.innerHTML = "<p>Selecciona un ejercicio válido.</p>";
            break;
    }
});
