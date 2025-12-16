import 'reflect-metadata';
import { ControlDataFechaInicioCursadaService } from '../../../src/application/services/control-data-fecha-inicio-cursada.service';
import { IControlDataFechaInicioCursadaRepository } from '../../../src/domain/interfaces/IControlDataFechaInicioCursadaRepository';
import { ControlDataFechaInicioCursada } from '../../../src/domain/entities/control-data-fecha-inicio-cursada.entity';
import { CreateControlDataDto } from '../../../src/application/dtos/control-data-fecha-inicio-cursada.dto';
import { AppError } from '../../../src/domain/errors/AppError';

describe('ControlDataFechaInicioCursadaService', () => {
    let service: ControlDataFechaInicioCursadaService;
    let repository: jest.Mocked<IControlDataFechaInicioCursadaRepository>;

    beforeEach(() => {
        repository = {
            getAll: jest.fn(),
            getById: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        };
        service = new ControlDataFechaInicioCursadaService(repository);
    });

    describe('create', () => {
        it('should create a new control data record', async () => {
            const dto: CreateControlDataDto = {
                id: 1,
                maximoCursosXMes: 5,
                maximoCuposXMes: 100,
                maximoCuposXDia: 20,
                mesBloqueado: null,
                maximoCursosXDia: 2,
                maximoAcumulado: 10,
            };

            repository.getById.mockResolvedValue(null);
            repository.create.mockResolvedValue(
                new ControlDataFechaInicioCursada(
                    dto.id,
                    dto.maximoCursosXMes,
                    dto.maximoCuposXMes,
                    dto.maximoCuposXDia,
                    dto.mesBloqueado,
                    dto.maximoCursosXDia,
                    dto.maximoAcumulado
                )
            );

            const result = await service.create(dto);

            expect(repository.getById).toHaveBeenCalledWith(dto.id);
            expect(repository.create).toHaveBeenCalled();
            expect(result).toBeDefined();
            expect(result.id).toBe(dto.id);
        });

        it('should throw error if ID already exists', async () => {
            const dto: CreateControlDataDto = {
                id: 1,
                maximoCursosXMes: 5,
                maximoCuposXMes: 100,
                maximoCuposXDia: 20,
                mesBloqueado: null,
                maximoCursosXDia: 2,
                maximoAcumulado: 10,
            };

            repository.getById.mockResolvedValue(
                new ControlDataFechaInicioCursada(
                    dto.id,
                    dto.maximoCursosXMes,
                    dto.maximoCuposXMes,
                    dto.maximoCuposXDia,
                    dto.mesBloqueado,
                    dto.maximoCursosXDia,
                    dto.maximoAcumulado
                )
            );

            await expect(service.create(dto)).rejects.toThrow(AppError);
        });
    });
});
