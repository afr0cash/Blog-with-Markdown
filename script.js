// Sample blog posts with markdown content
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with Web Development",
        date: "March 15, 2024",
        excerpt: "A comprehensive guide to starting your journey in web development, covering HTML, CSS, and JavaScript fundamentals.",
        content: `# Getting Started with Web Development

Welcome to the exciting world of web development! Whether you're a complete beginner or looking to refresh your skills, this guide will help you get started.

## Why Web Development?

Web development is one of the most accessible and rewarding fields in technology. You can:

- **Build anything you imagine** - from simple websites to complex web applications
- **Work from anywhere** - many developers work remotely
- **See immediate results** - your code runs in a browser instantly
- **Join a vibrant community** - millions of developers share knowledge and help each other

## The Three Pillars

### HTML (Structure)
HTML provides the structure of your webpage. Think of it as the skeleton:

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
</body>
</html>
\`\`\`

### CSS (Style)
CSS makes your webpage beautiful. It controls colors, layouts, fonts, and animations.

### JavaScript (Behavior)
JavaScript adds interactivity. It makes your page dynamic and responsive to user actions.

## Next Steps

1. **Set up your environment** - Get a code editor like VS Code
2. **Practice daily** - Consistency is key to learning
3. **Build projects** - Apply what you learn by creating real projects
4. **Join communities** - Connect with other developers

> "The best way to learn is by doing." - Start building today!

Happy coding! 🚀`
    },
    {
        id: 2,
        title: "Understanding JavaScript Closures",
        date: "March 20, 2024",
        excerpt: "Deep dive into one of JavaScript's most powerful features - closures. Learn how they work and when to use them.",
        content: `# Understanding JavaScript Closures

Closures are one of JavaScript's most powerful and often misunderstood features. Let's break them down.

## What is a Closure?

A closure is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned.

## Simple Example

\`\`\`javascript
function outerFunction(x) {
    // Outer function's variable
    const outerVariable = x;
    
    // Inner function (closure)
    function innerFunction(y) {
        console.log(outerVariable + y);
    }
    
    return innerFunction;
}

const addFive = outerFunction(5);
addFive(10); // Outputs: 15
\`\`\`

Even though \`outerFunction\` has finished executing, \`innerFunction\` still has access to \`outerVariable\`.

## Common Use Cases

### 1. Data Privacy
Closures allow you to create private variables:

\`\`\`javascript
function createCounter() {
    let count = 0;
    
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count
    };
}

const counter = createCounter();
counter.increment(); // count is now 1
counter.increment(); // count is now 2
// count is not directly accessible - it's private!
\`\`\`

### 2. Function Factories
Create functions with preset parameters:

\`\`\`javascript
function multiplyBy(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
\`\`\`

## Key Takeaways

- Closures give functions access to outer scope variables
- They enable data privacy and function factories
- They're created every time a function is created
- Understanding closures is essential for advanced JavaScript

Master closures, and you'll unlock a new level of JavaScript proficiency! 💪`
    },
    {
        id: 3,
        title: "CSS Grid vs Flexbox: When to Use What",
        date: "March 25, 2024",
        excerpt: "A practical guide to choosing between CSS Grid and Flexbox for your layout needs. Learn the differences and best practices.",
        content: `# CSS Grid vs Flexbox: When to Use What

Both CSS Grid and Flexbox are powerful layout tools, but they serve different purposes. Let's explore when to use each.

## The Fundamental Difference

**Flexbox** is designed for **one-dimensional layouts** (either row OR column).

**Grid** is designed for **two-dimensional layouts** (rows AND columns simultaneously).

## When to Use Flexbox

Use Flexbox when you need to:

- Align items in a single direction (row or column)
- Distribute space within a container
- Create navigation bars
- Center content vertically or horizontally
- Build flexible components

### Example: Navigation Bar

\`\`\`css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
}
\`\`\`

## When to Use Grid

Use Grid when you need to:

- Create complex two-dimensional layouts
- Define both rows and columns explicitly
- Build page layouts (header, sidebar, main, footer)
- Create card grids with consistent sizing
- Overlap items

### Example: Page Layout

\`\`\`css
.page-layout {
    display: grid;
    grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";
    min-height: 100vh;
}
\`\`\`

## Can You Use Both?

**Absolutely!** They work great together:

- Use **Grid** for the overall page layout
- Use **Flexbox** for components within grid items

## Quick Decision Guide

| Scenario | Use |
|----------|-----|
| Navigation bar | Flexbox |
| Card grid | Grid |
| Centering content | Flexbox |
| Complex page layout | Grid |
| Form layout | Flexbox |
| Dashboard | Grid |

## Best Practices

1. **Start with Grid** for page-level layouts
2. **Use Flexbox** for component-level layouts
3. **Combine them** when appropriate
4. **Don't overthink it** - both are powerful tools

Remember: There's no "better" option - they're complementary tools for different jobs! 🎨`
    },
    {
        id: 4,
        title: "Building Responsive Web Design",
        date: "April 1, 2024",
        excerpt: "Learn the principles and techniques for creating websites that look great on all devices, from mobile phones to desktop computers.",
        content: `# Building Responsive Web Design

In today's multi-device world, responsive design isn't optional—it's essential. Let's explore how to build websites that adapt beautifully to any screen size.

## What is Responsive Design?

Responsive web design ensures your website looks and works perfectly on:
- 📱 Mobile phones (320px - 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## Core Principles

### 1. Fluid Grids
Use relative units instead of fixed pixels:

\`\`\`css
.container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
}
\`\`\`

### 2. Flexible Images
Images should scale with their containers:

\`\`\`css
img {
    max-width: 100%;
    height: auto;
}
\`\`\`

### 3. Media Queries
Apply different styles at different breakpoints:

\`\`\`css
/* Mobile First Approach */
.container {
    padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
    .container {
        padding: 2rem;
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        padding: 3rem;
    }
}
\`\`\`

## Mobile-First Approach

Start with mobile styles, then enhance for larger screens:

\`\`\`css
/* Base styles (mobile) */
.card {
    width: 100%;
    margin-bottom: 1rem;
}

/* Enhance for larger screens */
@media (min-width: 768px) {
    .card {
        width: 48%;
        display: inline-block;
    }
}

@media (min-width: 1024px) {
    .card {
        width: 31%;
    }
}
\`\`\`

## Common Breakpoints

\`\`\`css
/* Mobile */
@media (max-width: 767px) { }

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) { }

/* Desktop */
@media (min-width: 1024px) { }

/* Large Desktop */
@media (min-width: 1440px) { }
\`\`\`

## Modern CSS Features

### CSS Grid & Flexbox
These make responsive layouts much easier:

\`\`\`css
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}
\`\`\`

### Container Queries (New!)
Size elements based on container, not viewport:

\`\`\`css
.card {
    container-type: inline-size;
}

@container (min-width: 300px) {
    .card-title {
        font-size: 1.5rem;
    }
}
\`\`\`

## Testing Tips

1. **Use browser DevTools** - Test different device sizes
2. **Test on real devices** - Nothing beats actual hardware
3. **Check touch targets** - Buttons should be at least 44x44px
4. **Test orientation** - Both portrait and landscape

## Key Takeaways

✅ Start mobile-first  
✅ Use relative units (%, rem, em)  
✅ Leverage Grid and Flexbox  
✅ Test on multiple devices  
✅ Keep performance in mind  

Responsive design is about creating great experiences for everyone, everywhere! 🌐`
    }
];

// Initialize the blog
document.addEventListener('DOMContentLoaded', () => {
    // Configure marked options
    if (typeof marked !== 'undefined') {
        marked.setOptions({
            breaks: true,
            gfm: true,
        });
    }

    renderBlogList();
});

// Render the list of blog posts
function renderBlogList() {
    const postsGrid = document.getElementById('postsGrid');
    const blogList = document.getElementById('blogList');
    const blogPostView = document.getElementById('blogPostView');

    postsGrid.innerHTML = '';

    blogPosts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <h2>${post.title}</h2>
            <div class="post-meta">
                <span>📅</span>
                <span>${post.date}</span>
            </div>
            <p class="post-excerpt">${post.excerpt}</p>
            <div class="read-more">Read more →</div>
        `;

        postCard.addEventListener('click', () => {
            showBlogPost(post.id);
        });

        postsGrid.appendChild(postCard);
    });

    blogList.style.display = 'block';
    blogPostView.style.display = 'none';
}

// Show a specific blog post
function showBlogPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    const blogList = document.getElementById('blogList');
    const blogPostView = document.getElementById('blogPostView');
    const postContent = document.getElementById('postContent');

    // Convert markdown to HTML
    let htmlContent = '';
    if (typeof marked !== 'undefined') {
        htmlContent = marked.parse(post.content);
    } else {
        htmlContent = `<p>Markdown parser not loaded. Please check your connection.</p>`;
    }

    postContent.innerHTML = `
        <div class="post-header">
            <h1>${post.title}</h1>
            <div class="post-meta">
                <span>📅</span>
                <span>${post.date}</span>
            </div>
        </div>
        <div class="post-body">
            ${htmlContent}
        </div>
    `;

    blogList.style.display = 'none';
    blogPostView.style.display = 'block';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Back button functionality
document.getElementById('backBtn').addEventListener('click', () => {
    renderBlogList();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

