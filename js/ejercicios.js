export function ejercicio1() {
    let texto = "";

    for (let i = 1; i <= 10; i++) {
        texto += i + " ";
        console.log(i);
    }

    alert("Números del 1 al 10:\n" + texto);
}

export function ejercicio2() {
    let suma = 0;
    let i = 1;

    while (i <= 100) {
        suma += i;
        i++;
    }

    alert("La suma del 1 al 100 es: " + suma);
    console.log(suma);
}

export function ejercicio3() {
    let texto = "";

    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            texto += i + " ";
            console.log(i);
        }
    }

    alert("Números pares:\n" + texto);
}

export function ejercicio4() {
    let texto = "";
    let i = 1;

    do {
        texto += `5 x ${i} = ${5 * i}\n`;
        i++;
    } while (i <= 10);

    alert("Tabla del 5:\n" + texto);
}

export function ejercicio5() {
    let resultado = 1;

    for (let i = 1; i <= 5; i++) {
        resultado *= i;
    }

    alert("El factorial de 5 es: " + resultado);
    console.log(resultado);
}

export function ejercicio6() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa un número:</p>
        <input id="numeroInput" type="number" />
        <button id="btn6">Iniciar</button>
        <p id="salida6"></p>
    `;

    document.getElementById("btn6").addEventListener("click", () => {
        let n = Number(document.getElementById("numeroInput").value);
        let texto = "";

        while (n >= 0) {
            texto += n + " ";
            n--;
        }

        document.getElementById("salida6").innerText = texto;
    });
}

export function ejercicio7() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Inicio:</p>
        <input id="inicioInput" type="number" />
        <p>Fin:</p>
        <input id="finInput" type="number" />
        <button id="btn7">Calcular</button>
        <p id="salida7"></p>
    `;

    document.getElementById("btn7").addEventListener("click", () => {
        let inicio = Number(document.getElementById("inicioInput").value);
        let fin = Number(document.getElementById("finInput").value);
        let suma = 0;

        for (let i = inicio; i <= fin; i++) {
            if (i % 2 === 0) suma += i;
        }

        document.getElementById("salida7").innerText = "Suma de pares: " + suma;
    });
}

export function ejercicio8() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Límite:</p>
        <input id="limiteInput" type="number" />
        <button id="btn8">Mostrar</button>
        <p id="salida8"></p>
    `;

    document.getElementById("btn8").addEventListener("click", () => {
        let limite = Number(document.getElementById("limiteInput").value);
        let i = 1;
        let texto = "";

        do {
            if (i % 2 !== 0) texto += i + " ";
            i++;
        } while (i <= limite);

        document.getElementById("salida8").innerText = texto;
    });
}

export function ejercicio9() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Base:</p>
        <input id="baseInput" type="number" />
        <p>Exponente:</p>
        <input id="expInput" type="number" />
        <button id="btn9">Calcular</button>
        <p id="salida9"></p>
    `;

    document.getElementById("btn9").addEventListener("click", () => {
        let base = Number(document.getElementById("baseInput").value);
        let exp = Number(document.getElementById("expInput").value);

        let resultado = 1;

        for (let i = 1; i <= exp; i++) {
            resultado *= base;
        }

        document.getElementById("salida9").innerText =
            `${base} elevado a ${exp} = ${resultado}`;
    });
}

export function ejercicio10() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Cantidad de términos:</p>
        <input id="terminosInput" type="number" />
        <button id="btn10">Generar</button>
        <p id="salida10"></p>
    `;

    document.getElementById("btn10").addEventListener("click", () => {
        let n = Number(document.getElementById("terminosInput").value);

        let a = 0, b = 1, c;
        let texto = "";
        let contador = 0;

        while (contador < n) {
            texto += a + " ";
            c = a + b;
            a = b;
            b = c;
            contador++;
        }

        document.getElementById("salida10").innerText = texto;
    });
}

export function ejercicio11() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="vectorInput" type="text" placeholder="Ej: 2,4,6" />
        <button id="btn11">Sumar</button>
        <p id="salida11"></p>
    `;

    document.getElementById("btn11").addEventListener("click", () => {
        const arr = document.getElementById("vectorInput").value
            .split(",")
            .map(Number);

        let suma = 0;
        for (let i = 0; i < arr.length; i++) suma += arr[i];

        document.getElementById("salida11").innerText = "Suma: " + suma;
    });
}

export function ejercicio12() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="arrayInput" type="text" placeholder="Ej: 5,3,8" />
        <button id="btn12">Buscar máximo</button>
        <p id="salida12"></p>
    `;

    document.getElementById("btn12").addEventListener("click", () => {
        const arr = document.getElementById("arrayInput").value
            .split(",")
            .map(Number);

        let max = arr[0];

        for (let i = 1; i < arr.length; i++) {
            if (arr[i] > max) max = arr[i];
        }

        document.getElementById("salida12").innerText = "Máximo: " + max;
    });
}

export function ejercicio13() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa elementos separados por comas:</p>
        <input id="dataInput" type="text" placeholder="Ej: a,b,c,d" />
        <p>Elemento a buscar:</p>
        <input id="searchInput" type="text" />
        <button id="btn13">Buscar</button>
        <p id="salida13"></p>
    `;

    document.getElementById("btn13").addEventListener("click", () => {
        const datos = document.getElementById("dataInput").value
            .split(",").map(d => d.trim());

        const buscar = document.getElementById("searchInput").value.trim();

        let i = 0, pos = -1;

        while (i < datos.length) {
            if (datos[i] === buscar) {
                pos = i;
                break;
            }
            i++;
        }

        document.getElementById("salida13").innerText =
            pos !== -1 ? `Encontrado en posición: ${pos}` : "No encontrado";
    });
}

export function ejercicio14() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="arrayInput14" type="text" placeholder="Ej: 1,2,3" />
        <button id="btn14">Invertir</button>
        <p id="salida14"></p>
    `;

    document.getElementById("btn14").addEventListener("click", () => {
        const arr = document.getElementById("arrayInput14").value
            .split(",")
            .map(Number);

        let invertido = [];

        for (let i = arr.length - 1; i >= 0; i--) {
            invertido.push(arr[i]);
        }

        document.getElementById("salida14").innerText =
            "Invertido: " + invertido.join(", ");
    });
}

export function ejercicio15() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="numbersInput" type="text" placeholder="Ej: 2,5,8" />
        <button id="btn15">Contar pares</button>
        <p id="salida15"></p>
    `;

    document.getElementById("btn15").addEventListener("click", () => {
        const arr = document.getElementById("numbersInput").value
            .split(",")
            .map(Number);

        let contador = 0;

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] % 2 === 0) contador++;
        }

        document.getElementById("salida15").innerText =
            "Cantidad de pares: " + contador;
    });
}

export function ejercicio16() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa valores separados por comas:</p>
        <input id="valuesInput" type="text" placeholder="Ej: 4,8,12" />
        <button id="btn16">Calcular promedio</button>
        <p id="salida16"></p>
    `;

    document.getElementById("btn16").addEventListener("click", () => {
        const arr = document.getElementById("valuesInput").value
            .split(",")
            .map(Number);

        let suma = 0;

        for (let i = 0; i < arr.length; i++) suma += arr[i];

        const promedio = suma / arr.length;

        document.getElementById("salida16").innerText =
            "Promedio: " + promedio;
    });
}

export function ejercicio17() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números con duplicados:</p>
        <input id="duplicatesInput" type="text" placeholder="Ej: 1,2,2,3" />
        <button id="btn17">Eliminar duplicados</button>
        <p id="salida17"></p>
    `;

    document.getElementById("btn17").addEventListener("click", () => {
        const arr = document.getElementById("duplicatesInput").value
            .split(",")
            .map(Number);

        let sinDuplicados = [];

        for (let i = 0; i < arr.length; i++) {
            if (!sinDuplicados.includes(arr[i])) {
                sinDuplicados.push(arr[i]);
            }
        }

        document.getElementById("salida17").innerText =
            "Sin duplicados: " + sinDuplicados.join(", ");
    });
}

export function ejercicio18() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números para ordenar:</p>
        <input id="sortInput" type="text" placeholder="Ej: 3,1,2" />
        <button id="btn18">Ordenar</button>
        <p id="salida18"></p>
    `;

    document.getElementById("btn18").addEventListener("click", () => {
        const arr = document.getElementById("sortInput").value
            .split(",")
            .map(Number);

        for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < arr.length - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    let temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }

        document.getElementById("salida18").innerText =
            "Ordenado: " + arr.join(", ");
    });
}

export function ejercicio19() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="productInput" type="text" placeholder="Ej: 2,3,4" />
        <button id="btn19">Calcular producto</button>
        <p id="salida19"></p>
    `;

    document.getElementById("btn19").addEventListener("click", () => {
        const arr = document.getElementById("productInput").value
            .split(",")
            .map(Number);

        let producto = 1;
        let i = 0;

        while (i < arr.length) {
            producto *= arr[i];
            i++;
        }

        document.getElementById("salida19").innerText =
            "Producto: " + producto;
    });
}

export function ejercicio20() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa letras separadas por comas:</p>
        <input id="lettersInput" type="text" placeholder="Ej: a,b,c,e" />
        <button id="btn20">Contar vocales</button>
        <p id="salida20"></p>
    `;

    document.getElementById("btn20").addEventListener("click", () => {
        const letras = document.getElementById("lettersInput").value
            .split(",")
            .map(l => l.trim().toLowerCase());

        const vocales = ["a", "e", "i", "o", "u"];
        let contador = 0;

        for (let i = 0; i < letras.length; i++) {
            if (vocales.includes(letras[i])) contador++;
        }

        document.getElementById("salida20").innerText =
            "Cantidad de vocales: " + contador;
    });
}

export function ejercicio21() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa la matriz (filas separadas por ; y números por ,):</p>
        <input id="matrixInput" type="text" placeholder="Ej: 1,2;3,4" />
        <button id="btn21">Transponer</button>
        <p id="salida21"></p>
    `;

    document.getElementById("btn21").addEventListener("click", () => {
        const filas = document.getElementById("matrixInput").value.split(";");
        const matriz = filas.map(f => f.split(",").map(Number));

        let transpuesta = [];

        for (let i = 0; i < matriz[0].length; i++) {
            let fila = [];
            for (let j = 0; j < matriz.length; j++) {
                fila.push(matriz[j][i]);
            }
            transpuesta.push(fila);
        }

        document.getElementById("salida21").innerHTML =
            "Transpuesta:<br>" + transpuesta.map(f => f.join(", ")).join("<br>");
    });
}

export function ejercicio22() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Vector A:</p>
        <input id="vectorAInput" type="text" placeholder="Ej: 1,2,3" />
        <p>Vector B:</p>
        <input id="vectorBInput" type="text" placeholder="Ej: 4,5,6" />
        <button id="btn22">Calcular producto punto</button>
        <p id="salida22"></p>
    `;

    document.getElementById("btn22").addEventListener("click", () => {
        const A = document.getElementById("vectorAInput").value.split(",").map(Number);
        const B = document.getElementById("vectorBInput").value.split(",").map(Number);

        let producto = 0;

        for (let i = 0; i < A.length; i++) {
            producto += A[i] * B[i];
        }

        document.getElementById("salida22").innerText =
            "Producto punto: " + producto;
    });
}

export function ejercicio23() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Vector X:</p>
        <input id="vectorXInput" type="text" placeholder="Ej: 1,2,3" />
        <p>Vector Y:</p>
        <input id="vectorYInput" type="text" placeholder="Ej: 4,5" />
        <button id="btn23">Convolucionar</button>
        <p id="salida23"></p>
    `;

    document.getElementById("btn23").addEventListener("click", () => {
        const X = document.getElementById("vectorXInput").value.split(",").map(Number);
        const Y = document.getElementById("vectorYInput").value.split(",").map(Number);

        let resultadoConv = [];

        for (let i = 0; i < X.length + Y.length - 1; i++) {
            let suma = 0;
            for (let j = 0; j < X.length; j++) {
                if (i - j >= 0 && i - j < Y.length) {
                    suma += X[j] * Y[i - j];
                }
            }
            resultadoConv.push(suma);
        }

        document.getElementById("salida23").innerText =
            "Convolución: " + resultadoConv.join(", ");
    });
}

export function ejercicio24() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Vector ORDENADO:</p>
        <input id="sortedArrayInput" type="text" placeholder="Ej: 1,3,5,7" />
        <p>Valor a buscar:</p>
        <input id="searchValueInput" type="number" />
        <button id="btn24">Buscar</button>
        <p id="salida24"></p>
    `;

    document.getElementById("btn24").addEventListener("click", () => {
        const arr = document.getElementById("sortedArrayInput").value.split(",").map(Number);
        const valor = Number(document.getElementById("searchValueInput").value);

        let inicio = 0;
        let fin = arr.length - 1;
        let encontrado = -1;

        while (inicio <= fin) {
            let medio = Math.floor((inicio + fin) / 2);

            if (arr[medio] === valor) {
                encontrado = medio;
                break;
            } else if (valor < arr[medio]) {
                fin = medio - 1;
            } else {
                inicio = medio + 1;
            }
        }

        document.getElementById("salida24").innerText =
            encontrado !== -1
                ? "Encontrado en posición: " + encontrado
                : "No encontrado";
    });
}

export function ejercicio25() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Vector:</p>
        <input id="rotateInput" type="text" placeholder="Ej: 1,2,3,4,5" />
        <p>Posiciones a rotar (k):</p>
        <input id="posInput" type="number" />
        <button id="btn25">Rotar</button>
        <p id="salida25"></p>
    `;

    document.getElementById("btn25").addEventListener("click", () => {
        const arr = document.getElementById("rotateInput").value.split(",").map(Number);
        let k = Number(document.getElementById("posInput").value);

        k = k % arr.length;

        let rotado = [];

        for (let i = 0; i < arr.length; i++) {
            let nuevaPos = (i + k) % arr.length;
            rotado[nuevaPos] = arr[i];
        }

        document.getElementById("salida25").innerText =
            "Vector rotado: " + rotado.join(", ");
    });
}

export function ejercicio26() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="subarrayInput" type="text" placeholder="Ej: -2,1,-3,4,-1,2" />
        <button id="btn26">Calcular suma máxima</button>
        <p id="salida26"></p>
    `;

    document.getElementById("btn26").addEventListener("click", () => {
        const arr = document.getElementById("subarrayInput").value
            .split(",")
            .map(Number);

        let maxActual = arr[0];
        let maxTotal = arr[0];

        for (let i = 1; i < arr.length; i++) {
            maxActual = Math.max(arr[i], maxActual + arr[i]);
            if (maxActual > maxTotal) maxTotal = maxActual;
        }

        document.getElementById("salida26").innerText =
            "Suma máxima: " + maxTotal;
    });
}

export function ejercicio27() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Vector 1:</p>
        <input id="array1Input" type="text" placeholder="Ej: 1,3,5" />
        <p>Vector 2:</p>
        <input id="array2Input" type="text" placeholder="Ej: 2,4,6" />
        <button id="btn27">Combinar</button>
        <p id="salida27"></p>
    `;

    document.getElementById("btn27").addEventListener("click", () => {
        const arr1 = document.getElementById("array1Input").value
            .split(",")
            .map(Number);

        const arr2 = document.getElementById("array2Input").value
            .split(",")
            .map(Number);

        let i = 0, j = 0;
        let combinado = [];

        while (i < arr1.length && j < arr2.length) {
            if (arr1[i] < arr2[j]) {
                combinado.push(arr1[i]);
                i++;
            } else {
                combinado.push(arr2[j]);
                j++;
            }
        }

        while (i < arr1.length) combinado.push(arr1[i++]);
        while (j < arr2.length) combinado.push(arr2[j++]);

        document.getElementById("salida27").innerText =
            "Combinado: " + combinado.join(", ");
    });
}

export function ejercicio28() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa un límite:</p>
        <input id="primeLimitInput" type="number" placeholder="Ej: 50" />
        <button id="btn28">Encontrar primos</button>
        <p id="salida28"></p>
    `;

    document.getElementById("btn28").addEventListener("click", () => {
        const limite = Number(document.getElementById("primeLimitInput").value);

        const esPrimo = new Array(limite + 1).fill(true);
        esPrimo[0] = esPrimo[1] = false;

        for (let i = 2; i * i <= limite; i++) {
            if (esPrimo[i]) {
                for (let j = i * i; j <= limite; j += i) {
                    esPrimo[j] = false;
                }
            }
        }

        const primos = [];

        for (let i = 2; i <= limite; i++) {
            if (esPrimo[i]) primos.push(i);
        }

        document.getElementById("salida28").innerText =
            "Primos: " + primos.join(", ");
    });
}

export function ejercicio29() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Matriz 1 (filas con ; y números con ,):</p>
        <input id="matrix1Input" type="text" placeholder="Ej: 1,2;3,4" />
        <p>Matriz 2:</p>
        <input id="matrix2Input" type="text" placeholder="Ej: 5,6;7,8" />
        <button id="btn29">Multiplicar</button>
        <p id="salida29"></p>
    `;

    document.getElementById("btn29").addEventListener("click", () => {
        const m1 = document.getElementById("matrix1Input").value
            .split(";")
            .map(f => f.split(",").map(Number));

        const m2 = document.getElementById("matrix2Input").value
            .split(";")
            .map(f => f.split(",").map(Number));

        const filas1 = m1.length;
        const cols1 = m1[0].length;
        const filas2 = m2.length;
        const cols2 = m2[0].length;

        if (cols1 !== filas2) {
            document.getElementById("salida29").innerHTML =
                "No se pueden multiplicar.";
            return;
        }

        const resultadoMatriz = Array.from({ length: filas1 }, () =>
            Array(cols2).fill(0)
        );

        for (let i = 0; i < filas1; i++) {
            for (let j = 0; j < cols2; j++) {
                for (let k = 0; k < cols1; k++) {
                    resultadoMatriz[i][j] += m1[i][k] * m2[k][j];
                }
            }
        }

        document.getElementById("salida29").innerHTML =
            resultadoMatriz.map(f => f.join(", ")).join("<br>");
    });
}

export function ejercicio30() {
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <p>Ingresa números separados por comas:</p>
        <input id="mergeSortInput" type="text" placeholder="Ej: 5,3,8,1" />
        <button id="btn30">Ordenar</button>
        <p id="salida30"></p>
    `;

    document.getElementById("btn30").addEventListener("click", () => {
        const arr = document.getElementById("mergeSortInput").value
            .split(",")
            .map(Number);

        function mergeSort(a) {
            if (a.length <= 1) return a;

            const mid = Math.floor(a.length / 2);
            const left = a.slice(0, mid);
            const right = a.slice(mid);

            return merge(mergeSort(left), mergeSort(right));
        }

        function merge(a, b) {
            let res = [];
            let i = 0, j = 0;

            while (i < a.length && j < b.length) {
                if (a[i] < b[j]) res.push(a[i++]);
                else res.push(b[j++]);
            }

            return [...res, ...a.slice(i), ...b.slice(j)];
        }

        const ordenado = mergeSort(arr);

        document.getElementById("salida30").innerText =
            "Ordenado: " + ordenado.join(", ");
    });
}



