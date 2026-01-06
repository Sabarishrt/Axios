import axios from 'axios';
import React, { useEffect, useState } from 'react';

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setPosts(res.data.slice(0, 5));
      });
  }, []);

  const addOrUpdatePost = () => {
    if (!title || !body) {
      alert("Field should not be empty!");
      return;
    }

    if (editId) {
      // UPDATE
      setPosts(posts.map(post =>
        post.id === editId ? { ...post, title, body } : post
      ));
      setEditId(null);
    } else {  
      // ADD
      axios.post(API_URL, {
        title,
        body,
        userId: 1
      }).then(res => {
        setPosts([...posts, res.data]);
      });
    }

    setTitle("");
    setBody("");
  };

  const startEdit = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <div className="container mt-3">
      <h3>Post List</h3>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => startEdit(post)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deletePost(post.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td></td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Body"
                value={body}
                onChange={e => setBody(e.target.value)}
              />
            </td>
            <td>
              <button
                className="btn btn-success"
                onClick={addOrUpdatePost}
              >
                {editId ? "Update" : "Add"}
              </button>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Posts;
