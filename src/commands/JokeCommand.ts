import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { Command } from '../core/Command';
import { ApiClient } from '../core/ApiClient';

interface JokeResponse {
    type: 'single' | 'twopart';
    joke?: string;
    setup?: string;
    delivery?: string;
    category: string;
}

export class JokeCommand extends Command {
    private api: ApiClient;

    constructor() {
        super('joke', 'Get a random programming joke');
        this.api = new ApiClient('https://v2.jokeapi.dev');
    }

    setup(program: CommanderCommand): void {
        program
            .command('joke')
            .alias('j')
            .description(this.description)
            .option('--category <cat>', 'Joke category (Programming, Misc, Pun, Dark)', 'Programming')
            .action((options: any) => this.execute(options));
    }

    async execute(options: any): Promise<void> {
        const category = options.category || 'Programming';
        const spinner = ora('Finding a joke...').start();

        try {
            const data = await this.api.get<JokeResponse>(
                `/joke/${category}?blacklistFlags=nsfw,religious,racist,sexist`
            );
            spinner.stop();

            console.log(chalk.bold.yellow(`\n😂 ${data.category} Joke\n`));

            if (data.type === 'single') {
                console.log(`  ${chalk.white(data.joke!)}\n`);
            } else {
                console.log(`  ${chalk.white(data.setup!)}`);
                await this.sleep(1500);
                console.log(`  ${chalk.green.bold(data.delivery!)}\n`);
            }
        } catch (err: any) {
            spinner.fail('Could not fetch a joke');
            console.log(err.message);
        }
    }

    private sleep(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
