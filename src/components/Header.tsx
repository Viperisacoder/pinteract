import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { signOut } from '../utils/supabase';

const HeaderContainer = styled.header`
  background-color: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  @media (max-width: 480px) {
    padding: 12px 16px;
  }
`;

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
  
  &:hover {
    text-decoration: none;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  color: var(--text-color);
  padding: 8px 12px;
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  cursor: pointer;
  position: relative;
`;

const Dropdown = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: 48px;
  right: 0;
  background-color: white;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-md);
  min-width: 150px;
  display: ${props => props.isOpen ? 'block' : 'none'};
  z-index: 10;
`;

// Create a forwardRef wrapper for the Dropdown component
const DropdownWithRef = React.forwardRef<HTMLDivElement, { isOpen: boolean; children: React.ReactNode }>(
  (props, ref) => <Dropdown ref={ref} isOpen={props.isOpen}>{props.children}</Dropdown>
);

const DropdownItem = styled.button`
  width: 100%;
  text-align: left;
  background: none;
  color: var(--text-color);
  padding: 12px 16px;
  border-radius: 0;
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Handle click outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  const isEditorPage = location.pathname.includes('/project/');
  
  const handleBackClick = () => {
    navigate('/');
  };
  
  const handleLogout = async () => {
    try {
      await signOut();
      // Refresh the page to reset the auth state
      window.location.href = '/';
    } catch (error) {
      console.error('Error logging out:', error);
    }
    setDropdownOpen(false);
  };
  
  return (
    <HeaderContainer>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {isEditorPage ? (
          <BackButton onClick={handleBackClick}>
            ← Back to Projects
          </BackButton>
        ) : (
          <Logo to="/">Pinteract</Logo>
        )}
      </div>
      
      <Nav>
        <UserAvatar onClick={() => setDropdownOpen(!dropdownOpen)}>
          U
          <DropdownWithRef ref={dropdownRef} isOpen={dropdownOpen}>
            <DropdownItem onClick={handleLogout}>Logout</DropdownItem>
          </DropdownWithRef>
        </UserAvatar>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
