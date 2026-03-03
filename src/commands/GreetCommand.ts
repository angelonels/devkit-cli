import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import boxen from 'boxen';
import { Command } from '../core/Command';
import { Validator } from '../core/Validator';

export class GreetCommand extends Command {
    constructor() {
        super('greet', 'Greet someone with a stylish message');
    }

    setup(program: CommanderCommand): void {
        program
            .command('greet <name>')
            .alias('g')
            .description(this.description)
            .option('--shout', 'SHOUT the greeting')
            .action((name: string, options: any) => this.execute(name, options));
    }

    async execute(name: string, options: any): Promise<void> {
        name = Validator.isNonEmpty(name, 'Name');

        const hour = new Date().getHours();
        let timeGreeting = 'Good evening';
        if (hour < 12) timeGreeting = 'Good morning';
        else if (hour < 17) timeGreeting = 'Good afternoon';

        let message = `${timeGreeting}, ${chalk.cyan.bold(name)}! 👋`;

        if (options.shout) {
            message = message.toUpperCase();
        }

        const box = boxen(message, {
            padding: 1,
            margin: 1,
            borderStyle: 'round',
            borderColor: 'cyan',
        });

        console.log(box);
    }
}
