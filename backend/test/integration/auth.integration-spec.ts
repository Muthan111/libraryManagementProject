import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { Role } from '../../src/user/user.enum';
import {
  closeIntegrationApp,
  createIntegrationApp,
  resetIntegrationState,
} from './helpers/test-app';
import { registerAndLoginUser } from './helpers/test-auth';

const readMetricValue = (metrics: string, name: string) => {
  const match = metrics.match(new RegExp(`^${name}\\s+([0-9.e+-]+)$`, 'm'));
  return match ? Number(match[1]) : null;
};

describe('Auth integration', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createIntegrationApp();
  });

  beforeEach(async () => {
    await resetIntegrationState(app);
  });

  afterAll(async () => {
    await closeIntegrationApp(app);
  });

  it('registers a member, rejects duplicates, and logs in successfully', async () => {
    const createResponse = await request(app.getHttpServer())
      .post('/user/register')
      .send({
        name: 'Member User',
        email: 'member.integration@test.com',
        password: 'password123',
      });

    expect(createResponse.status).toBe(201);
    expect(createResponse.body.customerCode).toMatch(/^CUS-/);
    expect(createResponse.body.password).not.toBe('password123');
    expect(createResponse.body.role).toBe(Role.MEMBER);

    const duplicateResponse = await request(app.getHttpServer())
      .post('/user/register')
      .send({
        name: 'Member User',
        email: 'member.integration@test.com',
        password: 'password123',
      });

    expect(duplicateResponse.status).toBe(409);

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'member.integration@test.com',
        password: 'password123',
      });

    expect(loginResponse.status).toBe(201);
    expect(loginResponse.body.access_token).toEqual(expect.any(String));

    const metricsResponse = await request(app.getHttpServer()).get('/metrics');

    expect(readMetricValue(metricsResponse.text, 'user_created_total')).toBe(1);
    expect(
      readMetricValue(metricsResponse.text, 'auth_requests_total'),
    ).toBeGreaterThan(0);
  });

  it('rejects public role assignment and protects admin user creation', async () => {
    const roleEscalationResponse = await request(app.getHttpServer())
      .post('/user/register')
      .send({
        name: 'Attacker',
        email: 'attacker.integration@test.com',
        password: 'password123',
        role: Role.ADMIN,
      });

    expect(roleEscalationResponse.status).toBe(400);

    const adminCreationResponse = await request(app.getHttpServer())
      .post('/user')
      .send({
        name: 'Attacker',
        email: 'attacker2.integration@test.com',
        password: 'password123',
        role: Role.ADMIN,
      });

    expect(adminCreationResponse.status).toBe(401);
  });

  it('rejects invalid credentials and invalid payloads', async () => {
    await request(app.getHttpServer()).post('/user/register').send({
      name: 'Member User',
      email: 'member.integration@test.com',
      password: 'password123',
    });

    const invalidCredentialsResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'member.integration@test.com',
        password: 'wrong-password',
      });

    expect(invalidCredentialsResponse.status).toBe(401);

    const invalidPayloadResponse = await request(app.getHttpServer())
      .post('/user/register')
      .send({
        email: 'missing-name@test.com',
        password: 'password123',
        extraField: 'should-be-blocked',
      });

    expect(invalidPayloadResponse.status).toBe(400);

    const metricsResponse = await request(app.getHttpServer()).get('/metrics');

    expect(
      readMetricValue(metricsResponse.text, 'auth_failures_total'),
    ).toBeGreaterThan(0);
  });

  it('blocks members from admin-only routes and exposes metrics', async () => {
    const member = await registerAndLoginUser(app, {
      name: 'Member User',
      email: 'member.integration@test.com',
      role: Role.MEMBER,
    });

    const forbiddenResponse = await request(app.getHttpServer())
      .get('/user?page=1&limit=10')
      .set('Authorization', `Bearer ${member.accessToken}`);

    expect(forbiddenResponse.status).toBe(403);

    const metricsResponse = await request(app.getHttpServer()).get('/metrics');

    expect(metricsResponse.status).toBe(200);
    expect(metricsResponse.text).toContain('process_cpu_user_seconds_total');
    expect(
      readMetricValue(metricsResponse.text, 'http_requests_total'),
    ).toBeGreaterThan(0);
  });
});
