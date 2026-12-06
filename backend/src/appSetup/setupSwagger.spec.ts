import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { setupSwagger } from './setupSwagger';

describe('setupSwagger', () => {
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    jest.restoreAllMocks();
    if (originalNodeEnv === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = originalNodeEnv;
    }
  });

  it('skips Swagger setup in production', () => {
    process.env.NODE_ENV = 'production';
    const app = {} as INestApplication;
    const createDocument = jest.spyOn(SwaggerModule, 'createDocument');
    const setup = jest.spyOn(SwaggerModule, 'setup');

    setupSwagger(app);

    expect(createDocument).not.toHaveBeenCalled();
    expect(setup).not.toHaveBeenCalled();
  });

  it('builds and mounts Swagger documentation outside production', () => {
    process.env.NODE_ENV = 'test';
    const app = {} as INestApplication;
    const document = {};
    const createDocument = jest
      .spyOn(SwaggerModule, 'createDocument')
      .mockReturnValue(document as never);
    const setup = jest.spyOn(SwaggerModule, 'setup').mockImplementation();
    const setTitle = jest.spyOn(DocumentBuilder.prototype, 'setTitle');
    const setDescription = jest.spyOn(
      DocumentBuilder.prototype,
      'setDescription',
    );
    const setVersion = jest.spyOn(DocumentBuilder.prototype, 'setVersion');
    const addBearerAuth = jest.spyOn(
      DocumentBuilder.prototype,
      'addBearerAuth',
    );

    setupSwagger(app);

    expect(setTitle).toHaveBeenCalledWith('Library Management API');
    expect(setDescription).toHaveBeenCalledWith(
      'API docs for the library system',
    );
    expect(setVersion).toHaveBeenCalledWith('1.0');
    expect(addBearerAuth).toHaveBeenCalledWith(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Paste the JWT access token here',
      },
      'access-token',
    );
    expect(createDocument).toHaveBeenCalledWith(app, expect.any(Object));
    expect(setup).toHaveBeenCalledWith('api', app, document);
  });
});
