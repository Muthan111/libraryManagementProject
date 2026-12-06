// api/api-client.ts
import { APIRequestContext } from '@playwright/test';
import { User } from '../data/factories/user.factory';

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl = (
      process.env.API_BASE_URL ?? 'http://localhost:3000'
    ).replace(/\/+$/, ''),
  ) {}

  async createUser(user: User): Promise<User> {
    const { name, email, password, role } = user;
    const res = await this.request.post(`${this.baseUrl}/user`, {
      data: { name, email, password, role },
    });
    if (!res.ok()) {
      throw new Error(`createUser failed with ${res.status()}`);
    }
    const body: { id: number; customerCode: string } = await res.json();
    return {
      ...user,
      id: body.id.toString(),
      customerCode: body.customerCode,
    };
  }

  async deleteUser(customerCode: string): Promise<void> {
    await this.request.delete(
      `${this.baseUrl}/user/${encodeURIComponent(customerCode)}`,
    );
  }
}