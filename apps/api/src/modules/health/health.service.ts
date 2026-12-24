import { Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";

@Injectable()
export class HealthService {
    constructor(
        private readonly databaseService: DatabaseService,
    ) {}

    async getHealth() {
        await this.databaseService.ping();

        return {
            status: 'ok',
            service: 'orderflow-api',
            environment: 'development',
            timestamp: new Date().toISOString()
        };
    }
}