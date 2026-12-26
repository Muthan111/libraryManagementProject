// api/api-client.ts
import { APIRequestContext } from '@playwright/test';
import { User } from '../data/factories/user.factory';
import { createWebsiteUser } from '../data/factories/user.factory';
export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl = (
      process.env.API_BASE_URL ?? 'http://localhost:3000'
    ).replace(/\/+$/, ''),
  ) {}

  async createUser(user: User): Promise<User> {
    if (user.role !== 'member') {
      throw new Error('Public registration only supports member accounts.');
    }

    const { name, email, password } = user;
    const res = await this.request.post(`${this.baseUrl}/user/register`, {
      data: { name, email, password },
    });
    if (!res.ok()) {
      throw new Error(`createUser failed with ${res.status()}`);
    }
    const body: { id: number; customerCode: string; role: 'member' } =
      await res.json();
    return {
      ...user,
      id: body.id.toString(),
      customerCode: body.customerCode,
      role: body.role,
    };
  }

  async deleteUser(customerCode: string): Promise<void> {
    await this.request.delete(
      `${this.baseUrl}/user/${encodeURIComponent(customerCode)}`,
    );
  }
  async createWebsiteUser(user: createWebsiteUser): Promise<User> {
    const { fullName, email, password } = user;
    const res = await this.request.post(`${this.baseUrl}/user/register`, {
      data: {
        name: fullName,
        email,
        password,
      },
    });
    if (!res.ok()) {
      throw new Error(`createWebsiteUser failed with ${res.status()}`);
    }
    const body: {
      id: number;
      name: string;
      email: string;
      password: string;
      role: 'member';
      customerCode: string;
    } = await res.json();

    return {
      id: body.id.toString(),
      name: body.name,
      email: body.email,
      password: body.password,
      role: body.role,
      customerCode: body.customerCode,
    };
  }

  

  
}