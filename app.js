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

const colors = ["#a78bfa","#60a5fa","#34d399","#f87171","#fbbf24","#f472b6"];
function getColor(name) {
    let hash = 0;
    for (let c of name) hash += c.charCodeAt(0);
    return colors[hash % colors.length];
}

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
        console.error("Erreur : ", error);
    }
});

const listContainer = document.getElementById("messages-list");
const myName = () => document.getElementById("username").value;

const q = query(colRef, orderBy("timestamp", "asc"));
onSnapshot(q, (snapshot) => {
    listContainer.innerHTML = "";
    snapshot.docs.forEach(doc => {
        const data = doc.data();
        const isMe = data.name === myName();
        const color = getColor(data.name);
        const initial = data.name.charAt(0).toUpperCase();

        const row = document.createElement("div");
        row.className = "bubble-row" + (isMe ? " me" : "");

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.style.background = color;
        avatar.textContent = initial;

        const bubble = document.createElement("div");
        bubble.className = "bubble";
        bubble.innerHTML = `<div class="sender">${data.name}</div>${data.content}`;

        row.appendChild(avatar);
        row.appendChild(bubble);
        listContainer.appendChild(row);
    });
    listContainer.scrollTop = listContainer.scrollHeight;
});