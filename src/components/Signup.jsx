import PropTypes from 'prop-types';
import { useState } from 'react';
import { supabase } from '../supabaseClient';
import '../styles/Login.css';

function Signup({ onSignup, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }

    setLoading(true);

    // Supabase Auth: sign up
    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: { name: formData.name }
      }
    });

    if (error) {
      alert(error.message || 'Signup failed! Please try again.');
      setLoading(false);
      return;
    }

    if (data.user) {
      // Optionally create wallet row for new user (if your RLS allows it)
      try {
  await supabase.from('wallets').insert([
    { user_id: data.user.id, balance: 0 }
  ]);
} catch {
  // Non-fatal: wallet not created (RLS may block this before first login)
}


      // Call onSignup callback (App.jsx) with user object
      onSignup({
        id: data.user.id,
        email: data.user.email
      });
    } else {
      alert('Please check your email for the verification link (if email confirmation is enabled).');
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🍽️ Join Pranav&apos;s Restaurant</h2>
        <p>Create your account to start ordering</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>

        <p className="switch-text">
          Already have an account?{' '}
          <button
            className="switch-btn"
            onClick={onSwitchToLogin}
            disabled={loading}
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}

//  Props validation to fix warnings!
Signup.propTypes = {
  onSignup: PropTypes.func.isRequired,
  onSwitchToLogin: PropTypes.func.isRequired
};

export default Signup;
