//BUSCAR USUARIO
const ingreseNombre = document.querySelector("#usuario"); //INPUT DE USUARIO
const btnBuscar = document.querySelector("#btn-buscar"); //BOTON DE BUSCAR
//REGISTRAR JUGADOR
const usuarioReg = document.querySelector("#user"); //INPUT DE USUARIO (CREAR)
const passReg = document.querySelector("#pass"); //INPUT DE CONTRASEÑA (CREAR)
const botonReg = document.querySelector("#btnReg"); //BOTON DE REGISTRAR
const exito = document.querySelector("#parra");
//MODAL EMERGENTE
const mostrarBoton = document.querySelector("#mostrarBoton");
const cerrarModalBtn = document.querySelector("#cerrarModal");
const modalFondo = document.querySelector("#modalFondo");
//CARGA DE FICHAS
const cargaModal = document.querySelector("#modalCarga");
const saldoIngresado = document.querySelector("#car");
const acreditar = document.querySelector("#btnCargar");
//DESCARGA DE FICHAS
const montoDescarga = document.querySelector("#des");
const descargarFichas = document.querySelector("#btnDescargar");
const contenedorDescarga = document.querySelector("#modalDescarga");
//CAMBIAR CONTRASEÑA
const contenedorDeCambio = document.querySelector("#contenedorCambio");
const nuevaIngresada = document.querySelector("#ingreseNueva");
const confirmarNueva = document.querySelector("#confirmacion");
const btnCambiar = document.querySelector("#cambiar");
let usuarioBuscado = null;
mostrarBoton.addEventListener("click", () => {
  modalFondo.style.display = "flex";
});

cerrarModalBtn.addEventListener("click", () => {
  modalFondo.style.display = "none";
});

let usuariosGuardados =
  JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];

class Crear {
  constructor(usuario, contraseña, saldo) {
    this.usuario = usuario;
    this.contraseña = contraseña;
    this.saldo = saldo;
  }
}

botonReg.addEventListener("click", () => {
  const usuarioIngresado = usuarioReg.value.trim();
  const contraseñaIngresada = passReg.value;
  if (usuarioIngresado === "" || contraseñaIngresada === "") {
    alert("Completa los campos vacios");
    return;
  }
  const cargarSaldo = saldoIngresado.value.trim();
  const saldoNumerico = parseInt(cargarSaldo) || 0;
  const verificar =
    JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
  const aliasDuplicado = verificar.some((x) => {
    return x.usuario === usuarioIngresado;
  });
  if (aliasDuplicado) {
    alert("Error duplicated alias");
    usuarioReg.value = "";
    return;
  }
  const nuevoUser = new Crear(
    usuarioIngresado,
    contraseñaIngresada,
    saldoNumerico
  );
  verificar.push(nuevoUser);
  alert("Usuario registrado con éxito");
  modalFondo.style.display = "none";
  usuarioReg.value = "";
  passReg.value = "";
  localStorage.setItem("usuariosRegistrados", JSON.stringify(verificar));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalFondo.style.display = "none  ";
  }
});
let nuevoContenedor = document.querySelector("#nuevoMuestrario");
let divContenedor = document.querySelector("#contenedor");
btnBuscar.addEventListener("click", () => {
  divContenedor.style.display = "flex";
  usuarioBuscado = ingreseNombre.value.trim();
  if (usuarioBuscado === "") {
    alert("Debe ingresar un nombre de usuario");
    return;
  }
  const buscarUsuario = localStorage.getItem("usuariosRegistrados");
  if (!buscarUsuario) {
    alert("No hay usuarios registrados en el sistema.");
    return;
  }
  const buscarArray = JSON.parse(buscarUsuario);

  const usuarioEncontrado = buscarArray.find((usuario) => {
    return usuario.usuario === usuarioBuscado;
  });
  const elUser = document.createElement("p");
  const btn1 = document.createElement("button");
  const btn2 = document.createElement("button");
  const btn3 = document.createElement("button");
  const btn4 = document.createElement("button");
  divContenedor.innerHTML = "";
  divContenedor.appendChild(elUser);
  divContenedor.appendChild(btn1);
  divContenedor.appendChild(btn2);
  divContenedor.appendChild(btn3);
  divContenedor.appendChild(btn4);
  if (usuarioEncontrado) {
    elUser.textContent = `${usuarioEncontrado.usuario}`;
    btn1.textContent = "+";
    btn2.textContent = "-";
    btn3.textContent = "🔑";
    btn4.textContent = "👁️";
  } else {
    elUser.textContent = `El usuario "${usuarioBuscado}" no existe.`;
    btn1.style.display = "none";
    btn2.style.display = "none";
    btn3.style.display = "none";
    btn4.style.display = "none";
  }
  btn1.addEventListener("click", () => {
    cargaModal.style.display = "flex";
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        cargaModal.style.display = "none";
      }
    });
  });
  btn2.addEventListener("click", () => {
    contenedorDescarga.style.display = "flex";
  });
  descargarFichas.addEventListener("click", () => {
    const nuevoSaldo = parseInt(montoDescarga.value.trim());
    if (isNaN(nuevoSaldo)) {
      alert("Porfavor ingrese un numero válido.");
      return;
    }
    const baja = JSON.parse(localStorage.getItem("usuariosRegistrados"));
    let usuarioModificado = false;
    baja.find((u) => {
      if (u.usuario === usuarioBuscado) {
        u.saldo = parseInt(u.saldo) - nuevoSaldo;
        usuarioModificado = true;
      }
    });
    if (usuarioModificado) {
      localStorage.setItem("usuariosRegistrados", JSON.stringify(baja));
      alert("Operación correcta.");
      montoDescarga.value = "";
    } else {
      alert(`Usuario : ${usuarioBuscado}, no encontrado!`);
    }
    modalDescarga.style.display = "none";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modalDescarga.style.display = "none";
    }
  });

  btn3.addEventListener("click", () => {
    if (!usuarioBuscado) {
      alert("Debe buscar un usuario");
    }
    contenedorDeCambio.style.display = "flex";
    nuevaIngresada.value = "";
    confirmarNueva.value = "";
    btnCambiar.addEventListener("click", () => {
      const newIngresada = nuevaIngresada.value.trim();
      const newConfirm = confirmarNueva.value.trim();
      if (newIngresada !== newConfirm) {
        alert("Las contraseñas deben coincidir");
        return;
      }
      if (newIngresada === "" || newConfirm === "") {
        alert("Completa los campos vacios");
        return;
      }
      contenedorDeCambio.style.display = "none";
      let traer = JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];
      let usuarioCambiado = false;
      traer.find((u) => {
        if (u.usuario === usuarioBuscado) {
          u.contraseña = newIngresada;

          usuarioCambiado = true;
          return true;
        }
      });
      if (usuarioCambiado) {
        localStorage.setItem("usuariosRegistrados", JSON.stringify(traer));
        alert(`Listo! Nueva contraseña de ${usuarioBuscado}: ${newIngresada}!`);
        newIngresada = "";
        newConfirm = "";
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        contenedorDeCambio.style.display = "none";
      }
    });
  });
  btn4.addEventListener("click", () => {
    nuevoContenedor.style.display = "flex";
    if (!usuarioBuscado) {
      alert("Debe buscar un usuario");
      return;
    }
    const buscarObjeto =
      JSON.parse(localStorage.getItem("usuariosRegistrados")) || [];

    const encontrarObjeto = buscarObjeto.find((u) => {
      return u.usuario === usuarioBuscado;
    });

    if (!encontrarObjeto) {
      alert("No se encontro el usuario");
      return;
    }
    const verSaldo = encontrarObjeto.saldo;
    const divNew = document.createElement("div");
    divNew.textContent = `Su saldo es de $${verSaldo}`;
    divNew.id = "muestrario";
    nuevoContenedor.appendChild(divNew);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        nuevoContenedor.style.display = "none";
        nuevoContenedor.textContent = "";
      }
    });
  });
});

acreditar.addEventListener("click", () => {
  const saldoNuevo = parseInt(saldoIngresado.value.trim());
  if (isNaN(saldoNuevo)) {
    alert("Porfavor ingrese un numero válido.");
    return;
  }
  const acreditacion = JSON.parse(localStorage.getItem("usuariosRegistrados"));
  let usuarioModificado = false;
  acreditacion.find((u) => {
    if (u.usuario === usuarioBuscado) {
      u.saldo = parseInt(u.saldo) + saldoNuevo;
      usuarioModificado = true;
    }
  });
  if (usuarioModificado) {
    localStorage.setItem("usuariosRegistrados", JSON.stringify(acreditacion));
    alert("Operación correcta.");
    saldoIngresado.value = "";
  } else {
    alert(`Usuario : ${usuarioBuscado}, no encontrado!`);
  }
  cargaModal.style.display = "none";
});
