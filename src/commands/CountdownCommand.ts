import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import { Command } from '../core/Command';
import { Validator } from '../core/Validator';

export class CountdownCommand extends Command {
    constructor() {
        super('countdown', 'Start a countdown timer in the terminal');
    }

    setup(program: CommanderCommand): void {
        program
            .command('countdown <seconds>')
            .alias('cd')
            .description(this.description)
            .option('-m, --message <msg>', 'Message to show when done', '⏰ Time is up!')
            .action((seconds: string, options: any) => this.execute(seconds, options));
    }

    async execute(seconds: string, options: any): Promise<void> {
        let remaining = Validator.isPositiveNumber(seconds, 'Seconds');
        remaining = Validator.isInRange(remaining, 1, 3600, 'Seconds');

        console.log(chalk.cyan(`\n⏱  Starting ${remaining}s countdown...\n`));

        return new Promise((resolve) => {
            const interval = setInterval(() => {
                const mins = Math.floor(remaining / 60);
                const secs = remaining % 60;
                const display = mins > 0
                    ? `${mins}:${secs.toString().padStart(2, '0')}`
                    : `${secs}`;

                process.stdout.write(`\r  ${chalk.bold.yellow(display)} remaining...  `);
                remaining--;

                if (remaining < 0) {
                    clearInterval(interval);
                    process.stdout.write('\r' + ' '.repeat(40) + '\r');
                    console.log(chalk.bold.green(`  ${options.message}\n`));
                    resolve();
                }
            }, 1000);
        });
    }
}
