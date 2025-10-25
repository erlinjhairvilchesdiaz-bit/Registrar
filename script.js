const registroHoras = document.getElementById("registroHoras");
const inputExtra = document.getElementById("horasExtra");
const JORNADA = 7; // jornada fija
const registros = JSON.parse(localStorage.getItem("registrosHoras")) || [];

mostrarRegistros();

// Registrar jornada normal
document.getElementById("btnJornada").addEventListener("click", () => {
  const fecha = new Date().toLocaleString();
  const registro = { fecha, jornada: JORNADA, extra: 0 };
  registros.push(registro);
  guardarYMostrar();
});

// Agregar horas extra
document.getElementById("btnAgregarExtra").addEventListener("click", () => {
  const extra = parseFloat(inputExtra.value);
  if (isNaN(extra) || extra <= 0) {
    alert("Por favor, ingresa un número válido de horas extra.");
    return;
  }

  const fecha = new Date().toLocaleString();
  const registro = { fecha, jornada: JORNADA, extra };
  registros.push(registro);
  inputExtra.value = "";
  guardarYMostrar();
});

// Limpiar registros
document.getElementById("btnLimpiar").addEventListener("click", () => {
  if (confirm("¿Borrar todos los registros?")) {
    localStorage.removeItem("registrosHoras");
    registros.length = 0;
    mostrarRegistros();
  }
});

function guardarYMostrar() {
  localStorage.setItem("registrosHoras", JSON.stringify(registros));
  mostrarRegistros();
}

function mostrarRegistros() {
  registroHoras.innerHTML = "";
  if (registros.length === 0) {
    registroHoras.innerHTML = "<p style='text-align:center;color:#999;'>No hay registros aún.</p>";
    return;
  }

  registros.slice().reverse().forEach(r => {
    const esExtra = r.extra > 0;
    registroHoras.innerHTML += `
      <div class="entry ${esExtra ? "extra" : ""}">
        <strong>${r.jornada} h ${esExtra ? `+ ${r.extra} h extra` : ""}</strong>
        <span>${r.fecha}</span>
      </div>`;
  });
}

