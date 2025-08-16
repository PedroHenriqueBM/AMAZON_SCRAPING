
import { defineConfig, loadEnv } from 'vite';

import checkEnvironmentsVariablesService from './src/domain/CoreModule/EnviromentsVariablesModule/CheckEnvironmentsVariablesService/index'

export default defineConfig(({ mode }) => {

    const env = loadEnv(mode, process.cwd());


    checkEnvironmentsVariablesService.checkVariables(env);

    return {
        server: {
            port: env.VITE_FRONTEND_PORT ? Number(env.VITE_FRONTEND_PORT) : 3000
        },
        root: 'src',
        build: {
            outDir: "../dist"
        },
        envDir: "./.."
    };
});
