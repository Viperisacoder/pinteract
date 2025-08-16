import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { signIn, signUp } from '../utils/supabase';

const AuthContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  background-color: #f7f9fc;
`;

const AuthCard = styled.div`
  background-color: white;
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);
  width: 100%;
  max-width: 400px;
  padding: 32px;
  
  @media (max-width: 480px) {
    padding: 24px;
  }
`;

const Logo = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: var(--primary-color);
  text-align: center;
  margin-bottom: 32px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-weight: 500;
  font-size: 14px;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: var(--border-radius-sm);
  font-size: 14px;
  
  &:focus {
    outline: 2px solid var(--primary-color);
    border-color: transparent;
  }
`;

const Button = styled.button`
  padding: 12px;
  font-weight: 600;
  margin-top: 8px;
`;

const ToggleText = styled.p`
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
`;

const ToggleLink = styled.span`
  color: var(--primary-color);
  cursor: pointer;
  font-weight: 500;
  
  &:hover {
    text-decoration: underline;
  }
`;

const ErrorMessage = styled.p`
  color: #d32f2f;
  font-size: 14px;
  margin: 4px 0 0;
`;

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [redirectToDashboard, setRedirectToDashboard] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      if (isLogin) {
        console.log('Attempting to sign in...');
        const { data, error } = await signIn(email, password);
        
        if (error) {
          console.error('Sign in error:', error);
          throw new Error(error.message);
        }
        
        if (data.session) {
          console.log('Login successful, redirecting to dashboard');
          setRedirectToDashboard(true);
        } else {
          console.error('No session after login');
          setError('Login failed. Please try again.');
        }
      } else {
        console.log('Attempting to sign up...');
        const { data, error } = await signUp(email, password);
        
        if (error) {
          console.error('Sign up error:', error);
          throw new Error(error.message);
        }
        
        if (data.session) {
          console.log('Signup successful with session, redirecting to dashboard');
          // Force a small delay to ensure the session is properly set
          setTimeout(() => {
            setRedirectToDashboard(true);
          }, 500);
        } else if (data.user) {
          console.log('Signup successful but no session, attempting login...');
          // If we have a user but no session, try to log in
          const loginResult = await signIn(email, password);
          if (loginResult.data.session) {
            console.log('Auto-login after signup successful');
            setRedirectToDashboard(true);
          } else {
            setError('Account created. Please check your email for confirmation.');
          }
        } else {
          setError('Signup failed. Please try again.');
        }
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  if (redirectToDashboard) {
    return <Navigate to="/" />;
  }
  
  return (
    <AuthContainer>
      <AuthCard>
        <Logo>Pinteract</Logo>
        
        <Form onSubmit={handleSubmit}>
          {!isLogin && (
            <FormGroup>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </FormGroup>
          )}
          
          <FormGroup>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              minLength={6}
            />
          </FormGroup>
          
          {error && <ErrorMessage>{error}</ErrorMessage>}
          
          <Button type="submit" disabled={loading}>
            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </Form>
        
        <ToggleText>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <ToggleLink onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Sign Up' : 'Sign In'}
          </ToggleLink>
        </ToggleText>
      </AuthCard>
    </AuthContainer>
  );
};

export default Auth;
