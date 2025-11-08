import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const GoogleCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Use React Router's location instead of window.location for reliability
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const refreshToken = params.get('refreshToken');

    console.log('Callback URL:', location.search);
    console.log('Token found:', token);

    if (token) {
      try {
        localStorage.setItem('token', token);
        if (refreshToken) {
          localStorage.setItem('refreshToken', refreshToken);
        }

        // Clean up the URL
        window.history.replaceState({}, document.title, window.location.pathname);

        // Redirect to profile
        navigate('/profile');
      } catch (err) {
        console.error('Error saving tokens:', err);
        navigate('/login');
      }
    } else {
      console.warn('No token found in callback URL');
      navigate('/login');
    }
  }, [location, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-lg font-medium">Signing you in...</h2>
        <p className="text-sm text-muted-foreground mt-2">Please wait while we complete sign in.</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
