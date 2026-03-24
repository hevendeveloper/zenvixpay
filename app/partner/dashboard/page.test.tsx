import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PartnerDashboardPage from '@/app/partner/dashboard/page';
import { describe, it, expect } from 'vitest';

describe('PartnerDashboardPage', () => {
     it('renders partner dashboard heading', () => {
          render(<PartnerDashboardPage />);
          expect(screen.getByText('Partner Dashboard')).toBeInTheDocument();
     });
});
