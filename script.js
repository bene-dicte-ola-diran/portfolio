// Sélection des éléments
const nav = document.querySelector('.navbar');
const messageEmoji = document.querySelector('.message-emoji');
const cercleImage = document.querySelectorAll('.cercle-image');

// Animation au survol de l'image de profil
    cercleImage.forEach(cercle => {
        cercle.addEventListener('mouseenter', () => {
        cercle.style.transform = 'scale(0.95)';
    });
 });

    cercleImage.forEach(cercle => {
        cercle.addEventListener('mouseleave', () => {
        cercle.style.transform = 'scale(1)';
    });
    });


// Gestion du scroll (Navbar & Floating Button)
window.addEventListener('scroll', () => {
    const scrollValue = window.scrollY;

    if (scrollValue > 50) {
        nav.style.background = '#00030cf1';
        nav.style.padding = '12px 5%';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        
        
        if (messageEmoji) {
            messageEmoji.style.background = 'rgb(116, 109, 182)';
        }
    } else {
        nav.style.background = 'transparent';
        nav.style.padding = '20px 5%';
        nav.style.boxShadow = 'none';
        
        if (messageEmoji) {
            messageEmoji.style.background = 'linear-gradient(135deg, #5249a5, #443b91)';
        }
    }
});


const menuToggle = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

// 1. Gérer l'ouverture et la FERMETURE au clic sur l'icône (Burger ou Croix)
menuToggle.addEventListener('click', () => {
    // On bascule la classe 'active' sur le menu
    navLinks.classList.toggle('active');
    
    // On change l'icône
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');

    // Gestion de la visibilité basée sur la présence de la classe 'active'
    if (navLinks.classList.contains('active')) {
        navLinks.style.visibility = 'visible';
    } 
});

// fermer le menu automatiquement quand on clique sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navLinks.style.visibility = 'hidden';
        
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});


const chatEmoji = document.querySelector('.message-emoji');
const chatBox = document.getElementById('chat-box');
const closeChat = document.getElementById('close-chat');
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatMessages = document.getElementById('chat-messages');

chatEmoji.classList.remove('fa-times');
chatEmoji.classList.add('fa-regular', 'fa-message');

let isFirstTime = true;
// Fonction pour basculer le chat et l'icône
chatEmoji.addEventListener('click', () => {
    const isOpened = chatBox.style.display === 'flex';


    if (isOpened) {
        chatBox.style.display = 'none';
        chatEmoji.classList.remove('fa-times');
        chatEmoji.classList.add('fa-regular', 'fa-message');
        chatEmoji.style.background = 'linear-gradient(90deg, rgb(82, 73, 165) 0%, rgb(68, 59, 145) 50%, rgb(82, 73, 165))';
        chatEmoji.style.border = '1px solid #3b83f65b';
        chatEmoji.style.textAlign = 'center';
        chatEmoji.style.transform = 'rotate(0deg)';

        
    } else {
        chatBox.style.display = 'flex';
        chatEmoji.classList.remove('fa-regular', 'fa-message');
        chatEmoji.classList.add('fas', 'fa-times');
        chatEmoji.style.background = '#05193a5b';
        chatEmoji.style.textAlign = 'center';
        chatEmoji.style.opacity ='0.7';
        chatEmoji.style.transform = 'scale(0.9) rotate(180deg)';
    }
    if (isFirstTime) {
            // On attend un tout petit peu que la fenêtre s'affiche (0.3s)
            setTimeout(() => {
                addMessage("Bonjour ! Je suis l'assistant IA de Bénédicte. Posez-moi des questions sur ses compétences ou son expérience.", 'bot');
            }, 300);
            
            isFirstTime = false; // On change la valeur pour que ça ne se répète plus
        }
});

//ajouter un message à l'écran
function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg', sender === 'user' ? 'user-msg' : 'bot-msg');
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; 
}

// envoyer le message et recevoir la réponse d'erreur
function handleSend() {
    const message = userInput.value.trim();
    if (message !== "") {
        addMessage(message, 'user'); 
        userInput.value = ""; 
        /*800ms seconde d'attente*/
        setTimeout(() => {
            addMessage("Désolé, je ne peux pas répondre pour le moment (Clé API manquante ou erreur réseau).", 'bot');
        }, 800);
    }
}

sendBtn.addEventListener('click', handleSend);

// la touche "Entrée"
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});