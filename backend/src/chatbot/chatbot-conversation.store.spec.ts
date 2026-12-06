import { ChatbotConversationStore } from './chatbot-conversation.store';
import { ChatbotRedisProvider } from './chatbot-redis.provider';

describe('ChatbotConversationStore', () => {
  let redisClient: {
    get: jest.Mock;
    set: jest.Mock;
  };
  let provider: ChatbotRedisProvider;
  let store: ChatbotConversationStore;

  beforeEach(() => {
    redisClient = {
      get: jest.fn(),
      set: jest.fn(),
    };
    provider = {
      getClient: jest.fn().mockResolvedValue(redisClient),
    } as unknown as ChatbotRedisProvider;
    store = new ChatbotConversationStore(provider);
  });

  it('returns a trimmed conversation id or creates a new uuid', async () => {
    await expect(store.getOrCreateConversationId('  room-1  '))
      .resolves.toBe('room-1');
    const generated = await store.getOrCreateConversationId('   ');
    expect(generated).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );
  });

  it('loads valid history entries and ignores invalid entries', async () => {
    redisClient.get.mockResolvedValue(JSON.stringify([
      { role: 'user', text: 'hello' },
      { role: 'model', text: 'hi' },
      { role: 'system', text: 'ignored' },
      { role: 'user', text: 42 },
    ]));

    await expect(store.loadHistory('room-1')).resolves.toEqual([
      { role: 'user', text: 'hello' },
      { role: 'model', text: 'hi' },
    ]);
    expect(redisClient.get).toHaveBeenCalledWith(
      'chat:conversation:room-1',
    );
  });

  it('returns empty history for missing or malformed values', async () => {
    redisClient.get
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce('{bad json');

    await expect(store.loadHistory('missing')).resolves.toEqual([]);
    await expect(store.loadHistory('malformed')).resolves.toEqual([]);
  });

  it('appends a turn and stores it with the configured ttl', async () => {
    process.env.CHAT_CONVERSATION_HISTORY_LIMIT = '3';
    process.env.CHAT_CONVERSATION_TTL_SECONDS = '123';
    store = new ChatbotConversationStore(provider);
    redisClient.get.mockResolvedValue(JSON.stringify([
      { role: 'user', text: 'one' },
      { role: 'model', text: 'two' },
    ]));

    await store.appendTurn('room-1', 'three', 'four');

    expect(redisClient.set).toHaveBeenCalledWith(
      'chat:conversation:room-1',
      JSON.stringify([
        { role: 'model', text: 'two' },
        { role: 'user', text: 'three' },
        { role: 'model', text: 'four' },
      ]),
      { EX: 123 },
    );
  });

  it('uses defaults for invalid history and ttl settings', async () => {
    process.env.CHAT_CONVERSATION_HISTORY_LIMIT = '1';
    process.env.CHAT_CONVERSATION_TTL_SECONDS = '-1';
    store = new ChatbotConversationStore(provider);
    redisClient.get.mockResolvedValue('[]');

    await store.appendTurn('room-1', 'hello', 'world');

    expect(redisClient.set).toHaveBeenCalledWith(
      'chat:conversation:room-1',
      JSON.stringify([
        { role: 'user', text: 'hello' },
        { role: 'model', text: 'world' },
      ]),
      { EX: 60 * 60 * 24 },
    );
  });
});
