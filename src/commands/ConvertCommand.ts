import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import { Command } from '../core/Command';
import { Validator } from '../core/Validator';

const CONVERSIONS: Record<string, Record<string, (v: number) => number>> = {
    km: { mi: (v) => v * 0.621371, m: (v) => v * 1000, ft: (v) => v * 3280.84 },
    mi: { km: (v) => v * 1.60934, m: (v) => v * 1609.34, ft: (v) => v * 5280 },
    m: { km: (v) => v / 1000, mi: (v) => v / 1609.34, ft: (v) => v * 3.28084, cm: (v) => v * 100 },
    ft: { m: (v) => v / 3.28084, km: (v) => v / 3280.84, mi: (v) => v / 5280 },
    cm: { m: (v) => v / 100, in: (v) => v / 2.54 },
    in: { cm: (v) => v * 2.54, ft: (v) => v / 12 },

    kg: { lb: (v) => v * 2.20462, g: (v) => v * 1000, oz: (v) => v * 35.274 },
    lb: { kg: (v) => v / 2.20462, g: (v) => v * 453.592, oz: (v) => v * 16 },
    g: { kg: (v) => v / 1000, lb: (v) => v / 453.592, oz: (v) => v / 28.3495 },
    oz: { g: (v) => v * 28.3495, kg: (v) => v / 35.274, lb: (v) => v / 16 },

    c: { f: (v) => (v * 9 / 5) + 32, k: (v) => v + 273.15 },
    f: { c: (v) => (v - 32) * 5 / 9, k: (v) => (v - 32) * 5 / 9 + 273.15 },
    k: { c: (v) => v - 273.15, f: (v) => (v - 273.15) * 9 / 5 + 32 },
};

export class ConvertCommand extends Command {
    constructor() {
        super('convert', 'Convert between units (length, weight, temperature)');
    }

    setup(program: CommanderCommand): void {
        program
            .command('convert <amount> <from> <to>')
            .description(this.description)
            .action((amount: string, from: string, to: string) => this.execute(amount, from, to));
    }

    async execute(amountStr: string, from: string, to: string): Promise<void> {
        const amount = Validator.isPositiveNumber(amountStr, 'Amount');
        from = from.toLowerCase();
        to = to.toLowerCase();

        if (from === to) {
            console.log(chalk.yellow(`  ${amount} ${from} is... ${amount} ${to}. Obviously.`));
            return;
        }

        const conversions = CONVERSIONS[from];
        if (!conversions || !conversions[to]) {
            console.log(chalk.red(`✗ Cannot convert from "${from}" to "${to}"`));
            console.log(chalk.dim(`  Supported units: ${Object.keys(CONVERSIONS).join(', ')}`));
            return;
        }

        const result = conversions[to](amount);
        console.log(chalk.dim(`\n  ${amount} ${from} =`));
        console.log(chalk.bold.green(`  ${result.toFixed(4)} ${to}\n`));
    }
}
