import { Injectable, RequestTimeoutException } from '@nestjs/common';

@Injectable()
export class TimeoutService {
  async withTimeout<T>(
    operation: (() => Promise<T>) | Promise<T>,
    timeoutMs: number,
    operationName: string,
  ): Promise<T> {
    const operationPromise =
      typeof operation === 'function' ? operation() : operation;

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(
          new RequestTimeoutException(
            `The ${operationName} exceeded the ${timeoutMs}ms timeout.`,
          ),
        );
      }, timeoutMs);

      operationPromise
        .then((result) => {
          clearTimeout(timer);
          resolve(result);
        })
        .catch((err) => {
          clearTimeout(timer);
          reject(err);
        });
    });
  }
}
