import { createApp } from './app.factory';

export async function bootstrap() {
  const app = await createApp();
  // console.log("hallo");
  await app.listen(3000);
}

if (require.main === module) {
  void bootstrap();
}
