const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

const details = document.getElementById("details");

if (!userId) {
    details.innerText = "User ID not found";
} else {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(res => res.json())
        .then(user => {
            details.innerHTML = `
                <p><b>Name:</b> ${user.name}</p>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Phone:</b> ${user.phone}</p>
                <p><b>City:</b> ${user.address.city}</p>
            `;

            const seeButton = document.createElement("button");
            seeButton.innerText = "See Posts";

            details.appendChild(seeButton);

            seeButton.addEventListener("click", () => {
                window.location.href = `allpost.html?id=${userId}`;
            });
        })
        .catch(() => {
            details.innerText = "Failed to load user details";
        });
}
