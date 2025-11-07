# Blog with Markdown Support - Day 33

A simple and elegant blog application with full Markdown support for writing and displaying blog posts.

## Features

- 📝 **Markdown Support** - Write blog posts using Markdown syntax
- 🎨 **Elegant Design** - Clean, modern dark theme with smooth animations
- 📱 **Responsive Layout** - Works beautifully on all devices
- 🚀 **Fast & Lightweight** - No heavy frameworks, pure vanilla JavaScript
- 📚 **Sample Posts** - Includes example blog posts to get you started

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript
- [Marked.js](https://marked.js.org/) - Markdown parser

## How to Use

1. Open `index.html` in your web browser
2. Browse the list of blog posts on the homepage
3. Click on any post card to read the full article
4. Use the "Back to Posts" button to return to the list

## Adding Your Own Posts

Edit the `blogPosts` array in `script.js` to add your own blog posts:

```javascript
{
    id: 5,
    title: "Your Post Title",
    date: "April 10, 2024",
    excerpt: "A brief description of your post",
    content: `# Your Markdown Content Here

Write your blog post using Markdown syntax...`
}
```

## Markdown Features Supported

- Headers (H1-H6)
- **Bold** and *italic* text
- Lists (ordered and unordered)
- Code blocks and inline code
- Blockquotes
- Links and images
- Tables
- Horizontal rules

## Project Structure

```
blog-with-markdown/
├── index.html      # Main HTML file
├── styles.css      # Styling and layout
├── script.js       # Blog logic and sample posts
└── README.md       # This file
```

## Day 33 of 100 Days of Code Challenge

This project demonstrates:
- Markdown parsing and rendering
- Dynamic content display
- Responsive web design
- Modern CSS techniques
- Clean JavaScript architecture

---

Happy coding! 🚀

