export default function Welcome({ onCreateAccount, onLogin }) {
  const dots = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div className="welcome-screen screen-anim">
      <div className="floating-dots">
        {dots.map((n) => (
          <div key={n} className="dot">{n}</div>
        ))}
      </div>

      <div className="welcome-text">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.</p>

        <button className="btn btn-primary" onClick={onCreateAccount}>
          Create Account
        </button>
        <button className="btn btn-secondary" onClick={onLogin}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
