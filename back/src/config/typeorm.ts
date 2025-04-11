import { config as dotenvConfig } from 'dotenv';
import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource, DataSourceOptions } from 'typeorm';

dotenvConfig({ path: '.env.development.local' });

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
  migrations: ['dist/migrations/*{.js,.ts}'],
};

// para ser usadas en los modulos
export default registerAs('typeorm', () => typeormConfig);

// para migraciones
export const connectionSource = new DataSource(
  typeormConfig as DataSourceOptions,
);
