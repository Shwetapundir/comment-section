import React, { useState } from "react";

function CommentForm({ onSubmit, parentId = null }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text, parentId);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="comment-form">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
      ></textarea>
      <button type="submit">Post</button>
    </form>
  );
}

export default CommentForm;
