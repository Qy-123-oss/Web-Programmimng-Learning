document.addEventListener('DOMContentLoaded', () => {
    loadPosts();
    const form = document.getElementById('addPostForm');
    form.addEventListener('submit', addPost);
});

function addPost(e) {
    e.preventDefault();
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();

    if (title && content) {
        const post = { title, content };
        const posts = JSON.parse(localStorage.getItem('posts')) || [];
        posts.push(post);
        localStorage.setItem('posts', JSON.stringify(posts));
        renderPosts(posts);
        document.getElementById('postTitle').value = '';
        document.getElementById('postContent').value = '';
    }
}

function loadPosts() {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    renderPosts(posts);
}

function renderPosts(posts) {
    const postList = document.getElementById('posts');
    postList.innerHTML = '';

    posts.forEach((post, index) => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <button onclick="deletePost(${index})">Delete</button>
        `;
        postList.appendChild(listItem);
    });
}

function deletePost(index) {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    posts.splice(index, 1);
    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts(posts);
}
