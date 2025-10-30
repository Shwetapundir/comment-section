// src/components/CommentList.js
import React from "react";
import Comment from "./Comment";

function CommentList({ comments, vote, addComment, parentId = null }) {
  const filteredComments = comments.filter((c) => c.parentId === parentId);

  return (
    <div className="comment-list">
      {filteredComments.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          comments={comments}
          vote={vote}
          addComment={addComment}
        />
      ))}
    </div>
  );
}

export default CommentList;
