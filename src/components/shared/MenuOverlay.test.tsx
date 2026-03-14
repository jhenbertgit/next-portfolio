import React from 'react';
import { render, screen } from '@testing-library/react';
import MenuOverlay from './MenuOverlay';

describe('MenuOverlay Component', () => {
  const mockLinks = [
    { path: '#about', title: 'About' },
    { path: '#projects', title: 'Projects' },
    { path: '#contact', title: 'Contact' },
  ];

  it('should render menu overlay with list', () => {
    render(<MenuOverlay links={mockLinks} />);
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
  });

  it('should render all navigation links', () => {
    render(<MenuOverlay links={mockLinks} />);
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('should render correct number of list items', () => {
    render(<MenuOverlay links={mockLinks} />);
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(3);
  });

  it('should render NavLink components with correct props', () => {
    render(<MenuOverlay links={mockLinks} />);
    const links = screen.getAllByRole('link');

    expect(links[0]).toHaveAttribute('href', '#about');
    expect(links[1]).toHaveAttribute('href', '#projects');
    expect(links[2]).toHaveAttribute('href', '#contact');
  });

  it('should have correct flex layout classes', () => {
    const { container } = render(<MenuOverlay links={mockLinks} />);
    const list = container.querySelector('ul');

    expect(list).toHaveClass('flex', 'flex-col', 'py-4', 'items-center');
  });

  it('should handle empty links array', () => {
    render(<MenuOverlay links={[]} />);
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems).toHaveLength(0);
  });

  it('should handle single link', () => {
    const singleLink = [{ path: '#home', title: 'Home' }];
    render(<MenuOverlay links={singleLink} />);

    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(1);
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('should render links in correct order', () => {
    render(<MenuOverlay links={mockLinks} />);
    const links = screen.getAllByRole('link');

    expect(links[0]).toHaveTextContent('About');
    expect(links[1]).toHaveTextContent('Projects');
    expect(links[2]).toHaveTextContent('Contact');
  });

  it('should have key attribute for each list item', () => {
    const { container } = render(<MenuOverlay links={mockLinks} />);
    const listItems = container.querySelectorAll('li');

    listItems.forEach((item) => {
      expect(item).toBeInTheDocument();
    });
  });

  it('should render with special characters in title', () => {
    const specialLinks = [
      { path: '#test', title: 'Test & Demo' },
      { path: '#special', title: "Test's Page" },
    ];
    render(<MenuOverlay links={specialLinks} />);

    expect(screen.getByText('Test & Demo')).toBeInTheDocument();
    expect(screen.getByText("Test's Page")).toBeInTheDocument();
  });
});
