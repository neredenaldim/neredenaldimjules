document.addEventListener('DOMContentLoaded', () => {
    const postContainer = document.getElementById('post-container');

    // Function to create a new post element
    const createPost = () => {
        const post = document.createElement('div');
        post.classList.add('post');

        const img = document.createElement('img');
        const randomHeight = Math.floor(Math.random() * 200) + 300; // Random height between 300 and 500
        img.src = `https://picsum.photos/400/${randomHeight}`;
        img.alt = 'Product Image';

        const title = document.createElement('h3');
        title.textContent = 'A Newly Loaded Product';

        const description = document.createElement('p');
        description.textContent = 'This is a description for a product that was just loaded by scrolling.';

        const link = document.createElement('a');
        link.href = '#';
        link.target = '_blank';
        link.textContent = 'View Product';

        post.appendChild(img);
        post.appendChild(title);
        post.appendChild(description);
        post.appendChild(link);

        return post;
    };

    // Function to add more posts
    const loadMorePosts = () => {
        for (let i = 0; i < 4; i++) {
            postContainer.appendChild(createPost());
        }
    };

    // Infinite scroll listener
    window.addEventListener('scroll', () => {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
            loadMorePosts();
        }
    });

    // Load initial posts if the container is empty
    if (postContainer.children.length === 0) {
        loadMorePosts();
    }
});
