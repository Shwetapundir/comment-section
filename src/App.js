import React, { useState } from "react";
import "./App.css";
import CommentList from "./components/CommentList";
import CommentForm from "./components/CommentForm";

function App() {
  const [comments, setComments] = useState([]);

  const addComment = (text, parentId = null) => {
    const newComment = {
      id: Date.now(),
      text,
      score: 0,
      time: new Date(),
      parentId,
    };
    setComments([...comments, newComment]);
  };

  const vote = (id, delta) => {
    setComments(
      comments.map((comment) =>
        comment.id === id
          ? { ...comment, score: comment.score + delta }
          : comment
      )
    );
  };

  return (
    <div className="app-container">
      <h1>💬 Interactive Comment Section</h1>
      <CommentForm onSubmit={addComment} />
      <CommentList comments={comments} vote={vote} addComment={addComment} />
    </div>
  );
}

export default App;
