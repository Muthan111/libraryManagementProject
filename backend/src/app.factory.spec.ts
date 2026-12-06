import { NestFactory } from '@nestjs/core';
import { TestingModule } from '@nestjs/testing';
import { configureApp, createApp } from './app.factory';
import { setupSecurity } from './appSetup/setupSecurity';
import { setupValidation } from './appSetup/setupValidation';
import { setupAuth } from './appSetup/setupAuth';
import { setupFilters } from './appSetup/setupFilters';
import { setupSwagger } from './appSetup/setupSwagger';

jest.mock('./appSetup/setupSecurity');
jest.mock('./appSetup/setupValidation');
jest.mock('./appSetup/setupAuth');
jest.mock('./appSetup/setupFilters');
jest.mock('./appSetup/setupSwagger');

describe('app factory', () => {
  it('configures a Nest application', async () => {
    const app = {
      use: jest.fn(),
    } as any;

    await expect(configureApp(app)).resolves.toBe(app);

    expect(setupSecurity).toHaveBeenCalledWith(app);
    expect(setupValidation).toHaveBeenCalledWith(app);
    expect(setupAuth).toHaveBeenCalledWith(app);
    expect(setupFilters).toHaveBeenCalledWith(app);
    expect(setupSwagger).toHaveBeenCalledWith(app);
    expect(app.use).toHaveBeenCalledTimes(2);
  });

  it('creates an application from a Nest testing module', async () => {
    const app = { use: jest.fn() } as any;
    const module = {
      createNestApplication: jest.fn(() => app),
    } as unknown as TestingModule;

    await expect(createApp(module)).resolves.toBe(app);
    expect(module.createNestApplication).toHaveBeenCalled();
  });

  it('creates an application through NestFactory for an application module', async () => {
    const app = { use: jest.fn() } as any;
    const createSpy = jest
      .spyOn(NestFactory, 'create')
      .mockResolvedValue(app);

    class TestModule {}
    await expect(createApp(TestModule)).resolves.toBe(app);
    expect(createSpy).toHaveBeenCalledWith(TestModule);
  });
});
