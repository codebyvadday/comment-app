import React, { useState } from "react";

const Comments = () => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim())    e.name    = "Name is required";
    if (!comment.trim()) e.comment = "Comment cannot be empty";
    return e;
  };

  const handleAdd = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setComments(prev => [
      ...prev,
      { id: Date.now(), name: name.trim(), text: comment.trim(), time: new Date() }
    ]);
      setName("");   
    setComment("");
    setErrors({});
  };

  const handleDelete = (id) => {
    setComments(prev => prev.filter(c => c.id !== id));
  };

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
    " · " +
    date.toLocaleDateString([], { day: "numeric", month: "short" });

  const getInitial = (n) => n.charAt(0).toUpperCase();

  return (
    <div className="comments-page">

      {/* Left Panel */}
      <div className="comments-left">
        <h1 className="comments-title">Comments</h1>
        <p className="comments-sub">Say something about 4.0 Technologies</p>

        {/* Name Input */}
        <div className="form-group">
          <input
            type="text"
            className={`c-input ${errors.name ? "c-error" : ""}`}
            placeholder="Your Name"
            value={name}
            onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: undefined })); }}
          />
          {errors.name && <span className="err">{errors.name}</span>}
        </div>

        {/* Comment Textarea */}
        <div className="form-group">
          <textarea
            className={`c-textarea ${errors.comment ? "c-error" : ""}`}
            placeholder="Your Comment"
            rows={4}
            value={comment}
            onChange={e => { setComment(e.target.value); setErrors(p => ({ ...p, comment: undefined })); }}
          />
          {errors.comment && <span className="err">{errors.comment}</span>}
        </div>

        <button className="c-btn" onClick={handleAdd}>
          + Add Comment
        </button>

        {/* Divider */}
        <div className="c-divider">
          <span className="c-count">{comments.length}</span>
          <span className="c-count-label">Comment{comments.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Comments List */}
        <div className="comments-list">
          {comments.length === 0 && (
            <p className="no-comments">No comments yet. Be the first! 💬</p>
          )}
          {comments.map(c => (
            <div key={c.id} className="comment-card">
              <div className="comment-avatar">{getInitial(c.name)}</div>
              <div className="comment-body">
                <div className="comment-meta">
                  <strong>{c.name}</strong>
                  <span>{formatTime(c.time)}</span>
                </div>
                <p>{c.text}</p>
              </div>
              <button className="comment-delete" onClick={() => handleDelete(c.id)} title="Delete">
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Right Illustration */}
      <div className="comments-right">
        <img
          src="https://plus.unsplash.com/premium_photo-1661634720751-3de4e2f60be5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cGVvcGxlJTIwZGlzY3Vzc2luZ3xlbnwwfHwwfHx8MA%3D%3D"
          alt="people discussing"
          className="c-illustration"
        />
        <div className="c-blob" />
      </div>

    </div>
  );
};

export default Comments;