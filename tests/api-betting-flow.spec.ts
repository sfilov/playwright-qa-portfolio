import { test, expect } from '@playwright/test';

test.describe('API Integration Flows (GET & POST)', () => {

  test('GET: Fetch event details by ID and validate JSON payload', async ({ request }) => {
    // 1. Изпращаме GET заявка (като в Postman за event lookup by ID)
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    // 2. Проверяваме HTTP статуса (очакваме 200 OK)
    expect(response.status()).toBe(200);

    // 3. Четем JSON отговора и проверяваме конкретни полета
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
  });

  test('POST: Submit new bet payload and verify 201 Created', async ({ request }) => {
    // 1. Изпращаме POST заявка с JSON тяло (като bet placement)
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        operatorId: 'OP_105',
        marketId: 'MKT_9921',
        stake: 50,
        currency: 'EUR'
      }
    });

    // 2. Проверяваме статуса (201 Created) и върнатите данни
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.operatorId).toBe('OP_105');
    expect(body.stake).toBe(50);
  });

});