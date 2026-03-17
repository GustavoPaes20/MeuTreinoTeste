// Import functions from the Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwyKDZY19v2eC3dBfspwwgI0V13rrnHHg",
  authDomain: "meutreino-940c0.firebaseapp.com",
  projectId: "meutreino-940c0",
  storageBucket: "meutreino-940c0.appspot.com",
  messagingSenderId: "663709387206",
  appId: "1:663709387206:web:7e9c53f78fac84a40d0ac7",
  measurementId: "G-B20E342WXM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Get a reference to the 'treinos' collection
const colRef = collection(db, 'treinos');

// Get DOM elements
const btnAdd = document.getElementById('btn-add');
const inputExercise = document.getElementById('exercise');
const inputReps = document.getElementById('reps');
const listElement = document.getElementById('exercise-list');

// --- Add new exercise ---
btnAdd.addEventListener('click', async () => {
    const nome = inputExercise.value;
    const repeticao = inputReps.value;

    if (nome && repeticao) {
        try {
            // Add a new document to the "treinos" collection
            await addDoc(colRef, {
                nome: nome,
                repeticao: repeticao,
                criadoEm: new Date()
            });
            
            // Clear the input fields
            inputExercise.value = '';
            inputReps.value = '';
        } catch (error) {
            console.error("Error saving document:", error);
        }
    } else {
        alert("Please fill out all fields!");
    }
});

// --- Real-time listener for exercises ---
const q = query(colRef, orderBy("criadoEm", "desc"));

onSnapshot(q, (snapshot) => {
    listElement.innerHTML = ""; // Clear the current list

    if (snapshot.empty) {
        listElement.innerHTML = '<li class="empty-msg">Nenhum treino hoje! 💪</li>';
        return;
    }

    snapshot.docs.forEach(doc => {
        const dado = doc.data();
        const li = document.createElement('li');
        li.classList.add('exercise-item');
        
        li.innerHTML = `
            <div>
                <strong>${dado.nome}</strong>
                <span>${dado.repeticao}</span>
            </div>
            <span class="check-mark">✅</span>
        `;
        listElement.appendChild(li);
    });
});
