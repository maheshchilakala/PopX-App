import { useState } from 'react';

export default function Signup({ onSubmit }) {
  const [agency, setAgency] = useState('yes');

  return (
    <div className="form-screen screen-anim">
      <div className="screen-header">
        <h1>Create your<br />PopX account</h1>
        <span className="step-badge">1</span>
      </div>

      <div className="form-group">
        <label className="form-label">Full Name*</label>
        <input className="form-input" type="text" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label className="form-label">Phone number*</label>
        <input className="form-input" type="tel" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label className="form-label">Email address*</label>
        <input className="form-input" type="email" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label className="form-label">Password*</label>
        <input className="form-input" type="password" placeholder="Marry Doe" />
      </div>

      <div className="form-group">
        <label className="form-label">Company name</label>
        <input className="form-input" type="text" placeholder="Marry Doe" />
      </div>

      <div className="radio-group">
        <span className="group-label">Are you an Agency?*</span>
        <div className="radio-options">
          <label className="radio-option">
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={agency === 'yes'}
              onChange={() => setAgency('yes')}
            />
            Yes
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="agency"
              value="no"
              checked={agency === 'no'}
              onChange={() => setAgency('no')}
            />
            No
          </label>
        </div>
      </div>

      <div className="form-footer">
        <button className="btn btn-primary" onClick={onSubmit}>
          Create Account
        </button>
      </div>
    </div>
  );
}
