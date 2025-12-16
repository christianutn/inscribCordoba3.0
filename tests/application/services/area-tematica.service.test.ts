import 'reflect-metadata';
import { AreaTematicaService } from '../../../src/application/services/area-tematica.service';
import { IAreaTematicaRepository } from '../../../src/domain/interfaces/IAreaTematicaRepository';
import { AreaTematica } from '../../../src/domain/entities/area-tematica.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('AreaTematicaService', () => {
    let service: AreaTematicaService;
    let repositoryMock: jest.Mocked<IAreaTematicaRepository>;

    beforeEach(() => {
        repositoryMock = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };
        service = new AreaTematicaService(repositoryMock);
    });

    it('should return all areas tematicas', async () => {
        const mockData = [AreaTematica.create('AT1', 'Test Area')];
        repositoryMock.findAll.mockResolvedValue(mockData);

        const result = await service.getAll();

        expect(result).toEqual(mockData);
        expect(repositoryMock.findAll).toHaveBeenCalled();
    });

    it('should return area tematica by cod', async () => {
        const mockData = AreaTematica.create('AT1', 'Test Area');
        repositoryMock.findByPk.mockResolvedValue(mockData);

        const result = await service.getByCod('AT1');

        expect(result).toEqual(mockData);
        expect(repositoryMock.findByPk).toHaveBeenCalledWith('AT1');
    });

    it('should throw error if area tematica not found by cod', async () => {
        repositoryMock.findByPk.mockResolvedValue(null);

        await expect(service.getByCod('INVALID')).rejects.toThrow(AppError);
    });

    it('should create area tematica', async () => {
        const input = { cod: 'AT1', descripcion: 'New Area' };
        const mockData = AreaTematica.create('AT1', 'New Area');
        repositoryMock.create.mockResolvedValue(mockData);

        const result = await service.create(input);

        expect(result).toEqual(mockData);
        expect(repositoryMock.create).toHaveBeenCalledWith(expect.any(AreaTematica));
    });

    it('should update area tematica', async () => {
        const input = { cod: 'AT1', descripcion: 'Updated Area' };
        const mockData = AreaTematica.create('AT1', 'Updated Area');
        repositoryMock.findByPk.mockResolvedValue(mockData);
        repositoryMock.update.mockResolvedValue(mockData);

        const result = await service.update('AT1', input);

        expect(result).toEqual(mockData);
        expect(repositoryMock.update).toHaveBeenCalledWith(expect.any(AreaTematica));
    });
});
