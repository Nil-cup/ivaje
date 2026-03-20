import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, push} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js";


const appSettings = {
  databaseURL: "https://viaje-dde0e-default-rtdb.europe-west1.firebasedatabase.app/"
};

const app = initializeApp(appSettings);
const database = getDatabase(app);

const itemsInDb = ref(database, "lugar")


const addButton = document.getElementById("add-button");
const inputField = document.getElementById("input");
const aeroport = document.getElementById("aeropuerto");
const desc = document.getElementById("descripcio");
const imatge = document.getElementById("imatge");



function addItem() {
  const destino = inputField.value.trim();
  const ae = aeroport.value;
    const des = desc.value;
      const i = imatge.value;

  const viaje = {
    destino: destino,
    aeropuerto: ae,
    descripció: des,
    imatge: i
  };

  push(itemsInDb, viaje);

}
addButton.addEventListener("click", addItem);

