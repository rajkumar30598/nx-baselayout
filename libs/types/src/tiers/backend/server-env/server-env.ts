/** Backend runtime environment contract, implemented by the API's `config/`. */

export interface ServerEnv {
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
}
