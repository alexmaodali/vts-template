import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
  type AxiosProgressEvent
} from 'axios';
import { ElLoading, type LoadingInstance } from 'element-plus';
import VueCookies from 'vue-cookies';
import router from '@/router';
import message from '@/utils/message';

// 常量定义
const contentTypeForm  = 'application/x-www-form-urlencoded;charset=UTF-8';
const contentTypeJson  = 'application/json';
const responseTypeJson = 'json' as const;

// 扩展 Axios 请求配置类型，添加自定义属性
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  showLoading?: boolean;
  errorCallback?: (data: any) => void;
  showError?: boolean;
  uploadProgressCallback?: (event: AxiosProgressEvent) => void;
}

// 自定义请求配置类型
interface RequestConfig extends Omit<CustomAxiosRequestConfig, 'params' | 'responseType'> {
  url: string;
  params: Record<string, any>;
  dataType?: 'json' | null;
  showLoading?: boolean;
  responseType?: 'json' | 'arraybuffer' | 'blob';
  showError?: boolean;
  errorCallback?: (data: any) => void;
  uploadProgressCallback?: (event: AxiosProgressEvent) => void;
}

// 响应数据类型
interface ResponseData {
  code: number;
  info?: string;
  [key: string]: any;
}

// 错误对象类型
interface RejectError {
  showError: boolean;
  msg?: string;
}

// 加载实例
let loading: LoadingInstance | null = null;

// 创建axios实例
const instance: AxiosInstance = axios.create({
  withCredentials: true,
  baseURL: '/api',
  timeout: 10 * 1000
});

// 请求前拦截器
instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const customConfig = config as CustomAxiosRequestConfig;
    if (customConfig.showLoading) {
      loading = ElLoading.service({
        lock: true,
        text: '加载中......',
        background: 'rgba(0, 0, 0, 0.7)'
      });
    }
    return config;
  },
  (error: AxiosError) => {
    const config = error.config as CustomAxiosRequestConfig | undefined;
    if (config?.showLoading && loading) {
      loading.close();
    }
    message.error('请求发送失败')
    return Promise.reject('请求发送失败');
  }
);

// 请求后拦截器
instance.interceptors.response.use(
  (response: AxiosResponse<ResponseData>) => {
    const config = response.config as CustomAxiosRequestConfig & RequestConfig;
    const {
      showLoading,
      errorCallback,
      showError = true,
      responseType
    } = config;
    
    if (showLoading && loading) {
      loading.close();
    }
    
    const responseData = response.data;
    
    if (responseType === 'arraybuffer' || responseType === 'blob') {
      return responseData as any;
    }
    
    // 正常请求
    if (responseData.code === 200) {
      return responseData as any;
    } else if (responseData.code === 901) {
      // 处理登录超时逻辑
      message.error('登录超时 请重新登录')
      router.push('/login');
      return Promise.reject({ showError: false } as RejectError);
    } else {
      // 其他错误
      if (errorCallback) {
        errorCallback(responseData);
      }
      return Promise.reject({
        showError: showError,
        msg: responseData.info
      } as RejectError);
    }
  },
  (error: AxiosError) => {
    const config = error.config as CustomAxiosRequestConfig | undefined;
    if (config?.showLoading && loading) {
      loading.close();
    }
    return Promise.reject({
      showError: true,
      msg: '网络异常'
    } as RejectError);
  }
);

const request = (config: RequestConfig): Promise<ResponseData | ArrayBuffer | Blob | null> => {
  const {
    url,
    params,
    dataType,
    showLoading = false,
    responseType = responseTypeJson,
    showError = true
  } = config;
  
  let contentType = contentTypeForm;
  const formData = new FormData(); // 创建form对象
  
  // 遍历参数添加到formData
  for (const key in params) {
    if (Object.prototype.hasOwnProperty.call(params, key)) {
      formData.append(key, params[key] === undefined ? '' : params[key]);
    }
  }
  
  // 设置contentType
  if (dataType !== null && dataType === 'json') {
    contentType = contentTypeJson;
  }
  
  // 获取token
  const token = (VueCookies as any).get('token');
  
  // 使用类型断言解决 AxiosHeaders 类型匹配问题
  const headers = {
    'Content-Type': contentType,
    'X-Requested-With': 'XMLHttpRequest',
    token: token || ''
  } as any;

  // 构建完整的请求配置
  const requestConfig: CustomAxiosRequestConfig = {
    url,
    method: 'post',
    data: formData,
    headers: headers, // 类型断言后可兼容所有 Axios 版本
    responseType: responseType as any,
    showLoading,
    errorCallback: config.errorCallback,
    showError,
    onUploadProgress: (event) => {
      if (config.uploadProgressCallback) {
        config.uploadProgressCallback(event);
      }
    }
  };

  return instance
    .request<ResponseData>(requestConfig)
    .then(response => {
      // 处理响应数据类型转换
      return response.data as unknown as ResponseData | ArrayBuffer | Blob;
    })
    .catch((error: RejectError | string) => {
      // 类型守卫判断错误类型
      if (typeof error === 'object' && error.showError) {
        message.error(error.msg || '请求失败');
      }
      return null;
    });
};

export default request;
