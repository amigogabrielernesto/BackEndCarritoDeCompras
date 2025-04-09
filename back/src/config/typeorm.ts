import { config as dotenvConfig } from 'dotenv';
import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

dotenvConfig({ path: '.env.development.local' });
//console.log('Environment Variables:', process.env); // Log all environment variables for debugging
console.log('DBHOST:', process.env.DBHOST); // Log the DBHOST for debugging

const typeormConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: true,
  logging: false,
  autoLoadEntities: true,
  dropSchema: false,
  retryAttempts: 3,
  retryDelay: 1000,

  entities: ['dist/**/*.entity{.ts,.js}'],
  //migrations
};

export default registerAs('typeorm', () => typeormConfig);
