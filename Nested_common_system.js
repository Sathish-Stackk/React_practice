
import { useState } from "react";

function NestedComments() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const addComment = () => {
    if (!text.trim()) return;

    setComments([...comments, {
      id: Date.now(),
      text,
      replies: []
    }]);

    setText("");
  };

  const addReply = (id, reply) => {
    setComments(comments.map(comment =>
      comment.id === id
        ? {
            ...comment,
            replies: [...comment.replies, reply]
          }
        : comment
    ));
  };

  return (
    <div>
      <h2>Discussion Board</h2>

      <input value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write a comment..." />

      <button onClick={addComment}>Post</button>

      {comments.map(comment => (
        <div key={comment.id}>
          <p>💬 {comment.text}</p>

          <button onClick={() => {
            const reply = prompt("Enter reply:");
            if (reply?.trim()) addReply(comment.id, reply);
          }}>
            Reply
          </button>

          {comment.replies.map((reply, i) => (
            <p key={i}>↳ {reply}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default NestedComments;
