import React from "react";
import { useState } from "react";
import axios from "axios";
const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [post, setPost] = useState({});
  let reset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setPost("");
  };

  let postUser = async () => {
    try {
      let obj = {
        name: name,
        email: email,
        password: password,
      };

      let response = await axios.post(
        "http://localhost:4000/products/login",
        obj,
      );
      setPost(response.data);
      console.log(response.data);
      setName("");
      setEmail("");
      setPassword("");
      alert("registration successful");
    } catch (error) {
      console.log(error);
    }
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    postUser();
  };

  return (
    <div className="form-container">
      <form
        action=""
        method="post"
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <label htmlFor="">Enter your name:</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          name="name"
        />
        <br />
        <br />
        <label htmlFor="">Enter your email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          name="email"
        />
        <br />
        <br />
        <label htmlFor="">Enter your password:</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          name="password"
        />
        <br />
        <br />
        <button type="submit">Submit form</button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </form>
      
    </div>
  );
};

export default Login;
