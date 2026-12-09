import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('Sairaj Pavnak Portfolio', () => {
  it('renders hero headline, portrait photo, role tags, and primary action buttons', () => {
    render(<App />);
    expect(screen.getByText("Hi, I'm Sairaj Pavnak")).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Building Intelligent Experiences Through AI & Full Stack Development\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Artificial Intelligence and Machine Learning student passionate/i)
    ).toBeInTheDocument();

    expect(screen.getByAltText('Sairaj S. Pavnak')).toHaveAttribute(
      'src',
      '/images/sairaj-pavnak.jpg'
    );
    expect(screen.getByAltText('Sairaj S. Pavnak portrait')).toHaveAttribute(
      'src',
      '/images/sairaj-pavnak.jpg'
    );

    expect(screen.getByRole('button', { name: /View My Projects/i })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Download Resume/i }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: /Contact Me/i }).length).toBeGreaterThanOrEqual(1);

    const heroScope = within(document.getElementById('hero'));
    const contactScope = within(document.getElementById('contact'));
    expect(heroScope.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/sairajdevbuilds'
    );
    expect(contactScope.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/sairajdevbuilds'
    );
  });

  it('filters technical skills by category and separates Practical vs Learning without percentages', () => {
    render(<App />);
    const skillsSection = document.getElementById('skills');
    const skillsScope = within(skillsSection);

    expect(skillsScope.getByRole('heading', { name: 'Practical Experience' })).toBeInTheDocument();
    expect(
      skillsScope.getByRole('heading', { name: 'Currently Learning & Exploring' })
    ).toBeInTheDocument();
    expect(skillsScope.queryByRole('progressbar')).not.toBeInTheDocument();

    const backendTab = skillsScope.getByRole('tab', { name: 'Backend' });
    fireEvent.click(backendTab);

    expect(skillsScope.getByRole('heading', { name: 'Node.js' })).toBeInTheDocument();
    expect(skillsScope.getByRole('heading', { name: 'Express.js' })).toBeInTheDocument();
    expect(skillsScope.queryByRole('heading', { name: 'MongoDB' })).not.toBeInTheDocument();
  });

  it('renders all featured projects and opens the Samarthya Showcase modal with clear attribution', () => {
    render(<App />);
    expect(screen.getByText('E-Learning Platform (Web Application)')).toBeInTheDocument();
    expect(screen.getByText('Job Easy')).toBeInTheDocument();
    expect(screen.getByText('AI-Powered Exam Analytics Platform')).toBeInTheDocument();
    expect(screen.getByText('Samarthya – Career & Aptitude Platform')).toBeInTheDocument();

    const showcaseBtn = screen.getByRole('button', { name: /View Samarthya Showcase/i });
    fireEvent.click(showcaseBtn);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/My Verified R&D & Audit Contributions/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Visit Samarthya Reference/i })).toHaveAttribute(
      'href',
      'https://test.prdigitalsolutions.com/'
    );

    fireEvent.click(screen.getByRole('button', { name: /Close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('displays verified education, internships, and full learning roadmap', () => {
    render(<App />);
    expect(
      screen.getByText('St. John College of Engineering and Management, Palghar')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'ShriAlvin IT Solutions Pvt. Ltd.' })
    ).toBeInTheDocument();
    expect(screen.getByText('PR Digital Solutions')).toBeInTheDocument();
    expect(screen.getByText('YPP Technology')).toBeInTheDocument();
    expect(screen.getByText('Website research and analysis')).toBeInTheDocument();

    expect(screen.getByText('Full Stack Development')).toBeInTheDocument();
    expect(screen.getByText('AI Engineering')).toBeInTheDocument();
    expect(screen.getByText('Cloud & AI')).toBeInTheDocument();
  });

  it('opens official resume PDF preview modal when View Resume is clicked', () => {
    render(<App />);
    const viewBtn = screen.getByRole('button', { name: /View Resume/i });
    fireEvent.click(viewBtn);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByTitle('Sairaj Pavnak Resume PDF')).toHaveAttribute(
      'src',
      '/resume/Sairaj-Pavnak-Resume.pdf'
    );

    fireEvent.click(screen.getByRole('button', { name: /Close resume preview/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates contact form fields and informs user when backend endpoint is not configured', () => {
    render(<App />);

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please provide a brief subject/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a message of at least 10 characters/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter Name' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'recruiter@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Subject$/i), { target: { value: 'Internship Opportunity' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Hi Sairaj, we would love to discuss an internship role.' },
    });

    fireEvent.click(submitBtn);
    expect(
      screen.getByText(/To enable live message delivery, configure a secure form backend endpoint/i)
    ).toBeInTheDocument();
  });

  it('toggles mobile navigation menu cleanly', () => {
    render(<App />);
    const menuToggle = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(menuToggle);

    expect(screen.getByRole('button', { name: /Close navigation menu/i })).toBeInTheDocument();
    expect(document.getElementById('mobile-nav-menu')).toBeInTheDocument();
  });
});
