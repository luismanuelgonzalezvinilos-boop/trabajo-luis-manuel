const sugerencias = [
  "Ford Mustang",
  "Chevrolet Camaro",
  "Nissan GTR",
  "Toyota Supra",
  "Mazda RX7",
  "Honda Civic",
  "BMW M3",
  "Audi R8",
  "Lamborghini Aventador",
  "Ferrari 488"
];

const input = document.getElementById("searchInput");
const lista = document.getElementById("suggestions");

// Detecta mientras escribes
input.addEventListener("input", buscar);

function buscar() {
  const texto = input.value.toLowerCase();
  lista.innerHTML = "";

  if (texto === "") return;

  const filtrados = sugerencias.filter(item =>
    item.toLowerCase().includes(texto)
  );

  filtrados.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    li.onclick = () => {
      input.value = item;
      lista.innerHTML = ""; // Borra sugerencias al seleccionar
    };
    lista.appendChild(li);
  });
}
