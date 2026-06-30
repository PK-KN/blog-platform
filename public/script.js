const API = "http://localhost:5000/api";

/* ===========================
   REGISTER
=========================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(`${API}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            });

            const data = await response.json();

            alert(data.message);

            if (response.ok) {
                window.location.href = "login.html";
            }

        } catch (error) {
            console.error(error);
            alert("Registration failed.");
        }
    });
}

/* ===========================
   LOGIN
=========================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            const response = await fetch(`${API}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.username);

                alert("Login Successful!");

                window.location.href = "dashboard.html";

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.error(error);
            alert("Login failed.");

        }

    });
}

/* ===========================
   LOGOUT
=========================== */

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("username");

    alert("Logged out successfully.");

    window.location.href = "login.html";
}

/* ===========================
   CHECK LOGIN
=========================== */

function isLoggedIn() {
    return localStorage.getItem("token");
}

/* ===========================
   LOAD ALL POSTS
=========================== */

async function loadPosts() {
    const postsContainer = document.getElementById("posts");

    if (!postsContainer) return;

    postsContainer.innerHTML = "";

    try {
        const response = await fetch(`${API}/posts`);
        const posts = await response.json();

        if (posts.length === 0) {
            postsContainer.innerHTML = "<p>No blog posts available.</p>";
            return;
        }

        posts.forEach(post => {

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
            <h3>${post.title}</h3>

            <p>${post.content}</p>

            <small>
                Author:
                ${post.author ? post.author.username : "Unknown"}
            </small>

            <br><br>

            ${isLoggedIn()
                    ? `
                <button onclick="editPost('${post._id}','${post.title}','${post.content}')">
                    Edit
                </button>

                <button onclick="deletePost('${post._id}')">
                    Delete
                </button>
                `
                    : ""
                }

            <hr>

            <h4>Comments</h4>

            <div id="comments-${post._id}"></div>

            ${isLoggedIn()
                    ? `
                <input
                    type="text"
                    id="comment-${post._id}"
                    placeholder="Write a comment..."
                >

                <button onclick="addComment('${post._id}')">
                    Add Comment
                </button>
                `
                    : "<p><i>Login to comment.</i></p>"
                }
        `;

            postsContainer.appendChild(card);
            loadComments(post._id);

        });

    } catch (error) {

        console.log(error);

    }
}

/* ===========================
   CREATE POST
=========================== */

const postForm = document.getElementById("postForm");

if (postForm) {

    postForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const title = document.getElementById("title").value;
        const content = document.getElementById("content").value;

        try {

            const response = await fetch(`${API}/posts`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + localStorage.getItem("token")
                },

                body: JSON.stringify({
                    title,
                    content
                })

            });

            const data = await response.json();

            alert(data.message);

            if (response.ok) {

                postForm.reset();

                loadPosts();

            }

        } catch (error) {

            console.log(error);

        }

    });

}

/* ===========================
   DELETE POST
=========================== */

async function deletePost(id) {

    if (!confirm("Delete this post?")) return;

    try {

        const response = await fetch(`${API}/posts/${id}`, {

            method: "DELETE",

            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }

        });

        const data = await response.json();

        alert(data.message);

        loadPosts();

    } catch (error) {

        console.log(error);

    }

}

/* ===========================
   EDIT POST
=========================== */

async function editPost(id, oldTitle, oldContent) {

    const title = prompt("Edit Title", oldTitle);

    if (title === null) return;

    const content = prompt("Edit Content", oldContent);

    if (content === null) return;

    try {

        const response = await fetch(`${API}/posts/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + localStorage.getItem("token")
            },

            body: JSON.stringify({
                title,
                content
            })

        });

        const data = await response.json();

        alert(data.message);

        loadPosts();

    } catch (error) {

        console.log(error);

    }

}

/* ===========================
   LOAD POSTS ON PAGE LOAD
=========================== */

loadPosts();