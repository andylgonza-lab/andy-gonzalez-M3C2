const d = Number(prompt("ingresa el diámetro (cm):"));
const r = d / 2;
const area = Math.PI * Math.pow(r, 2);

//  MENSAJE POR CONSOLA
 console.log("Área: ", area.toFixed(2), " cm²");

// MENSAJE POR ALERTA
// alert('Área: ' + area.toFixed(2) +  " cm²");
alert(`Área: ${area.toFixed(2)} cm²`);


// RESULTADO EN PAGINA
document.getElementById("resultado").textContent = `Área: ${area.toFixed(2)}  cm²`;

// ==========================================================================================

// var diametro = prompt("Ingrese el diámetro (cm");
// radio = diametro / 2;
// area = Math.PI * Math.pow(radio, 2);

// // MENSAJE POR CONSOLA
// console.log(area.toFixed(2));

// // MENSAJE POR VENTANA DE ALERTA

// window.alert("El valor del área para la circunferencia de diámetro " + diametro + " es igual a " + area.toFixed(2));

// // MUESTRA EL RESULTADO EN LA PÁGINA

// // resultado = document.getElementById("resultado");
// resultado.innerHTML = "El valor del area para la circunferencia de diametro " + diametro + " es igual a " + area.toFixed(2);