export class ErrorRepository {
    constructor() {
        this.errors = new Map();
    }

    addError(code, description) {
        if (typeof code !== 'number') {
            throw new Error('Код ошибки должен быть числом');
        }
        if (typeof description !== 'string') {
            throw new Error('Описание ошибки должно быть строкой');
        }
        this.errors.set(code, description);
    }

    translate(code) {
        if (!this.errors.has(code)) {
            return 'Unknown error';
        }
        return this.errors.get(code);
    }
}