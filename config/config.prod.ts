import { defineConfig } from '@umijs/max';

console.log('config.prod');

export default defineConfig({
  define: {
    'process.env.SSO_LOGIN_URL': 'https://admin-new.kuaizao.org/login',
    'process.env.PERMISSION_API_BASE': 'https://pre.api.snapmaker.com',
  },
});
