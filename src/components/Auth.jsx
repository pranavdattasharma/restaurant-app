// src/components/Auth.jsx
import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '../supabaseClient';

export default function AuthUI({ onAuthSuccess }) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Check current session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        onAuthSuccess(session.user);
      }
    });

    // Listen for login/logout events
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) {
          onAuthSuccess(session.user);
        }
      }
    );

    return () => {
      listener?.unsubscribe();
    };
  }, [onAuthSuccess]); // Added prop to dependency array

  if (!session) {
    return (
      <div className="auth-container">
        <h2>🍽️ Welcome to Pranav&apos;s Restaurant</h2>
        <Auth
          supabaseClient={supabase}
          appearance={{ theme: ThemeSupa }}
          providers={['google', 'github']}
          theme="default"
        />
      </div>
    );
  }

  return <p>Loading...</p>;
}

// Props validation
AuthUI.propTypes = {
  onAuthSuccess: PropTypes.func.isRequired,
};