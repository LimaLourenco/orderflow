import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { HealthService } from "./health.service";

@ApiTags('Health')
@Controller('health')
export class HealthController {
    constructor(
        private readonly healthService: HealthService) {}

    @Get()
    @ApiOperation({ 
        summary: 'Verificar saude da API',
        description: 'Retorna o status atual do serviço OrderFlow',
     })
    @ApiResponse({
        status: 200,
        description: 'API funcionando corretamente.',
    })
    getHealth() {
        return this.healthService.getHealth();
    }
}