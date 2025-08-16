import { useState, useRef, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { SketchPicker } from 'react-color';
import useStore from '../store/useStore';
import type { Pin } from '../types';

const EditorContainer = styled.div`
  display: flex;
  height: calc(100vh - 70px);
  
  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
  }
`;

const ImageContainer = styled.div`
  flex: 1;
  position: relative;
  overflow: hidden;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  
  @media (max-width: 768px) {
    min-height: 350px;
  }
  
  @media (max-width: 480px) {
    min-height: 300px;
  }
`;

const Image = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const PinMarker = styled.div<{ x: number; y: number; color: string; active: boolean }>`
  position: absolute;
  left: ${props => props.x * 100}%;
  top: ${props => props.y * 100}%;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${props => props.color};
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  z-index: ${props => props.active ? 10 : 5};
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translate(-50%, -50%) scale(1.1);
  }
`;

const Sidebar = styled.div`
  width: 350px;
  background-color: var(--sidebar-color);
  border-left: 1px solid #e0e0e0;
  overflow-y: auto;
  padding: 20px;
  
  @media (max-width: 768px) {
    width: 100%;
    border-left: none;
    border-top: 1px solid #e0e0e0;
    max-height: 300px;
  }
  
  @media (max-width: 480px) {
    padding: 16px 12px;
  }
`;

const SidebarHeader = styled.div`
  margin-bottom: 20px;
`;

const ProjectTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
`;

const PinList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PinItem = styled.div<{ active: boolean }>`
  padding: 12px;
  border-radius: var(--border-radius-sm);
  background-color: ${props => props.active ? '#fff' : 'transparent'};
  box-shadow: ${props => props.active ? 'var(--shadow-sm)' : 'none'};
  cursor: pointer;
  display: flex;
  gap: 12px;
  align-items: flex-start;
`;

const PinColor = styled.div<{ color: string }>`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: ${props => props.color};
  margin-top: 4px;
`;

const PinContent = styled.div`
  flex: 1;
`;

const PinComment = styled.p`
  font-size: 14px;
  margin: 0;
  color: var(--text-color);
`;

// Pin actions are now handled directly in CommentActions

const ActionButton = styled.button`
  background: none;
  color: var(--text-color);
  padding: 4px 8px;
  font-size: 12px;
  
  &:hover {
    background-color: #e0e0e0;
  }
`;

const CommentBox = styled.div<{ x: number; y: number }>`
  position: absolute;
  left: ${props => props.x * 100}%;
  top: ${props => props.y * 100}%;
  transform: translate(-50%, calc(-100% - 16px));
  background-color: white;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-md);
  width: 250px;
  z-index: 20;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid white;
  }
`;

const CommentInput = styled.textarea`
  width: 100%;
  min-height: 80px;
  border: none;
  resize: none;
  padding: 12px;
  border-radius: var(--border-radius-sm);
  font-size: 14px;
  
  &:focus {
    outline: none;
  }
`;

const CommentActions = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  border-top: 1px solid #eee;
`;

const ColorPickerContainer = styled.div`
  position: absolute;
  z-index: 30;
`;

const PinEditor = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { currentProject, setCurrentProject, addPin, deletePin, updatePinColor, updatePinComment } = useStore();
  
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [showColorPicker, setShowColorPicker] = useState(false);
  
  const imageRef = useRef<HTMLImageElement>(null);
  
  useEffect(() => {
    if (projectId) {
      setCurrentProject(projectId);
    }
    
    return () => {
      setActivePinId(null);
    };
  }, [projectId, setCurrentProject]);
  
  if (!currentProject) {
    return <Navigate to="/" />;
  }
  
  const activePin = currentProject.pins.find(pin => pin.id === activePinId);
  
  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    // Create a new pin
    const newPin: Pin = {
      id: Date.now().toString(),
      x,
      y,
      color: 'var(--pin-red)',
      comment: '',
    };
    
    addPin(currentProject.id, newPin);
    setActivePinId(newPin.id);
    setCommentText('');
  };
  
  const handlePinClick = (pinId: string) => {
    setActivePinId(pinId === activePinId ? null : pinId);
    
    if (pinId !== activePinId) {
      const pin = currentProject.pins.find(p => p.id === pinId);
      if (pin) {
        setCommentText(pin.comment);
      }
    }
  };
  
  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCommentText(e.target.value);
  };
  
  const handleCommentSave = () => {
    if (activePinId) {
      updatePinComment(currentProject.id, activePinId, commentText);
    }
  };
  
  const handleColorChange = (color: any) => {
    if (activePinId) {
      updatePinColor(currentProject.id, activePinId, color.hex);
    }
  };
  
  const handleDeletePin = () => {
    if (activePinId) {
      deletePin(currentProject.id, activePinId);
      setActivePinId(null);
    }
  };
  
  return (
    <EditorContainer>
      <ImageContainer>
        <Image 
          src={currentProject.imageUrl} 
          alt={currentProject.name} 
          ref={imageRef}
          onClick={handleImageClick}
        />
        
        {currentProject.pins.map(pin => (
          <PinMarker
            key={pin.id}
            x={pin.x}
            y={pin.y}
            color={pin.color}
            active={pin.id === activePinId}
            onClick={() => handlePinClick(pin.id)}
          />
        ))}
        
        {activePin && (
          <CommentBox x={activePin.x} y={activePin.y}>
            <CommentInput
              value={commentText}
              onChange={handleCommentChange}
              placeholder="Add a comment..."
              autoFocus
            />
            <CommentActions>
              <div>
                <ActionButton 
                  onClick={() => setShowColorPicker(!showColorPicker)}
                >
                  Color
                </ActionButton>
                <ActionButton onClick={handleDeletePin}>Delete</ActionButton>
              </div>
              <ActionButton onClick={handleCommentSave}>Save</ActionButton>
            </CommentActions>
            
            {showColorPicker && (
              <ColorPickerContainer>
                <SketchPicker
                  color={activePin.color}
                  onChange={handleColorChange}
                  presetColors={[
                    '#FF4C4C', // red
                    '#4CAF50', // green
                    '#FFC107', // yellow
                    '#2196F3', // blue
                  ]}
                />
              </ColorPickerContainer>
            )}
          </CommentBox>
        )}
      </ImageContainer>
      
      <Sidebar>
        <SidebarHeader>
          <ProjectTitle>{currentProject.name}</ProjectTitle>
          <p>{currentProject.pins.length} pins</p>
        </SidebarHeader>
        
        <PinList>
          {currentProject.pins.map(pin => (
            <PinItem
              key={pin.id}
              active={pin.id === activePinId}
              onClick={() => handlePinClick(pin.id)}
            >
              <PinColor color={pin.color} />
              <PinContent>
                <PinComment>
                  {pin.comment || 'No comment'}
                </PinComment>
              </PinContent>
            </PinItem>
          ))}
          
          {currentProject.pins.length === 0 && (
            <p>Click on the image to add pins</p>
          )}
        </PinList>
      </Sidebar>
    </EditorContainer>
  );
};

export default PinEditor;
