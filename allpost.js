const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

const target = document.getElementById("allPost");

if (!userId) {
    target.innerText = "User ID not found";
} else {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        .then(res => res.json())
        .then(posts => {
            posts.forEach(post => {

                const h5 = document.createElement("h5");
                const p = document.createElement("p");
                const btn = document.createElement("button");

                h5.innerText = post.title;
                p.innerText = post.body;
                btn.innerText = "See Comments";

                target.append(h5, p, btn);

                btn.addEventListener("click", () => {
                    window.location.href = `comment.html?postId=${post.id}`;
                });
            });
        })
        .catch(() => {
            target.innerText = "Failed to load posts";
        });
}

