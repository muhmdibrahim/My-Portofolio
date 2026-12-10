// 1. Scroll to Top Button
const scrollToTopButton = document.createElement("button");
scrollToTopButton.textContent = "↑";
scrollToTopButton.classList.add("scroll-to-top");
document.body.appendChild(scrollToTopButton);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollToTopButton.style.display = "block";
    } else {
        scrollToTopButton.style.display = "none";
    }
});

scrollToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// 2. theme Toggle Button
const themeToggleButton = document.createElement('button');
themeToggleButton.classList.add('theme-toggle');
document.body.appendChild(themeToggleButton);

const darkModeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
let storedTheme = null;
try { storedTheme = localStorage.getItem('theme'); } catch (err) { storedTheme = null; }

function applyTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
    themeToggleButton.textContent = isDark ? "☀️ Light" : "🌙 Dark";
}

applyTheme(storedTheme ? storedTheme === 'dark' : !!(darkModeQuery && darkModeQuery.matches));

themeToggleButton.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-theme');
    applyTheme(isDark);
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (err) {}
});

/*
const blogContainer = document.querySelector('.blog .content');
const addBlogButton = document.getElementById('add-blog');

addBlogButton.addEventListener('click', () => {
    const title = document.getElementById('blog-title').value;
    const content = document.getElementById('blog-content').value;

    if (title && content) {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';

        blogCard.innerHTML = `
            <div class="icon">
                <i class="fas fa-blog"></i>
            </div>
            <div class="blog-info">
                <h3>${title}</h3>
                <p>${content}</p>
                <a href="#" class="read-more">Read More</a>
            </div>
        `;

        blogContainer.appendChild(blogCard);

        // Clear input fields
        document.getElementById('blog-title').value = '';
        document.getElementById('blog-content').value = '';
    } 
    else {
        alert('Please fill out both fields.');
    }
});
*/
