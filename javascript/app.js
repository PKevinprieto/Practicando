//BUSCAR USUARIO
const ingreseNombre = document.querySelector("#usuario"); //INPUT DE USUARIO
const btnBuscar = document.querySelector("#btn-buscar"); //BOTON DE BUSCAR
//REGISTRAR JUGADOR
const usuarioReg = document.querySelector("#user"); //INPUT DE USUARIO (CREAR)
const passReg = document.querySelector("#pass"); //INPUT DE CONTRASEÑA (CREAR)
const botonReg = document.querySelector("#btnReg"); //BOTON DE REGISTRAR
//MODAL EMERGENTE
const mostrarBoton = document.querySelector("#mostrarBoton");
const cerrarModalBtn = document.querySelector("#cerrarModal");
const modalFondo = document.querySelector("#modalFondo");

mostrarBoton.addEventListener("click", () => {
  modalFondo.style.display = "flex";
});

cerrarModalBtn.addEventListener("click", () => {
  modalFondo.style.display = "none";
});

let usuariosGuardados =
  JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];

class Crear {
  constructor(usuario, contraseña) {
    this.usuario = usuario;
    this.contraseña = contraseña;
  }
}

botonReg.addEventListener("click", () => {
  const usuarioIngresado = usuarioReg.value.trim();
  const contraseñaIngresada = passReg.value;
  const nuevoUser = new Crear(usuarioIngresado, contraseñaIngresada);
  usuariosGuardados.push(nuevoUser);
  modalFondo.style.display = "none";
  usuarioReg.value = "";
  passReg.value = "";
  localStorage.setItem(
    "usuariosRegistrados",
    JSON.stringify(usuariosGuardados)
  );
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalFondo.style.display = "none  ";
  }
});

btnBuscar.addEventListener("click", () => {
  const usuarioBuscado = ingreseNombre.value.trim();

  const buscarUsuario = localStorage.getItem("usuariosRegistrados");
  if (!buscarUsuario) {
    alert("No hay usuarios registrados en el sistema.");
    return;
  }
  const buscarArray = JSON.parse(buscarUsuario);

  const usuarioEncontrado = buscarArray.find((usuario) => {
    return usuario.usuario === usuarioBuscado;
  });
  const div = document.querySelector("#contenedor");
  const elUser = document.createElement("p");
  const btn1 = document.createElement("button");
  const btn2 = document.createElement("button");
  const btn3 = document.createElement("button");

  div.innerHTML = "";
  div.appendChild(elUser);
  div.appendChild(btn1);
  div.appendChild(btn2);
  div.appendChild(btn3);
  if (usuarioEncontrado) {
    elUser.textContent = `${usuarioEncontrado.usuario}`;
    btn1.textContent = "+";
    btn2.textContent = "-";
    btn3.textContent = "🔑";
  } else {
    elUser.textContent = `El usuario "${usuarioBuscado}" no existe.`;
  }
});
