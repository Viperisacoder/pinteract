import { useState, useRef } from 'react';
import styled from 'styled-components';
import useStore from '../store/useStore';
import type { Project } from '../types';

interface CreateProjectModalProps {
  onClose: () => void;
}

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 500px;
  padding: 24px;
  margin: 0 16px;
  
  @media (max-width: 768px) {
    max-width: 450px;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
    margin: 0 12px;
  }
`;

const ModalHeader = styled.div`
  margin-bottom: 24px;
`;

const ModalTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin: 0;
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
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: var(--border-radius-sm);
  font-size: 14px;
  
  &:focus {
    outline: 2px solid var(--primary-color);
    border-color: transparent;
  }
`;

const ImageUploadContainer = styled.div`
  border: 2px dashed #ddd;
  border-radius: var(--border-radius-sm);
  padding: 24px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease;
  
  &:hover {
    border-color: var(--primary-color);
  }
`;

const ImagePreview = styled.div<{ imageUrl: string }>`
  width: 100%;
  height: 200px;
  background-image: url(${props => props.imageUrl});
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
  margin-top: 16px;
  border-radius: var(--border-radius-sm);
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 12px;
`;

const CancelButton = styled.button`
  background-color: transparent;
  color: var(--text-color);
  
  &:hover {
    background-color: #f0f0f0;
  }
`;

const CreateButton = styled.button`
  background-color: var(--primary-color);
  color: white;
  
  &:hover {
    background-color: var(--primary-hover);
  }
`;

const ErrorMessage = styled.p`
  color: #d32f2f;
  font-size: 14px;
  margin: 4px 0 0;
`;

const CreateProjectModal = ({ onClose }: CreateProjectModalProps) => {
  const [projectName, setProjectName] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addProject } = useStore();
  
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Check if file is an image
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }
    
    setImageFile(file);
    setError(null);
    
    // Create preview URL
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!projectName.trim()) {
      setError('Project name is required');
      return;
    }
    
    if (!imageFile) {
      setError('Please upload an image');
      return;
    }
    
    // In a real app, we would upload the image to a server/storage
    // For now, we'll use the local preview URL
    const newProject: Project = {
      id: Date.now().toString(),
      name: projectName.trim(),
      imageUrl: imagePreview as string,
      pins: [],
      createdAt: new Date().toISOString(),
    };
    
    addProject(newProject);
    onClose();
  };
  
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>Create New Project</ModalTitle>
        </ModalHeader>
        
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="projectName">Project Name</Label>
            <Input
              id="projectName"
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Enter project name"
              autoFocus
            />
          </FormGroup>
          
          <FormGroup>
            <Label>Upload Image</Label>
            <ImageUploadContainer onClick={handleImageClick}>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleImageChange}
                accept="image/*"
              />
              {imagePreview ? (
                <ImagePreview imageUrl={imagePreview} />
              ) : (
                <p>Click to upload an image</p>
              )}
            </ImageUploadContainer>
          </FormGroup>
          
          {error && <ErrorMessage>{error}</ErrorMessage>}
          
          <ButtonGroup>
            <CancelButton type="button" onClick={onClose}>
              Cancel
            </CancelButton>
            <CreateButton type="submit">
              Create Project
            </CreateButton>
          </ButtonGroup>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
};

export default CreateProjectModal;
