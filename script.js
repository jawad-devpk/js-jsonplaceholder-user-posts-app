
fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("container");
        data.forEach(user => {
            let card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h3>${user.name}</h3>
                <button class="btn">See Details</button>
            `;
            container.appendChild(card);

            card.querySelector(".btn").addEventListener("click", () => {
                window.location.href = `details.html?id=${user.id}`;
            });
        });
    });

