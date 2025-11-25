import { ErrorRepository } from "../ErrorRepository";

describe('ErrorRepository', () => {
    let errorRepo;

    beforeEach(() => {
        errorRepo = new ErrorRepository();
    });

    test('constructor creates empty Map', () => {
        expect(errorRepo.errors instanceof Map).toBe(true);
    });

    test('addError adds error to repository', () => {
        errorRepo.addError(404, 'Not Found');
        expect(errorRepo.errors.get(404)).toBe('Not Found');
    });

    test('addError throws error for non-number code', () => {
        expect(() => errorRepo.addError('404', 'Not Found')).toThrow('Код ошибки должен быть числом');
    });

    test('addError throws error for non-string description', () => {
        expect(() => errorRepo.addError(404, 123)).toThrow('Описание ошибки должно быть строкой');
    });

    test('translate returns description for existing code', () => {
        errorRepo.addError(500, 'Internal Server Error');
        expect(errorRepo.translate(500)).toBe('Internal Server Error');
    });

    test('translate returns Unknown error for non-existing code', () => {
        expect(errorRepo.translate(999)).toBe('Unknown error');
    });

    test('integration: multiple errors work correctly', () => {
        errorRepo.addError(400, 'Bad Request');
        errorRepo.addError(401, 'Unauthorized');
        errorRepo.addError(403, 'Forbidden');
        
        const result1 = errorRepo.translate(400);
        const result2 = errorRepo.translate(404);
        
        expect(result1 === 'Bad Request' && result2 === 'Unknown error').toBe(true);
    });
});