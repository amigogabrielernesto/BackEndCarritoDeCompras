import { MigrationInterface, QueryRunner } from 'typeorm';

export class Ver011744233318905 implements MigrationInterface {
  name = 'Ver011744233318905';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "tablaTest" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(50) NOT NULL, CONSTRAINT "UQ_b3b7f99680f53b3ef8cedc9e1f6" UNIQUE ("name"), CONSTRAINT "PK_0bf4283720591b49f699470c915" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "tablaTest"`);
  }
}
