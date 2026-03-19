export default function Signin({ onLogin }) {
  return (
    <div className="form-screen screen-anim">
      <div className="screen-header">
        <h1>Signin to your<br />PopX account</h1>
        <p>Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.</p>
      </div>

      <div className="form-group">
        <label className="form-label">Email Address</label>
        <input className="form-input" type="email" placeholder="Enter email address" />
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input className="form-input" type="password" placeholder="Enter password" />
      </div>

      <div className="form-footer">
        <button className="btn btn-disabled" disabled>
          Login
        </button>
      </div>
    </div>
  );
}
