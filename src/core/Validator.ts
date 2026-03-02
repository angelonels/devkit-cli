import chalk from 'chalk';

export class Validator {
    static isNonEmpty(value: string, fieldName: string): string {
        const trimmed = value.trim();
        if (!trimmed) {
            throw new Error(chalk.red(`✗ ${fieldName} cannot be empty`));
        }
        return trimmed;
    }

    static isPositiveNumber(value: string, fieldName: string): number {
        const num = Number(value);
        if (isNaN(num) || num <= 0) {
            throw new Error(chalk.red(`✗ ${fieldName} must be a positive number`));
        }
        return num;
    }

    static isInteger(value: string, fieldName: string): number {
        const num = Number(value);
        if (!Number.isInteger(num)) {
            throw new Error(chalk.red(`✗ ${fieldName} must be an integer`));
        }
        return num;
    }

    static isValidPath(filepath: string): string {
        const trimmed = filepath.trim();
        if (!trimmed || trimmed.includes('\0')) {
            throw new Error(chalk.red(`✗ Invalid file path provided`));
        }
        return trimmed;
    }

    static isInRange(value: number, min: number, max: number, fieldName: string): number {
        if (value < min || value > max) {
            throw new Error(chalk.red(`✗ ${fieldName} must be between ${min} and ${max}`));
        }
        return value;
    }
}
