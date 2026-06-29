import { request } from '@umijs/max';

const BASE_URL = process.env.PERMISSION_API_BASE;

/** 获取权限信息 GET /admin-api/system/auth/get-permission-info */
export async function getPermissionInfo(options?: { [key: string]: any }) {
  return request<{
    success: boolean;
    data: any;
  }>('/admin-api/system/auth/get-permission-info', {
    method: 'GET',
    baseURL: BASE_URL,
    ...(options || {}),
  });
}
