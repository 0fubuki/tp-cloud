import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } 
       from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCj2RbSGxsYad7pdqhZCQMduKLUaUR5tec",
    authDomain: "tp-cloud-m1-7d049.firebaseapp.com",
    projectId: "tp-cloud-m1-7d049",
    storageBucket: "tp-cloud-m1-7d049.firebasestorage.app",
    messagingSenderId: "713106249217",
    appId: "1:713106249217:web:cc7e80b25a3990019b9200"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colRef = collection(db, "messages");

// Ajout de données
const form = document.getElementById("message-form");
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = document.getElementById("username").value;
    const text = document.getElementById("message-text").value;
    try {
        await addDoc(colRef, {
            name: user,
            content: text,
            timestamp: serverTimestamp()
        });
        form.reset();
    } catch (error) {
        console.error("Erreur d'ajout : ", error);
    }
});

// Lecture en temps réel
const listContainer = document.getElementById("messages-list");
const q = query(colRef, orderBy("timestamp", "desc"));
onSnapshot(q, (snapshot) => {
    listContainer.innerHTML = "";
    snapshot.docs.forEach(doc => {
        const data = doc.data();
        const div = document.createElement("div");
        div.innerHTML = `<strong>${data.name}</strong> : ${data.content}`;
        listContainer.appendChild(div);
    });
});