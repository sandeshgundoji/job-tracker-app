import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ApplicationForm } from '../ApplicationForm';

describe('ApplicationForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('renders all required form fields', () => {
    render(<ApplicationForm onSubmit={mockOnSubmit} />);

    expect(screen.getByLabelText(/company name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/job title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/application date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/job url/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/location/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/work type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
  });

  it('shows validation errors for required fields when submitted empty', async () => {
    render(<ApplicationForm onSubmit={mockOnSubmit} />);

    const submitButton = screen.getByRole('button', { name: /add application/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/company name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/job title is required/i)).toBeInTheDocument();
      expect(screen.getByText(/application date is required/i)).toBeInTheDocument();
      expect(screen.getByText(/job url is required/i)).toBeInTheDocument();
      expect(screen.getByText(/location is required/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('submits form with valid data', async () => {
    render(<ApplicationForm onSubmit={mockOnSubmit} />);

    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: 'Tech Corp' },
    });
    fireEvent.change(screen.getByLabelText(/job title/i), {
      target: { value: 'Software Engineer' },
    });
    fireEvent.change(screen.getByLabelText(/application date/i), {
      target: { value: '2023-01-01' },
    });
    fireEvent.change(screen.getByLabelText(/job url/i), {
      target: { value: 'https://example.com/job' },
    });
    fireEvent.change(screen.getByLabelText(/location/i), {
      target: { value: 'New York' },
    });
    fireEvent.change(screen.getByLabelText(/work type/i), {
      target: { value: 'Remote' },
    });
    fireEvent.change(screen.getByLabelText(/status/i), {
      target: { value: 'Applied' },
    });

    const submitButton = screen.getByRole('button', { name: /add application/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        company_name: 'Tech Corp',
        job_title: 'Software Engineer',
        application_date: '2023-01-01',
        job_url: 'https://example.com/job',
        location: 'New York',
        work_type: 'Remote',
        status: 'Applied',
      });
    });
  });
});