import { mergeConfig } from 'vite';
import baseConfig from './vite.config.common';
import path from 'path';
import dotenv from 'dotenv';

//将import.mate.env属性注册到process.env；
//!!!注意，目前只有dev环境才会将import.mate.env注册到process.env，因此，其它环境不要使用process.env去获取env值；
// if(process.env.NODE_ENV === 'development'){
dotenv.config({ path: path.resolve(process.cwd(), '.env.dev.local') });
// }
const configIpList = ['10.161.40.167'];
//修改本地调试服务器的ip，应当新建nev.dev.local文件，定义VITE_DEV_SERVER_DEM_IP和VITE_DEV_SERVER_PUC_IP
const IP = process.env.VITE_DEV_SERVER_DEM_IP || configIpList[0];
const pucIp = process.env.VITE_DEV_SERVER_PUC_IP || configIpList[0];
export default mergeConfig(baseConfig, {
  mode: 'development',
  server: {
    proxy: {},
    host: '0.0.0.0',
    port: 3000,
    open: false,
    hmr: true,
  },
  optimizeDeps: {
    include: [],
  },
});
