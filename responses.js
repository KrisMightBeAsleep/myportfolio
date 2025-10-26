// конфигурация firebase (моя личная конфигурация из firebase)
const firebaseConfig = {
  apiKey: "AIzaSyCym9p1UoCZvTk3mEIbQwptTI39vyMmHko",
  authDomain: "fir-project-portfo.firebaseapp.com",
  projectId: "fir-project-portfo",
  storageBucket: "fir-project-portfo.firebasestorage.app",
  messagingSenderId: "118216791621",
  appId: "1:118216791621:web:f1337b76e5f6b10b3fb52c"
};

// инициализация firebsae
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// элементы страницы
const responseForm = document.getElementById('responseForm');
const userNameInput = document.getElementById('userName');
const responseInput = document.getElementById('responseInput');
const responsesContainer = document.getElementById('responsesContainer');

// загрузка сохраненного ника
function loadUserSession() {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
        userNameInput.value = savedUsername;
    }
}

// сохранение ника
function saveUserSession(username) {
    localStorage.setItem('username', username);
}

// показывает загрузку
responsesContainer.innerHTML = '<div class="loading">Загрузка отзывов... <span class="heart"></span></div>';

// загрузка сохраненного н ика
document.addEventListener('DOMContentLoaded', function() {
    loadUserSession();
});

// отправка отзыва
responseForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const userName = userNameInput.value.trim();
    const responseText = responseInput.value.trim();
    
    if (!userName || !responseText) {
        alert('Пожалуйста, заполни все поля!');
        return;
    }
    
    try {
        // сохранение ника
        saveUserSession(userName);
        
        // сохранения отзыва в базу данных от firestore
        await db.collection('responses').add({
            username: userName,
            content: responseText,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        // очищение поля текста отзыва
        responseInput.value = '';
        responseInput.focus();
        
    } catch (error) {
        console.error('ошибка при добавлении:', error);
        alert('попробуйте еще раз, ошибка');
    }
});

// загрузка отзывов
db.collection('responses')
    .orderBy('createdAt', 'desc')
    .onSnapshot(snapshot => {
        responsesContainer.innerHTML = '';
        
        if (snapshot.empty) {
            responsesContainer.innerHTML = '<div class="loading">Отзывов пока нету</div>';
            return;
        }
        
        snapshot.forEach(doc => {
            const response = doc.data();
            const responseElement = document.createElement('div');
            responseElement.className = 'response-item'; 
            
            // форматирование даты
            let dateText = 'Только что';
            if (response.createdAt) {
                const date = response.createdAt.toDate();
                dateText = date.toLocaleString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
            }
            
            responseElement.innerHTML = `
                <div class="note-header">
                    <div class="note-username">${response.username}</div>
                </div>
                <div class="note-content">${response.content}</div>
                <div class="note-date"> ${dateText}</div>
            `;
            responsesContainer.appendChild(responseElement);
        });
    }, (error) => {
        console.error('Ошибка при загрузке отзывов:', error);
        responsesContainer.innerHTML = '<div class="loading">ошибка, проверьте инет</div>';
    });