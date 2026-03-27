import { useState } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

const initialPosts = [
  {
    id: 1,
    title: 'Getting Started with React',
    category: 'React',
    author: 'Musadique Hussain',
    date: '15 Mar 2024',
    emoji: '⚛️',
    readTime: '5 min read',
    tags: ['React', 'JavaScript', 'Frontend'],
    excerpt: 'React is a powerful JavaScript library for building user interfaces. In this post we explore the core concepts that every React developer should know.',
    content: `React is a JavaScript library developed by Facebook for building user interfaces. It uses a component-based architecture which makes your code reusable and easy to maintain.

One of the most important concepts in React is the Virtual DOM. Instead of updating the real DOM directly, React creates a virtual copy and only updates what has actually changed. This makes React apps very fast and efficient.

Components are the building blocks of React. Every part of your UI is a component — from a simple button to an entire page. Components can be functional or class-based, but today most developers prefer functional components with hooks.

State and Props are the two main ways to manage data in React. State is data that belongs to a component and can change over time. Props are data passed from a parent component to a child component.

Hooks like useState, useEffect, and useContext allow you to use React features inside functional components. They were introduced in React 16.8 and have completely changed how React developers write code.

If you are just starting out, the best way to learn React is to build small projects. Start with a counter, then a todo app, then something more complex. Practice is the key to mastering React.`,
  },
  {
    id: 2,
    title: 'CSS Tips Every Developer Should Know',
    category: 'CSS',
    author: 'Sara Ahmed',
    date: '10 Mar 2024',
    emoji: '🎨',
    readTime: '4 min read',
    tags: ['CSS', 'Design', 'Frontend'],
    excerpt: 'CSS can be tricky but with the right techniques you can write clean and maintainable styles. Here are the top CSS tips every developer should have in their toolkit.',
    content: `CSS stands for Cascading Style Sheets and it controls how your HTML elements look on the screen. While it looks simple at first, CSS has many powerful features that can save you a lot of time.

Flexbox is one of the most useful CSS tools. It allows you to align and distribute elements inside a container with just a few lines of code. Use display flex, justify-content, and align-items to control your layout easily.

CSS Grid is even more powerful than Flexbox for two-dimensional layouts. With grid-template-columns and grid-template-rows you can create complex layouts that would have taken much longer with older methods.

CSS Variables allow you to store values and reuse them throughout your stylesheet. Define them once at the top and change the entire theme of your website by updating a single value.

Media queries are essential for responsive design. They allow you to apply different styles based on the screen size. Always design for mobile first and then add styles for larger screens.

The box model is fundamental to understanding CSS. Every element has margin, border, padding and content. Using box-sizing border-box makes your life much easier because it includes padding and border in the total width calculation.`,
  },
  {
    id: 3,
    title: 'JavaScript ES6 Features You Must Know',
    category: 'JavaScript',
    author: 'Omar Sheikh',
    date: '05 Mar 2024',
    emoji: '⚡',
    readTime: '6 min read',
    tags: ['JavaScript', 'ES6', 'Programming'],
    excerpt: 'ES6 introduced many powerful features to JavaScript. Arrow functions, destructuring, spread operator and more. Let us go through the ones you will use every single day.',
    content: `ES6, also known as ECMAScript 2015, was a major update to JavaScript that introduced many features developers use every day. If you are writing modern JavaScript, you are probably already using ES6 without even knowing it.

Arrow functions provide a shorter syntax for writing functions. Instead of writing function keyword every time, you can use the arrow syntax. They also handle the this keyword differently which is very useful in certain situations.

Destructuring allows you to extract values from arrays and objects into separate variables. This makes your code much cleaner and easier to read, especially when working with function parameters or API responses.

The spread operator allows you to expand an array or object into individual elements. It is incredibly useful for copying arrays, merging objects, and passing multiple arguments to functions.

Template literals allow you to embed expressions inside strings using backticks and dollar sign curly brace syntax. This replaces messy string concatenation with clean and readable code.

Promises and async await are how modern JavaScript handles asynchronous operations. Instead of callback hell, you can write asynchronous code that looks and behaves like synchronous code, making it much easier to understand and debug.

Modules allow you to split your code into separate files and import and export what you need. This is the foundation of how React components are structured.`,
  },
  {
    id: 4,
    title: 'Building REST APIs with Node.js',
    category: 'Backend',
    author: 'Bilal Syed',
    date: '28 Feb 2024',
    emoji: '🖥️',
    readTime: '7 min read',
    tags: ['Node.js', 'API', 'Backend'],
    excerpt: 'Node.js makes it easy to build fast and scalable REST APIs. In this post we walk through creating a complete API with Express including routes, middleware and error handling.',
    content: `Node.js is a JavaScript runtime built on Chrome's V8 engine. It allows you to run JavaScript on the server side, which means you can use the same language for both frontend and backend development.

Express.js is the most popular framework for building web applications and APIs with Node.js. It provides a simple and flexible way to define routes, handle requests, and send responses.

A REST API follows specific conventions for how clients and servers communicate. You use HTTP methods like GET, POST, PUT, and DELETE to perform operations on resources. Each resource has its own URL called an endpoint.

Middleware functions are a core concept in Express. They have access to the request and response objects and can modify them or end the request-response cycle. Common middleware includes body-parser, cors, and authentication middleware.

Error handling is very important in any API. Always use try-catch blocks for async operations and create a global error handler middleware to catch any unhandled errors and send a proper response to the client.

MongoDB with Mongoose is a popular choice for the database layer when building Node.js APIs. Mongoose provides a schema-based way to model your data and makes it easy to perform database operations.

Always secure your API by validating inputs, using environment variables for sensitive data, and implementing proper authentication using JWT tokens.`,
  },
  {
    id: 5,
    title: 'Git and GitHub for Beginners',
    category: 'Tools',
    author: 'Hina Fatima',
    date: '20 Feb 2024',
    emoji: '🐙',
    readTime: '5 min read',
    tags: ['Git', 'GitHub', 'Tools'],
    excerpt: 'Version control is an essential skill for every developer. Learn how to use Git and GitHub to track your code changes, collaborate with others and never lose your work again.',
    content: `Git is a version control system that tracks changes to your files over time. It allows you to go back to any previous version of your code, which is incredibly useful when something breaks or you want to experiment with new features.

The basic Git workflow involves three steps. First you make changes to your files. Then you stage the changes using git add. Finally you commit the changes using git commit with a descriptive message explaining what you changed.

Branches are one of the most powerful features of Git. They allow you to create a separate copy of your code to work on a new feature without affecting the main codebase. When the feature is ready you merge it back into the main branch.

GitHub is a cloud platform that hosts your Git repositories online. It allows you to share your code with others, collaborate on projects, and contribute to open source software. Every developer should have a GitHub profile.

Pull requests are how collaboration works on GitHub. When you want to add your changes to a project, you create a pull request. Other team members can review your code, leave comments, and approve or reject the changes.

Some essential Git commands to know: git init to start a new repository, git clone to copy an existing repository, git status to see what has changed, git log to see the commit history, and git push to upload your changes to GitHub.`,
  },
  {
    id: 6,
    title: 'Responsive Design with Flexbox',
    category: 'CSS',
    author: 'Nida Tariq',
    date: '14 Feb 2024',
    emoji: '📱',
    readTime: '4 min read',
    tags: ['CSS', 'Flexbox', 'Responsive'],
    excerpt: 'Flexbox has revolutionised how we build layouts on the web. Learn how to use it to create fully responsive designs that work beautifully on every screen size.',
    content: `Flexbox, short for Flexible Box Layout, is a CSS layout model that makes it easy to design flexible and responsive layouts. Before Flexbox, developers relied on floats and positioning which were difficult to use and often produced unexpected results.

To use Flexbox, simply add display flex to a container element. This makes all direct children into flex items that you can control using various Flexbox properties. The container is called the flex container and the children are called flex items.

The flex-direction property controls whether items are arranged in a row or column. The default is row which arranges items horizontally. Use column to stack items vertically.

Justify-content controls how items are distributed along the main axis. Space-between puts equal space between items, space-around adds space around each item, and center places all items in the middle.

Align-items controls how items are positioned along the cross axis. Use center to vertically center items inside a container, which used to be very difficult with older CSS techniques.

The flex-wrap property allows items to wrap onto multiple lines when they do not all fit in one row. This is essential for responsive designs where the content needs to reflow on smaller screens.

Media queries combined with Flexbox give you full control over your responsive layout. Change the flex-direction from row to column on small screens to stack elements vertically for a better mobile experience.`,
  },
];

const categories = ['All', ...new Set(initialPosts.map(p => p.category))];

const categoryColor = (cat) => {
  const map = {
    React:      { bg: '#eaf4fb', color: '#3498db', border: '#3498db' },
    CSS:        { bg: '#fef0fb', color: '#9b59b6', border: '#9b59b6' },
    JavaScript: { bg: '#fef9e7', color: '#f39c12', border: '#f39c12' },
    Backend:    { bg: '#eafaf1', color: '#2ecc71', border: '#2ecc71' },
    Tools:      { bg: '#fdecea', color: '#e74c3c', border: '#e74c3c' },
  };
  return map[cat] || { bg: '#f0f4f8', color: '#888', border: '#888' };
};


function PostCard({ post }) {
  const navigate = useNavigate();
  const cat = categoryColor(post.category);
  return (
    <div
      onClick={() => navigate(`/post/${post.id}`)}
      style={{
        backgroundColor: 'white', borderRadius: '14px',
        padding: '24px', cursor: 'pointer',
        boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
        border: '2px solid transparent',
        transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
        e.currentTarget.style.borderColor = cat.border;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.07)';
        e.currentTarget.style.borderColor = 'transparent';
      }}
    >
    
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <span style={{ fontSize: '40px' }}>{post.emoji}</span>
        <span style={{
          backgroundColor: cat.bg, color: cat.color,
          padding: '4px 12px', borderRadius: '20px',
          fontSize: '11px', fontWeight: 'bold', border: `1px solid ${cat.border}`
        }}>
          {post.category}
        </span>
      </div>

  
      <h3 style={{ color: '#2c3e50', marginBottom: '10px', fontSize: '16px', lineHeight: '1.4' }}>
        {post.title}
      </h3>

   
      <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>
        {post.excerpt}
      </p>

    
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {post.tags.map(tag => (
          <span key={tag} style={{
            backgroundColor: '#f0f4f8', color: '#666',
            padding: '2px 10px', borderRadius: '10px', fontSize: '11px', fontWeight: 'bold'
          }}>
            #{tag}
          </span>
        ))}
      </div>

   
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: '12px', borderTop: '1px solid #f0f0f0',
        fontSize: '12px', color: '#aaa'
      }}>
        <span>✍️ {post.author}</span>
        <span>📅 {post.date}</span>
        <span>⏱️ {post.readTime}</span>
      </div>
    </div>
  );
}


function HomePage() {
  const [search,  setSearch]  = useState('');
  const [catFilter, setCatFilter] = useState('All');

  const filtered = initialPosts
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()) ||
                 p.author.toLowerCase().includes(search.toLowerCase()))
    .filter(p => catFilter === 'All' || p.category === catFilter);

  return (
    <div style={{ padding: '28px 40px' }}>

   
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px', marginBottom: '24px'
      }}>
        {[
          { label: '📝 Total Posts',    value: initialPosts.length,                                       bg: '#3498db' },
          { label: '👥 Authors',        value: new Set(initialPosts.map(p => p.author)).size,              bg: '#2ecc71' },
          { label: '🏷️ Categories',     value: categories.length - 1,                                     bg: '#f39c12' },
          { label: '⏱️ Total Read Time', value: initialPosts.reduce((a, p) => a + parseInt(p.readTime), 0) + ' mins', bg: '#9b59b6' },
        ].map(stat => (
          <div key={stat.label} style={{
            backgroundColor: stat.bg, color: 'white',
            padding: '18px', borderRadius: '12px', textAlign: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{stat.value}</div>
            <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.9 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      
      <div style={{
        backgroundColor: 'white', borderRadius: '14px',
        padding: '16px 20px', marginBottom: '24px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center'
      }}>
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search posts or authors..."
          style={{
            flex: 1, minWidth: '200px', padding: '10px 14px',
            borderRadius: '8px', border: '2px solid #e0e0e0',
            outline: 'none', fontSize: '14px'
          }} />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map(cat => {
            const c = cat === 'All' ? { bg: '#667eea', color: 'white' } : categoryColor(cat);
            return (
              <button key={cat} onClick={() => setCatFilter(cat)} style={{
                padding: '7px 14px', borderRadius: '20px',
                fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', border: 'none',
                backgroundColor: catFilter === cat ? (cat === 'All' ? '#667eea' : c.color) : '#f0f4f8',
                color: catFilter === cat ? 'white' : '#666',
              }}>
                {cat}
              </button>
            );
          })}
        </div>
        <span style={{ color: '#aaa', fontSize: '13px', whiteSpace: 'nowrap' }}>
          {filtered.length} posts
        </span>
      </div>


      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#aaa', padding: '60px', fontSize: '16px' }}>
          😕 No posts found
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '20px'
        }}>
          {filtered.map(post => <PostCard key={post.id} post={post} />)}
        </div>
      )}
    </div>
  );
}


function PostPage() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const post       = initialPosts.find(p => p.id === parseInt(id));
  const related    = initialPosts.filter(p => p.category === post?.category && p.id !== post?.id).slice(0, 2);

  if (!post) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#aaa' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>😕</div>
      <div style={{ fontSize: '18px', marginBottom: '20px' }}>Post not found</div>
      <button onClick={() => navigate('/')} style={{
        padding: '10px 24px', backgroundColor: '#667eea',
        color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold'
      }}>← Back to Blog</button>
    </div>
  );

  const cat = categoryColor(post.category);

  return (
    <div style={{ padding: '28px 40px', maxWidth: '860px', margin: '0 auto' }}>


      <button onClick={() => navigate('/')} style={{
        padding: '9px 18px', backgroundColor: 'white',
        color: '#667eea', border: '2px solid #667eea',
        borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold',
        fontSize: '13px', marginBottom: '24px', display: 'inline-flex', alignItems: 'center', gap: '6px'
      }}>
        ← Back to Blog
      </button>

     
      <div style={{
        backgroundColor: 'white', borderRadius: '16px',
        padding: '36px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        marginBottom: '24px'
      }}>
  
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <span style={{ fontSize: '56px' }}>{post.emoji}</span>
          <span style={{
            backgroundColor: cat.bg, color: cat.color,
            padding: '5px 16px', borderRadius: '20px',
            fontSize: '12px', fontWeight: 'bold', border: `1px solid ${cat.border}`
          }}>
            {post.category}
          </span>
        </div>

        <h1 style={{ color: '#2c3e50', fontSize: '26px', lineHeight: '1.4', marginBottom: '16px' }}>
          {post.title}
        </h1>

     
        <div style={{
          display: 'flex', gap: '20px', flexWrap: 'wrap',
          padding: '14px 18px', backgroundColor: '#f8f9fa',
          borderRadius: '10px', marginBottom: '24px', fontSize: '13px', color: '#888'
        }}>
          <span>✍️ {post.author}</span>
          <span>📅 {post.date}</span>
          <span>⏱️ {post.readTime}</span>
        </div>

   
        <p style={{
          color: '#555', fontSize: '15px', lineHeight: '1.7',
          borderLeft: '4px solid #667eea', paddingLeft: '16px',
          marginBottom: '24px', fontStyle: 'italic'
        }}>
          {post.excerpt}
        </p>

    
        <div>
          {post.content.split('\n\n').map((para, i) => (
            <p key={i} style={{
              color: '#444', fontSize: '15px', lineHeight: '1.8',
              marginBottom: '18px'
            }}>
              {para}
            </p>
          ))}
        </div>

    
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #f0f0f0' }}>
          {post.tags.map(tag => (
            <span key={tag} style={{
              backgroundColor: '#f0f4f8', color: '#667eea',
              padding: '4px 14px', borderRadius: '20px',
              fontSize: '12px', fontWeight: 'bold', border: '1px solid #667eea'
            }}>
              #{tag}
            </span>
          ))}
        </div>
      </div>

    
      {related.length > 0 && (
        <div>
          <h3 style={{ color: '#2c3e50', marginBottom: '14px', fontSize: '16px' }}>
            📚 Related Posts
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {related.map(p => <PostCard key={p.id} post={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}


function App() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

 
      <div style={{
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white', padding: '22px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)'
      }}>
        <div onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <h1 style={{ fontSize: '24px', margin: '0 0 2px' }}>📝 DevBlog</h1>
          <p style={{ margin: 0, opacity: 0.85, fontSize: '13px' }}>Tutorials, tips and tech articles</p>
        </div>
        <div style={{ display: 'flex', gap: '16px', fontSize: '13px', opacity: 0.9 }}>
          <span>⚛️ React</span>
          <span>🎨 CSS</span>
          <span>⚡ JavaScript</span>
          <span>🖥️ Backend</span>
        </div>
      </div>

    
      <Routes>
        <Route path="/"          element={<HomePage />} />
        <Route path="/post/:id"  element={<PostPage />} />
      </Routes>

    </div>
  );
}

export default App;
