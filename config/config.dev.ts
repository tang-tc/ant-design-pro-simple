import { defineConfig } from '@umijs/max';

console.log('config.dev');

export default defineConfig({
  define: {
    'process.env.SSO_LOGIN_URL': 'http://login.s.com',
    'process.env.PERMISSION_API_BASE': 'http://gateway.172.17.100.200.nip.io',
  },
});
