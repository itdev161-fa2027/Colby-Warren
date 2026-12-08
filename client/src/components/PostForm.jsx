import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./PostForm.css";
import "../pages/PostDetail.css";

const categories = [
  "Technology",
  "Lifestyle",
  "Tutorial",
  "Sports",
  "Gaming",
  "General",
];

const PostForm = ({ mode, initialData, onSubmit, onCancel, loading }) => {
  // Start with the post's values when editing, or empty fields when creating
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    body: initialData?.body || "",
    category: initialData?.category || "General",
  });

  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState("write");

  const { title, body, category } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!body.trim()) {
      newErrors.body = "Body is required";
    } else if (body.trim().length < 10) {
      newErrors.body = "Body must be at least 10 characters";
    }

    if (!categories.includes(category)) {
      newErrors.category = "Please select a valid category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setActiveTab("write");
      return;
    }

    await onSubmit(title.trim(), body.trim(), category);
  };

  return (
    <div className="post-form">
      <h2>{mode === "create" ? "Create New Post" : "Edit Post"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={onChange}
            placeholder="Enter post title"
            className={errors.title ? "input-error" : ""}
            disabled={loading}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={category}
            onChange={onChange}
            className={errors.category ? "input-error" : ""}
            disabled={loading}
          >
            {categories.map((categoryOption) => (
              <option key={categoryOption} value={categoryOption}>
                {categoryOption}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="field-error">{errors.category}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor={activeTab === "write" ? "body" : undefined}>
            Body
          </label>

          <p className="markdown-help">
            Markdown supported: headings, bold, italics, lists, links, and code
            blocks.
          </p>

          <div className="markdown-tabs">
            <button
              type="button"
              className={`markdown-tab ${activeTab === "write" ? "active" : ""}`}
              onClick={() => setActiveTab("write")}
              aria-pressed={activeTab === "write"}
            >
              Write
            </button>

            <button
              type="button"
              className={`markdown-tab ${activeTab === "preview" ? "active" : ""}`}
              onClick={() => setActiveTab("preview")}
              aria-pressed={activeTab === "preview"}
            >
              Preview
            </button>
          </div>

          {activeTab === "write" ? (
            <textarea
              id="body"
              name="body"
              value={body}
              onChange={onChange}
              placeholder="Write your post content here..."
              rows="12"
              className={errors.body ? "input-error" : ""}
              disabled={loading}
            />
          ) : (
            <div className="markdown-preview post-detail-body">
              {body.trim() ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {body}
                </ReactMarkdown>
              ) : (
                <p className="preview-placeholder">
                  Nothing to preview yet. Write some content first.
                </p>
              )}
            </div>
          )}

          {errors.body && <span className="field-error">{errors.body}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button" disabled={loading}>
            {loading
              ? mode === "create"
                ? "Creating..."
                : "Saving..."
              : mode === "create"
                ? "Create Post"
                : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="cancel-button"
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
