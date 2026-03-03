import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import { Command } from '../core/Command';
import { Validator } from '../core/Validator';

export class CalcCommand extends Command {
    constructor() {
        super('calc', 'Evaluate a math expression');
    }

    setup(program: CommanderCommand): void {
        program
            .command('calc <expression>')
            .description(this.description)
            .action((expression: string) => this.execute(expression));
    }

    async execute(expression: string): Promise<void> {
        expression = Validator.isNonEmpty(expression, 'Expression');

        const sanitized = expression.replace(/[^0-9+\-*/().%\s^]/g, '');
        if (sanitized !== expression.replace(/\s/g, '') && sanitized.length < expression.replace(/\s/g, '').length) {
            console.log(chalk.red('✗ Expression contains invalid characters'));
            return;
        }

        try {
            const withPow = sanitized.replace(/\^/g, '**');
            const result = Function(`"use strict"; return (${withPow})`)();

            if (typeof result !== 'number' || !isFinite(result)) {
                console.log(chalk.red('✗ Invalid expression'));
                return;
            }

            console.log(chalk.dim(`  ${expression} =`));
            console.log(chalk.bold.green(`  ${result}`));
        } catch {
            console.log(chalk.red('✗ Could not evaluate the expression'));
        }
    }
}
