export default function Account() {
  return (
    <div className="account-screen screen-anim">
      <h2>Account Settings</h2>

      <div className="profile-section">
        <div className="avatar-wrapper">
          <div className="avatar-placeholder">M</div>
          <div className="camera-btn">
            <svg viewBox="0 0 24 24" width="10" height="10" fill="white">
              <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 8a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm6.5-12H19l-1.5-2h-11L5 5h.5A2.5 2.5 0 0 0 3 7.5v9A2.5 2.5 0 0 0 5.5 19h13a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 18.5 5z"/>
            </svg>
          </div>
        </div>

        <div className="profile-info">
          <h3>Marry Doe</h3>
          <span>Marry@Gmail.Com</span>
        </div>
      </div>

      <p className="account-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod
        Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
    </div>
  );
}
