import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AdminDashboardPage from '@/app/admin/dashboard/page';
import { describe, it, expect } from 'vitest';

describe('AdminDashboardPage', () => {
     it('renders admin dashboard heading', () => {
          render(<AdminDashboardPage />);
          expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
     });
});
