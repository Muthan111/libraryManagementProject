import { INestApplication } from '@nestjs/common';
import { GlobalExceptionFilter } from '../common/exception.filter';
import { setupFilters } from './setupFilters';

describe('setupFilters', () => {
  it('registers the global exception filter', () => {
    const app = {
      useGlobalFilters: jest.fn(),
    } as unknown as INestApplication;

    setupFilters(app);

    expect(app.useGlobalFilters).toHaveBeenCalledTimes(1);
    expect(app.useGlobalFilters).toHaveBeenCalledWith(
      expect.any(GlobalExceptionFilter),
    );
  });
});
