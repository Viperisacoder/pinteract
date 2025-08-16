import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import useStore from '../store/useStore';
import CreateProjectModal from '../components/CreateProjectModal';

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 600;
  color: var(--text-color);
`;

const CreateButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const ProjectCard = styled.div`
  border-radius: var(--border-radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md);
  }
`;

const ProjectImage = styled.div<{ imageUrl: string }>`
  width: 100%;
  height: 180px;
  background-image: url(${props => props.imageUrl});
  background-size: cover;
  background-position: center;
`;

const ProjectInfo = styled.div`
  padding: 16px;
`;

const ProjectName = styled.h3`
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 8px;
`;

const ProjectMeta = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #666;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 0;
`;

const EmptyStateText = styled.p`
  font-size: 18px;
  color: #666;
  margin-bottom: 24px;
`;

const Dashboard = () => {
  const { 
    projects, 
    isCreateModalOpen, 
    openCreateModal, 
    closeCreateModal, 
    setCurrentProject 
  } = useStore();
  
  const navigate = useNavigate();
  
  // For demo purposes, we'll add some sample projects if none exist
  useEffect(() => {
    if (projects.length === 0) {
      // Add a sample project
      const sampleProject = {
        id: '1',
        name: 'Sample Project',
        imageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809',
        pins: [
          {
            id: '1',
            x: 0.3,
            y: 0.4,
            color: 'var(--pin-red)',
            comment: 'This is a sample comment',
          },
          {
            id: '2',
            x: 0.7,
            y: 0.6,
            color: 'var(--pin-blue)',
            comment: 'Another sample comment',
          },
        ],
        createdAt: new Date().toISOString(),
      };
      
      // Set the sample projects in the store
      useStore.getState().setProjects([sampleProject]);
    }
  }, [projects]);
  
  const handleProjectClick = (projectId: string) => {
    setCurrentProject(projectId);
    navigate(`/project/${projectId}`);
  };
  
  return (
    <DashboardContainer>
      <Header>
        <Title>My Projects</Title>
        <CreateButton onClick={openCreateModal}>+ New Project</CreateButton>
      </Header>
      
      {projects.length > 0 ? (
        <ProjectsGrid>
          {projects.map(project => (
            <ProjectCard 
              key={project.id} 
              onClick={() => handleProjectClick(project.id)}
            >
              <ProjectImage imageUrl={project.imageUrl} />
              <ProjectInfo>
                <ProjectName>{project.name}</ProjectName>
                <ProjectMeta>
                  <span>{project.pins.length} pins</span>
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </ProjectMeta>
              </ProjectInfo>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      ) : (
        <EmptyState>
          <EmptyStateText>You don't have any projects yet.</EmptyStateText>
          <CreateButton onClick={openCreateModal}>+ Create Your First Project</CreateButton>
        </EmptyState>
      )}
      
      {isCreateModalOpen && <CreateProjectModal onClose={closeCreateModal} />}
    </DashboardContainer>
  );
};

export default Dashboard;
