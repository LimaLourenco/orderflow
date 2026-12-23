import { Injectable } from "@nestjs/common";

@Injectable()
export class HealthService {
    getHealth() {
        return {
            status: 'ok',
            service: 'orderflow-api',
            environment: 'development',
            timestamp: new Date().toISOString()
        };
    }
}