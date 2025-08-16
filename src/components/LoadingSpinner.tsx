import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerContainer = styled.div<{ size?: string; color?: string }>`
  display: inline-block;
  width: ${props => props.size || '40px'};
  height: ${props => props.size || '40px'};
`;

const SpinnerCircle = styled.div<{ color?: string }>`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 3px solid rgba(0, 0, 0, 0.1);
  border-top-color: ${props => props.color || 'var(--primary-color)'};
  animation: ${spin} 1s linear infinite;
`;

interface LoadingSpinnerProps {
  size?: string;
  color?: string;
}

const LoadingSpinner = ({ size, color }: LoadingSpinnerProps) => {
  return (
    <SpinnerContainer size={size}>
      <SpinnerCircle color={color} />
    </SpinnerContainer>
  );
};

export default LoadingSpinner;
