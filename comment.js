const params = new URLSearchParams(window.location.search);
const postId = params.get("postId");

const postDiv = document.getElementById("post");
const commentDiv = document.getElementById("all-comment");

if (!postId) {
    postDiv.innerText = "Post ID not found";
} else {

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then(res => res.json())
        .then(post => {
            postDiv.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;
        });

    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
        .then(res => res.json())
        .then(comments => {
            comments.forEach(comment => {
                const h4 = document.createElement("h4");
                h4.innerText = comment.body;
                commentDiv.appendChild(h4);
            });
        });
}
