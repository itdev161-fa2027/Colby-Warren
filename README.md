# Colby-Warren

NASCAR 2027 & Super Bowl XL1

## Final Project Enhancement

**Student:** Colby Warren
**Course:** ITDEV-161-800
**Project Path:** B - Two Medium Enhancements

This final project enhances an existing full-stack blog
application built using React, Node.js, Express, and MongoDB.

### Enhancements Implemented

1. Markdown Support (Medium)
2. Post Categories (Medium)

### Video Demonstration

[Watch My Final Project Video Demonstration](https://youtu.be/oM7rmLm5FsM)

### Features Added

#### Markdown Support

- Markdown formatting for blog posts.
- Support for headings, bold text, and italic text.
- Ordered and unordered lists.
- Inline code and formatted code blocks.
- Markdown hyperlinks.
- Readable plain-text previews on post cards.
- Safe rendering of Markdown content.
- Custom CSS styling for formatted content.

#### Post Categories

- Category selection when creating and editing posts.
- Category labels displayed on post cards.
- Category labels displayed on individual post pages.
- Category filtering on the home page.
- An All option to display posts from every category.
- Back-end validation for invalid or missing categories.
- General category support for previously created posts.
- Appropriate messages when no matching posts are found.

Available categories:

- Technology
- Lifestyle
- Tutorial
- Sports
- Gaming
- General

### Technical Implementation

#### Markdown Support

The react-markdown and remark-gfm packages were used to
render Markdown content. The remove-markdown package was
used to generate readable plain-text previews on post cards.

Files modified:

- client/src/components/PostCard.jsx
- client/src/components/PostForm.jsx
- client/src/components/PostForm.css
- client/src/pages/PostDetail.jsx
- client/src/pages/PostDetail.css
- client/package.json
- client/package-lock.json

#### Post Categories

The Post schema was updated to include a category field
with a fixed list of valid categories.

The POST and PUT API routes validate categories before
creating or updating posts. The GET /api/posts endpoint
supports category filtering through a query parameter.

Example:

GET /api/posts?category=Technology

Files modified:

- models/Post.js
- server.js
- client/src/components/PostCard.jsx
- client/src/components/PostCard.css
- client/src/components/PostForm.jsx
- client/src/components/PostForm.css
- client/src/pages/CreatePost.jsx
- client/src/pages/EditPost.jsx
- client/src/pages/Home.jsx
- client/src/pages/Home.css
- client/src/pages/PostDetail.jsx
- client/src/pages/PostDetail.css
- client/src/services/api.js

#### Challenges and Solutions

One challenge was rendering Markdown content safely.
Testing confirmed that script tags displayed as text
instead of executing during the HTML safety test.

Another challenge was maintaining compatibility with
older posts. Posts created before categories were
implemented display the General category.

During API testing, I encountered a JWT authentication
error in Postman. I resolved the issue by providing a
valid token through the x-auth-token request header.

Back-end validation was tested using Postman. POST and
PUT requests containing invalid or missing categories
returned the expected 400 Bad Request responses.

### New Dependencies

The following packages were added to the React client:

- react-markdown: Renders Markdown content.
- remark-gfm: Adds GitHub Flavored Markdown support.
- remove-markdown: Removes Markdown syntax from post previews.

No additional packages were required for Post Categories.

### Setup Instructions

#### 1. Install Back-End Dependencies

From the project root directory, run:

```bash
npm install
```

#### 2. Install Front-End Dependencies

```bash
cd client
npm install
```

#### 3. Configure Environment Variables

Create a .env file in the project root directory.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your own credentials.

No additional environment variables are required for
the final project enhancements.

#### 4. Start the Back-End Server

From the project root directory, run:

```bash
npm run server
```

#### 5. Start the Front-End Application

Open a second terminal from the project root directory.

```bash
cd client
npm run dev
```

#### 6. Open the Application

Visit the following URL in your browser:

http://localhost:5173
