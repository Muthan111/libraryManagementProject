import { INestApplication } from '@nestjs/common';
import { setupAuth } from './setupAuth';

describe('setupAuth', () => {
  it('installs Passport initialization middleware', () => {
    const app = {
      use: jest.fn(),
    } as unknown as INestApplication;

    setupAuth(app);

    expect(app.use).toHaveBeenCalledWith(expect.any(Function));
  });
});
