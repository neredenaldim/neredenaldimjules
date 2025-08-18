document.addEventListener('DOMContentLoaded', () => {
    const postContainer = document.getElementById('post-container');
    const menuLinks = document.querySelectorAll('.menu a[data-section]');

    // load posts or create demo data
    let posts = JSON.parse(localStorage.getItem('posts')) || [
        {
            id: 1,
            user: 'Ayşe',
            mediaType: 'image',
            src: 'https://picsum.photos/seed/p1/500/400',
            description: 'Bu çantayı çok sevdim!',
            link: 'https://example.com/urun1',
            views: 120,
            comments: ['Harika duruyor']
        },
        {
            id: 2,
            user: 'Mehmet',
            mediaType: 'video',
            src: 'https://www.w3schools.com/html/mov_bbb.mp4',
            description: 'Sipariş verdiğim kulaklık incelemesi',
            link: 'https://example.com/urun2',
            views: 80,
            comments: []
        },
        {
            id: 3,
            user: 'Elif',
            mediaType: 'image',
            src: 'https://picsum.photos/seed/p3/500/500',
            description: 'Bu kazağı nereden aldım?',
            link: 'https://example.com/urun3',
            views: 200,
            comments: ['Güzelmiş', 'Ben de aldım']
        }
    ];

    const followed = new Set(JSON.parse(localStorage.getItem('followed')) || []);

    function save() {
        localStorage.setItem('posts', JSON.stringify(posts));
        localStorage.setItem('followed', JSON.stringify([...followed]));
    }

    function render(list) {
        postContainer.innerHTML = '';
        list.forEach(post => {
            const card = document.createElement('div');
            card.className = 'post';

            const followBtn = document.createElement('button');
            followBtn.textContent = followed.has(post.user) ? 'Takipten Çık' : 'Takip Et';
            followBtn.addEventListener('click', () => {
                if (followed.has(post.user)) {
                    followed.delete(post.user);
                } else {
                    followed.add(post.user);
                }
                followBtn.textContent = followed.has(post.user) ? 'Takipten Çık' : 'Takip Et';
                save();
            });
            card.appendChild(followBtn);

            let mediaEl;
            if (post.mediaType === 'video') {
                mediaEl = document.createElement('video');
                mediaEl.src = post.src;
                mediaEl.controls = true;
            } else {
                mediaEl = document.createElement('img');
                mediaEl.src = post.src;
                mediaEl.alt = post.description;
            }
            card.appendChild(mediaEl);

            const title = document.createElement('h3');
            title.textContent = post.user;
            card.appendChild(title);

            const desc = document.createElement('p');
            desc.textContent = post.description;
            card.appendChild(desc);

            const link = document.createElement('a');
            link.href = post.link;
            link.target = '_blank';
            link.textContent = 'Ürün Linki';
            card.appendChild(link);

            const meta = document.createElement('div');
            meta.className = 'meta';
            meta.innerHTML = `<span>${post.views} görüntülenme</span>`;

            const commentBtn = document.createElement('button');
            commentBtn.className = 'comment-btn';
            commentBtn.dataset.id = post.id;
            commentBtn.textContent = `Yorum Yap (${post.comments.length})`;
            meta.appendChild(commentBtn);
            card.appendChild(meta);

            postContainer.appendChild(card);
        });
        attachCommentHandlers();
    }

    function attachCommentHandlers() {
        document.querySelectorAll('.comment-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = Number(btn.dataset.id);
                const comment = prompt('Yorumunuz:');
                if (comment) {
                    const post = posts.find(p => p.id === id);
                    post.comments.push(comment);
                    btn.textContent = `Yorum Yap (${post.comments.length})`;
                    save();
                }
            });
        });
    }

    function sortAndRender(section) {
        let list = [...posts];
        if (section === 'popular') {
            list.sort((a, b) => b.views - a.views);
        } else if (section === 'commented') {
            list.sort((a, b) => b.comments.length - a.comments.length);
        }
        render(list);
    }

    menuLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            menuLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            sortAndRender(link.dataset.section);
        });
    });

    sortAndRender('explore');
});
