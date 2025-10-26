// for the search bar 
    document.getElementById('search-icon').addEventListener('click', function(event) {
        event.preventDefault(); 
        var searchBar = document.getElementById('search-bar');
        if (searchBar.style.display === 'none' || searchBar.style.display === '') {
            searchBar.style.display = 'inline';
            searchBar.focus(); 
        } else {
            searchBar.style.display = 'none'; 
        }
    });


// for the magnifier the pink card 

 
    const image = document.getElementById("image");
        const magnifier = document.getElementById("magnifier");
        const zoomLevel =2;

        image.addEventListener("mousemove", function (e) {
            const { left, top, width, height } = image.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            
            magnifier.style.display = "block";
           
            magnifier.style.left = `${e.clientX - 450}px`; 
            magnifier.style.top = `${e.clientY - 450}px`; 

            magnifier.style.backgroundImage = `url(${image.src})`;
            magnifier.style.backgroundSize = `${width * zoomLevel}px ${height * zoomLevel}px`; 
            magnifier.style.backgroundPosition = `-${x * zoomLevel - 40}px -${y * zoomLevel - 40}px`; 
        });

        image.addEventListener("mouseleave", function () {
            magnifier.style.display = "none"; 
        });


// for the two buttons most popular and arrival 


document.addEventListener("DOMContentLoaded", function () {
    function showCategory(category) {
       
        document.querySelectorAll('.products').forEach(product => {
            product.style.display = 'none';
        });


        document.querySelectorAll('.' + category).forEach(product => {
            product.style.display = 'flex'; 
        });
    }

    
    showCategory('best-seller');

    document.querySelector(".filter-buttons button:nth-child(1)").addEventListener("click", () => showCategory('best-seller'));
    document.querySelector(".filter-buttons button:nth-child(2)").addEventListener("click", () => showCategory('new-arrival'));
});

//subscribe button the in footer 


function first() {
    let email = document.querySelector('.email').value;
    if (email === "") {
        alert("Please enter your email address.");
    } else if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
    } else {
        alert("Subscribed successfully!");
        
    }
}


function validateEmail(email) {
    let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


// the chat section 

document.addEventListener("DOMContentLoaded", function () {
    const sendButton = document.getElementById("send-btn");
    const inputField = document.getElementById("chat-input");
    const chatBody = document.querySelector(".chat-body");

   
    sendButton.addEventListener("click", function () {
        const userMessage = inputField.value.trim();
        if (userMessage !== "") {
            addMessage(userMessage, "user");
            inputField.value = ""; 

            
            setTimeout(() => {
                const botMessage = getBotResponse(userMessage); 
                addMessage(botMessage, "bot");
            }, 1000); 
        }
    });

   
    inputField.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            sendButton.click();
        }
    });

    
    function addMessage(message, sender) {
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("chat-message");
        if (sender === "user") {
            messageDiv.classList.add("user");
        } else {
            messageDiv.classList.add("bot");
        }
        messageDiv.textContent = message;
        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight; 
    }

    
    function getBotResponse(userMessage) {
       
        const responses = {
            "hello": "Hi there! How can I assist you today?",
            "how are you": "I'm Tao Tao, I'm just a bot, but I'm doing great! Thanks for asking.",
            "i need your help": "Sure! What can Tao Tao do for you? You can ask about general information or talk to me for some fun!",
            "can you chat": "Yes! Tao Tao can chat with you about anything. Just type your question or message.",
            "thank you": "You're welcome! Let me know if you need anything else.",
            "bye": "Goodbye! Have a great day!",
        };

       
        const lowerCaseMessage = userMessage.toLowerCase();
        return responses[lowerCaseMessage] || "Sorry, Tao Tao didn't understand that. Can you ask something else?";
    }
});


  // to add like or remove it to the heart 
  document.querySelectorAll('.heart-icon').forEach(heart => {
    heart.addEventListener('click', function () {
       
        this.classList.toggle('liked');
    });
});

// the search filter 


document.getElementById("search-bar").addEventListener("input", function () {
    const searchValue = this.value.toLowerCase().trim();
    const products = document.querySelectorAll(".products");

    products.forEach((product) => {
        const title = product.querySelector(".product-title").textContent.toLowerCase();
        if (title.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});






 // Show popup after 5 seconds
 window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('popupOverlay').style.display = 'flex';
            }, 5000); 
        });

        
        document.getElementById('closeBtn').addEventListener('click', function() {
            document.getElementById('popupOverlay').style.display = 'none';
        });

        
        document.getElementById('popupOverlay').addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });

     
        document.getElementById('subscribeBtnbtn').addEventListener('click', function() {
            const email = document.getElementById('email').value;
            if (email) {
                alert('Thank you for subscribing!');
                document.getElementById('popupOverlay').style.display = 'none';
            } else {
                alert('Please enter a valid email address.');
            }
        });

      // responsive


      document.addEventListener('DOMContentLoaded', function() {
        const menuIcon = document.querySelector('.menu-icon');
        const menu = document.querySelector('.menu');
        const categoryItem = document.querySelector('.list .item:nth-child(2)');
        const searchIcon = document.getElementById('search-icon');
        const searchBar = document.getElementById('search-bar');
        
        // Toggle mobile menu
        menuIcon.addEventListener('click', function() {
            this.classList.toggle('open');
            menu.classList.toggle('active');
        });
        
        // Toggle category dropdown on mobile
        if (categoryItem) {
            const categoryLink = categoryItem.querySelector('.link');
            categoryLink.addEventListener('click', function(e) {
                if (window.innerWidth < 1024) {
                    e.preventDefault();
                    categoryItem.classList.toggle('active');
                }
            });
        }
        
       
        
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menu.contains(e.target) && !menuIcon.contains(e.target) && menu.classList.contains('active')) {
                menuIcon.classList.remove('open');
                menu.classList.remove('active');
            }
        });
    });