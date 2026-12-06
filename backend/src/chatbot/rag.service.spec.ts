import { GoogleGenerativeAI } from '@google/generative-ai';
import { RagService } from './rag.service';
import { ChatbotRedisProvider } from './chatbot-redis.provider';

describe('RagService', () => {
  let redisClient: {
    keys: jest.Mock;
    del: jest.Mock;
    set: jest.Mock;
    get: jest.Mock;
  };
  let service: RagService;

  beforeEach(() => {
    process.env.GEMINI_API_KEY = 'test-api-key';
    redisClient = {
      keys: jest.fn().mockResolvedValue([]),
      del: jest.fn(),
      set: jest.fn(),
      get: jest.fn(),
    };
    const provider = {
      getClient: jest.fn().mockResolvedValue(redisClient),
    } as unknown as ChatbotRedisProvider;
    service = new RagService(provider);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('chunks text and computes cosine similarity, including zero vectors', () => {
    expect(service.chunkText('abcdef', 2)).toEqual(['ab', 'cd', 'ef']);
    expect(service.cosine([1, 0], [1, 0])).toBe(1);
    expect(service.cosine([0, 0], [1, 1])).toBe(0);
  });

  it('embeds text through the Gemini embedding model', async () => {
    jest
      .spyOn(GoogleGenerativeAI.prototype, 'getGenerativeModel')
      .mockReturnValue({
        embedContent: jest.fn().mockResolvedValue({
          embedding: { values: [0.1, 0.2] },
        }),
      } as never);
    service = new RagService({
      getClient: jest.fn(),
    } as unknown as ChatbotRedisProvider);

    await expect(service.embed('library')).resolves.toEqual([0.1, 0.2]);
  });

  it('replaces existing book chunks and indexes new chunks', async () => {
    redisClient.keys.mockResolvedValue(['rag:book:BK-1:0']);
    jest.spyOn(service, 'chunkText').mockReturnValue(['first', 'second']);
    jest.spyOn(service, 'embed')
      .mockResolvedValueOnce([1, 0])
      .mockResolvedValueOnce([0, 1]);

    await service.indexBook('BK-1', 'firstsecond');

    expect(redisClient.del).toHaveBeenCalledWith(['rag:book:BK-1:0']);
    expect(redisClient.set).toHaveBeenNthCalledWith(
      1,
      'rag:book:BK-1:0',
      JSON.stringify({ text: 'first', vector: [1, 0] }),
    );
    expect(redisClient.set).toHaveBeenNthCalledWith(
      2,
      'rag:book:BK-1:1',
      JSON.stringify({ text: 'second', vector: [0, 1] }),
    );
  });

  it('returns the top three matching chunks by cosine score', async () => {
    jest.spyOn(service, 'embed').mockResolvedValue([1, 0]);
    redisClient.keys.mockResolvedValue([
      'rag:book:BK-1:0',
      'rag:book:BK-1:1',
      'rag:book:BK-1:2',
      'rag:book:BK-1:3',
    ]);
    redisClient.get
      .mockResolvedValueOnce(JSON.stringify({ text: 'exact', vector: [1, 0] }))
      .mockResolvedValueOnce(JSON.stringify({ text: 'half', vector: [0.5, 0.5] }))
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(JSON.stringify({ text: 'orthogonal', vector: [0, 1] }));

    await expect(service.search('query')).resolves.toEqual([
      { text: 'exact', score: 1 },
      { text: 'half', score: 0.7071067811865475 },
      { text: 'orthogonal', score: 0 },
    ]);
  });
});
