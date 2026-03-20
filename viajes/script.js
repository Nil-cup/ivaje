import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";

const appSettings = {
    databaseURL: "https://viaje-dde0e-default-rtdb.europe-west1.firebasedatabase.app/"
};

const app = initializeApp(appSettings);
const database = getDatabase(app);
const destinosInDB = ref(database, "lugar");

const boton = document.getElementById("random-button");
const l = document.getElementById("hola");

let destinosArray = [];

function addElement(destino) {
    l.innerHTML = "";
    const h1 = document.createElement("h1");
    h1.textContent = destino.destino;
    l.appendChild(h1);
}

onValue(destinosInDB, snapshot => {
    destinosArray = snapshot.exists() ? Object.values(snapshot.val()) : [];
});

boton.addEventListener("click", () => {
    if (!destinosArray.length) return alert("No hay destinos ");

    const destinoAleatorio = destinosArray[Math.floor(Math.random() * destinosArray.length)];

    addElement(destinoAleatorio);
});