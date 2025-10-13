import PropTypes from 'prop-types';
import { useState } from 'react';
import { supabase } from '../supabaseClient';
import '../styles/Login.css';

function Login({ onLogin, onSwitchToSignup }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password
    });

    if (error) {
      alert(error.message || 'Login failed! Please check your credentials.');
      setLoading(false);
      return;
    }
    if (data.user) {
      onLogin({
        id: data.user.id,
        email: data.user.email
      });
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
        {/* Escaping apostrophe with &apos; if you want, or just use ' */}
        <h2>🍽️ Welcome to Pranav&apos;s Restaurant</h2>
        <p>Please login to continue</p>

        <form onSubmit={handleSubmit} className="login-form">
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
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="switch-text">
          Don&apos;t have an account?{' '}
          <button className="switch-btn" onClick={onSwitchToSignup} disabled={loading}>
            Sign up here
          </button>
        </p>
      </div>
    </div>
  );
}

// Add prop-types validation for props
Login.propTypes = {
  onLogin: PropTypes.func.isRequired,
  onSwitchToSignup: PropTypes.func.isRequired
};

export default Login;
