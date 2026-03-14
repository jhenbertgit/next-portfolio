import React from 'react';
import { render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';

describe('ProjectCard', () => {
  const defaultProps = {
    imgUrl: '/images/projects/1.png',
    gitUrl: 'https://github.com/test/project',
    previewUrl: 'https://preview.test.com',
    title: 'Test Project',
    description: 'This is a test project description',
  };

  it('should render project title', () => {
    render(<ProjectCard {...defaultProps} />);
    expect(screen.getByText('Test Project')).toBeInTheDocument();
  });

  it('should render project description', () => {
    render(<ProjectCard {...defaultProps} />);
    expect(screen.getByText('This is a test project description')).toBeInTheDocument();
  });

  it('should render image with correct background', () => {
    const { container } = render(<ProjectCard {...defaultProps} />);
    const imageContainer = container.querySelector('[style*="background"]');
    expect(imageContainer).toBeInTheDocument();
    expect(imageContainer).toHaveStyle(`background: url(${defaultProps.imgUrl})`);
  });

  it('should render GitHub link with correct href', () => {
    render(<ProjectCard {...defaultProps} />);
    const links = screen.getAllByRole('link');
    const githubLink = links.find((link) => link.getAttribute('href') === defaultProps.gitUrl);
    expect(githubLink).toHaveAttribute('href', defaultProps.gitUrl);
  });

  it('should render preview link with correct href', () => {
    render(<ProjectCard {...defaultProps} />);
    const links = screen.getAllByRole('link');
    const previewLink = links.find((link) => link.getAttribute('href') === defaultProps.previewUrl);
    expect(previewLink).toBeInTheDocument();
  });

  it('should render CodeBracketIcon for GitHub link', () => {
    const { container } = render(<ProjectCard {...defaultProps} />);
    const githubIcon = container.querySelector('svg');
    expect(githubIcon).toBeInTheDocument();
  });

  it('should have proper styling classes', () => {
    const { container } = render(<ProjectCard {...defaultProps} />);
    const imageContainer = container.querySelector('.h-52');
    expect(imageContainer).toHaveClass('md:h-72', 'rounded-t-xl', 'relative', 'group');
  });

  it('should render with custom props', () => {
    const customProps = {
      imgUrl: '/custom-image.png',
      gitUrl: 'https://github.com/custom/repo',
      previewUrl: 'https://custom-preview.com',
      title: 'Custom Title',
      description: 'Custom description text',
    };
    render(<ProjectCard {...customProps} />);
    expect(screen.getByText('Custom Title')).toBeInTheDocument();
    expect(screen.getByText('Custom description text')).toBeInTheDocument();
  });
});
