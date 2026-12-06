import { INestApplication } from '@nestjs/common';
import helmet from 'helmet';
import { setupSecurity } from './setupSecurity';

jest.mock('helmet', () => ({
  __esModule: true,
  default: jest.fn(() => 'helmet-middleware'),
}));

describe('setupSecurity', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('configures Helmet, CORS, and the Express powered-by header', () => {
    const instance = {
      disable: jest.fn(),
    };
    const app = {
      use: jest.fn(),
      enableCors: jest.fn(),
      getHttpAdapter: jest.fn(() => ({
        getType: () => 'express',
        getInstance: () => instance,
      })),
    } as unknown as INestApplication;

    setupSecurity(app);

    expect(helmet).toHaveBeenCalledWith({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          objectSrc: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
      hsts: {
        maxAge: 31536000,
        includeSubDomains: true,
      },
    });
    expect(app.use).toHaveBeenCalledWith('helmet-middleware');
    expect(app.enableCors).toHaveBeenCalledWith({
      origin: 'http://localhost:5173',
      credentials: true,
    });
    expect(instance.disable).toHaveBeenCalledWith('x-powered-by');
  });

  it('does not access the Express instance for another HTTP adapter', () => {
    const instance = {
      disable: jest.fn(),
    };
    const app = {
      use: jest.fn(),
      enableCors: jest.fn(),
      getHttpAdapter: jest.fn(() => ({
        getType: () => 'fastify',
        getInstance: () => instance,
      })),
    } as unknown as INestApplication;

    setupSecurity(app);

    expect(instance.disable).not.toHaveBeenCalled();
  });
});
