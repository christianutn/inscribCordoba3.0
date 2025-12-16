import 'reflect-metadata';
import { TipoCertificacionService } from '../../../src/application/services/tipo-certificacion.service';
import { ITipoCertificacionRepository } from '../../../src/domain/interfaces/ITipoCertificacionRepository';
import { TipoCertificacion } from '../../../src/domain/entities/tipo-certificacion.entity';
import { AppError } from '../../../src/domain/errors/AppError';

describe('TipoCertificacionService', () => {
    let service: TipoCertificacionService;
    let repositoryMock: jest.Mocked<ITipoCertificacionRepository>;

    beforeEach(() => {
        repositoryMock = {
            findAll: jest.fn(),
            findByPk: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
        };
        service = new TipoCertificacionService(repositoryMock);
    });

    it('should return all tipos certificacion', async () => {
        const mockData = [TipoCertificacion.create('TC1', 'Test Type')];
        repositoryMock.findAll.mockResolvedValue(mockData);

        const result = await service.getAll();

        expect(result).toEqual(mockData);
        expect(repositoryMock.findAll).toHaveBeenCalled();
    });

    it('should return tipo certificacion by cod', async () => {
        const mockData = TipoCertificacion.create('TC1', 'Test Type');
        repositoryMock.findByPk.mockResolvedValue(mockData);

        const result = await service.getByCod('TC1');

        expect(result).toEqual(mockData);
        expect(repositoryMock.findByPk).toHaveBeenCalledWith('TC1');
    });

    it('should throw error if tipo certificacion not found by cod', async () => {
        repositoryMock.findByPk.mockResolvedValue(null);

        await expect(service.getByCod('INVALID')).rejects.toThrow(AppError);
    });

    it('should create tipo certificacion', async () => {
        const input = { cod: 'TC1', descripcion: 'New Type' };
        const mockData = TipoCertificacion.create('TC1', 'New Type');
        repositoryMock.create.mockResolvedValue(mockData);

        const result = await service.create(input);

        expect(result).toEqual(mockData);
        expect(repositoryMock.create).toHaveBeenCalledWith(expect.any(TipoCertificacion));
    });

    it('should update tipo certificacion', async () => {
        const input = { cod: 'TC1', descripcion: 'Updated Type' };
        const mockData = TipoCertificacion.create('TC1', 'Updated Type');
        repositoryMock.findByPk.mockResolvedValue(mockData);
        repositoryMock.update.mockResolvedValue(mockData);

        const result = await service.update('TC1', input);

        expect(result).toEqual(mockData);
        expect(repositoryMock.update).toHaveBeenCalledWith(expect.any(TipoCertificacion));
    });
});
