import React, { useState } from "react";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";

function Comment({ comment, comments, vote, addComment }) {
  const [replying, setReplying] = useState(false);

  return (
    <div className="comment">
      <p>{comment.text}</p>
      <div className="actions">
        <button onClick={() => vote(comment.id, 1)}>👍 {comment.score}</button>
        <button onClick={() => vote(comment.id, -1)}>👎</button>
        <button onClick={() => setReplying(!replying)}>Reply</button>
      </div>

      {replying && (
        <CommentForm onSubmit={addComment} parentId={comment.id} />
      )}

      <CommentList
        comments={comments}
        vote={vote}
        addComment={addComment}
        parentId={comment.id}
      />
    </div>
  );
}

export default Comment;
