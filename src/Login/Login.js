import "./Login.css";
export default function Login({ onLogin }) {
  return (
    <>
    <div className="cred">
    <div className="login">
      <label>Email</label>
      <input type="email" placeholder="Enter your email" /><br />

      <label>Password</label>
      <input type="password" placeholder="Enter your password" /><br />

      <button onClick={onLogin}>Submit</button>
      <br />
      <button>New user? Register</button>
      </div>
      </div>
    </>
  );
}
