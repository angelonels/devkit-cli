import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import boxen from 'boxen';
import ora from 'ora';
import { Command } from '../core/Command';
import { ApiClient } from '../core/ApiClient';

interface ZenQuote {
    q: string;
    a: string;
}

export class QuoteCommand extends Command {
    private api: ApiClient;

    constructor() {
        super('quote', 'Get a random inspirational quote');
        this.api = new ApiClient('https://zenquotes.io');
    }

    setup(program: CommanderCommand): void {
        program
            .command('quote')
            .alias('q')
            .description(this.description)
            .option('--raw', 'Output without formatting')
            .action((options: any) => this.execute(options));
    }

    async execute(options: any): Promise<void> {
        const spinner = ora('Fetching a quote...').start();

        try {
            const data = await this.api.get<ZenQuote[]>('/api/random');
            spinner.stop();

            const quote = data[0];

            if (options.raw) {
                console.log(`"${quote.q}" — ${quote.a}`);
                return;
            }

            const formatted = `"${chalk.italic(quote.q)}"\n\n  — ${chalk.bold.cyan(quote.a)}`;

            const box = boxen(formatted, {
                padding: 1,
                margin: 1,
                borderStyle: 'round',
                borderColor: 'yellow',
            });

            console.log(box);
        } catch (err: any) {
            spinner.fail('Could not fetch quote');
            console.log(err.message);
        }
    }
}
