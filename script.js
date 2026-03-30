// 1. Users Data
let users = [
    {
        name: "lance raise",
        pic: "https://images.unsplash.com/photo-1724710152067-f5cda1ed9820?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "silent chaos in a loud world ✨ | not for everyone"
    },
    {
        name: "ahamed shalfa",
        pic: "https://images.unsplash.com/photo-1767027151557-43af9bea44f2?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQyNHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8",
        bio: "main character energy ☕ | coffee > everything ✨"
    },
    {
        name: "cristian agbedia",
        pic: "https://images.unsplash.com/photo-1767392060677-bb61631f538d?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDQ3MHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8",
        bio: "walking through dreams in doc martens 👟 | late night thinker"
    },
    {
        name: "jasy gallidon",
        pic: "https://images.unsplash.com/photo-1766039132515-ea88dc3950bd?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDU1Mnx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8",
        bio: "too glam to give a damn 💅 | filter free soul"
    },
    {
        name: "iryana studentes",
        pic: "https://images.unsplash.com/photo-1765296123897-1650215ad87c?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDYwMHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8",
        bio: "a little chaos, a lot of art 🎨 | just vibes"
    },
    {
        name: "dion martins",
        pic: "https://images.unsplash.com/photo-1764593154804-e7646a005ce0?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY0MHx0b3dKWkZza3BHZ3x8ZW58MHx8fHx8",
        bio: "don't text, just vibe 🌙 | soft heart, sharp mind"
    },
    
];

// 2. Function to create and show cards
function showUsers(arr) {
    const cardsContainer = document.querySelector(".cards");
    cardsContainer.innerHTML = "";   // Clear previous cards

    arr.forEach(function (user) {
        // Create card
        const card = document.createElement("div");
        card.classList.add("card");

        // Image
        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        // Blurred background layer
        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");

        // Content
        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("h3");
        heading.textContent = user.name;

        const para = document.createElement("p");
        para.textContent = user.bio;

        content.appendChild(heading);
        content.appendChild(para);

        // Append everything
        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        cardsContainer.appendChild(card);
    });
}

// 3. Initial display (show all cards on page load)
showUsers(users);



// 4. Search functionality - Fixed selector + safe code
const inp = document.querySelector(".search-box");   // ← Changed from ".inp" to ".search-box"

if (inp) {
    inp.addEventListener("input", function () {
        const searchTerm = inp.value.toLowerCase().trim();

        const filteredUsers = users.filter((user) => {
            return user.name.toLowerCase().startsWith(searchTerm);
        });

        showUsers(filteredUsers);
    });
} else {
    console.error("Search input not found! Check your HTML class name.");
}