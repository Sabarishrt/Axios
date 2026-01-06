import axios from 'axios';
import React, { useEffect, useState } from 'react';

const API_URL = "https://jsonplaceholder.typicode.com/comments";

function Comments() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setComments(res.data);
      })
      .catch(err => {
        console.error("Error fetching comments:", err);
      });
  }, []);

  return (
    <div className="container mt-3">
      <h3>Comments List</h3>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>BODY</th>
          </tr>
        </thead>

        <tbody>
          {comments.map(comment => (
            <tr key={comment.id}>
              <td>{comment.id}</td>
              <td>{comment.name}</td>
              <td>{comment.email}</td>
              <td>{comment.body}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Comments;
