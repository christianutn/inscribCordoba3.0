import 'reflect-metadata';
import { PerfilService } from '../../../src/application/services/perfil.service';
import { IPerfilRepository } from '../../../src/domain/interfaces/IPerfilRepository';
import { Perfil } from '../../../src/domain/entities/perfil.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('PerfilService', () => {
    let service: PerfilService;
    let repositoryMock: jest.Mocked<IPerfilRepository>;

    beforeEach(() => {
        repositoryMock = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };
        service = new PerfilService(repositoryMock);
    });

    it('should return all perfiles', async () => {
        const mockData = [Perfil.create('PER1', 'Test Perfil')];
        repositoryMock.findAll.mockResolvedValue(mockData);

        const result = await service.getAll();

        expect(result).toEqual(mockData);
        expect(repositoryMock.findAll).toHaveBeenCalled();
    });

    it('should return perfil by cod', async () => {
        const mockData = Perfil.create('PER1', 'Test Perfil');
        repositoryMock.findByPk.mockResolvedValue(mockData);

        const result = await service.getByCod('PER1');

        expect(result).toEqual(mockData);
        expect(repositoryMock.findByPk).toHaveBeenCalledWith('PER1');
    });

    it('should throw error if perfil not found by cod', async () => {
        repositoryMock.findByPk.mockResolvedValue(null);

        await expect(service.getByCod('INVALID')).rejects.toThrow(AppError);
    });

    it('should create perfil', async () => {
        const input = { cod: 'PER1', descripcion: 'New Perfil' };
        const mockData = Perfil.create('PER1', 'New Perfil');
        repositoryMock.create.mockResolvedValue(mockData);

        const result = await service.create(input);

        expect(result).toEqual(mockData);
        expect(repositoryMock.create).toHaveBeenCalledWith(expect.any(Perfil));
    });

    it('should update perfil', async () => {
        const input = { cod: 'PER1', descripcion: 'Updated Perfil' };
        const mockData = Perfil.create('PER1', 'Updated Perfil');
        repositoryMock.findByPk.mockResolvedValue(mockData);
        repositoryMock.update.mockResolvedValue(mockData);

        const result = await service.update('PER1', input);

        expect(result).toEqual(mockData);
        expect(repositoryMock.update).toHaveBeenCalledWith(expect.any(Perfil));
    });
});
