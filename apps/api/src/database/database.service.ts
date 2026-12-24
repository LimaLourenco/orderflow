import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';


@Injectable()
export class DatabaseService implements OnModuleDestroy {
    private readonly client: ReturnType<typeof postgres>;

    readonly db: PostgresJsDatabase<typeof schema>;

    constructor(private readonly configService: ConfigService) {
       const connectionString = this.configService.getOrThrow<string>('DATABASE_URL');

       this.client = postgres(connectionString);

       this.db = drizzle(this.client, {
         schema, 
        });
    }

    async ping(): Promise<void> {
        await this.db.execute('SELECT 1');
    }

    async onModuleDestroy() {
        await this.client.end();
    }
}