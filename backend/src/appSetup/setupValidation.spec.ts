import { INestApplication, ValidationPipe } from '@nestjs/common';
import { setupValidation } from './setupValidation';

describe('setupValidation', () => {
  it('registers a transforming validation pipe that rejects unknown fields', () => {
    const app = {
      useGlobalPipes: jest.fn(),
    } as unknown as INestApplication;

    setupValidation(app);

    expect(app.useGlobalPipes).toHaveBeenCalledTimes(1);
    const useGlobalPipes = app.useGlobalPipes as jest.Mock;
    const [pipe] = useGlobalPipes.mock.calls[0] as [ValidationPipe];
    expect(pipe).toBeInstanceOf(ValidationPipe);
    expect(pipe['validatorOptions']).toEqual(
      expect.objectContaining({
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );
    expect(pipe['isTransformEnabled']).toBe(true);
  });
});
