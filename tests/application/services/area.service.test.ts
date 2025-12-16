import 'reflect-metadata';
import { AreaService } from '../../../src/application/services/area.service';
import { IAreaRepository } from '../../../src/domain/interfaces/IAreaRepository';
import { Area } from '../../../src/domain/entities/area.entity';
import { CreateAreaDto, UpdateAreaDto } from '../../../src/application/dtos/create-area.dto';

// Mock del repositorio
const mockAreaRepository = {
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
};

describe('AreaService', () => {
    let service: AreaService;

    beforeEach(() => {
        service = new AreaService(mockAreaRepository as unknown as IAreaRepository);
        jest.clearAllMocks();
    });

    describe('getAll', () => {
        it('should return an array of areas from the repository', async () => {
            const expectedAreas = [
                Area.create('A1', 'Area 1', 'M1', true),
                Area.create('A2', 'Area 2', 'M1', false),
            ];
            mockAreaRepository.findAll.mockResolvedValue(expectedAreas);

            const result = await service.getAll();

            expect(mockAreaRepository.findAll).toHaveBeenCalledTimes(1);
            expect(result).toEqual(expectedAreas);
        });
    });

    describe('create', () => {
        it('should create a new area and return it', async () => {
            const dto: CreateAreaDto = {
                cod: 'A3',
                nombre: 'Area 3',
                ministerio: 'M2',
                esVigente: true,
            };
            const expectedArea = Area.create(dto.cod, dto.nombre!, dto.ministerio!, dto.esVigente!);
            mockAreaRepository.create.mockResolvedValue(expectedArea);

            const result = await service.create(dto);

            expect(mockAreaRepository.create).toHaveBeenCalledWith(expect.any(Area));
            expect(result).toEqual(expectedArea);
        });
    });

    describe('update', () => {
        it('should update an existing area', async () => {
            const dto: UpdateAreaDto = {
                cod: 'A1',
                nombre: 'Area 1 Updated',
                ministerio: 'M1',
                esVigente: false,
            };
            const expectedArea = Area.create(dto.cod, dto.nombre!, dto.ministerio!, dto.esVigente!);
            mockAreaRepository.update.mockResolvedValue(expectedArea);

            const result = await service.update(dto);

            expect(mockAreaRepository.update).toHaveBeenCalledWith(expect.any(Area));
            expect(result).toEqual(expectedArea);
        });
    });
});
