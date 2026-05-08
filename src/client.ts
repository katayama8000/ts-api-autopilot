import createClient from 'openapi-fetch';
import { paths } from './types/api';

const client = createClient<paths>({ baseUrl: 'https://api.example.com' });

async function run() {
  const { data, error } = await client.GET('/users/{userId}', {
    params: {
      path: { userId: '123' },
    },
  });

  if (error) {
    console.error('Error:', error);
    return;
  }

  console.log('User Name:', data.name);
}

run();
