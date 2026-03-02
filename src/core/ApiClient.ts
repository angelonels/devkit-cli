import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import chalk from 'chalk';

export class ApiClient {
    private client: AxiosInstance;

    constructor(baseURL?: string) {
        this.client = axios.create({
            baseURL,
            timeout: 10000,
            headers: {
                'User-Agent': 'devkit-cli/1.0.0',
                'Accept': 'application/json'
            }
        });
    }

    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        try {
            const response = await this.client.get<T>(url, config);
            return response.data;
        } catch (err: any) {
            if (err.response) {
                throw new Error(chalk.red(`API Error (${err.response.status}): ${err.response.statusText}`));
            } else if (err.code === 'ECONNABORTED') {
                throw new Error(chalk.red('Request timed out. Check your internet connection.'));
            } else {
                throw new Error(chalk.red(`Network error: ${err.message}`));
            }
        }
    }
}
