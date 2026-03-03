import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import { Command } from '../core/Command';

export class PasswordCommand extends Command {
    constructor() {
        super('password', 'Generate a secure random password');
    }

    setup(program: CommanderCommand): void {
        program
            .command('password')
            .alias('pw')
            .description(this.description)
            .option('-l, --length <number>', 'Password length', '16')
            .option('--no-symbols', 'Exclude special characters')
            .option('--no-numbers', 'Exclude numbers')
            .option('-c, --count <number>', 'Number of passwords to generate', '1')
            .action((options: any) => this.execute(options));
    }

    async execute(options: any): Promise<void> {
        const length = Math.max(4, Math.min(128, parseInt(options.length) || 16));
        const count = Math.max(1, Math.min(20, parseInt(options.count) || 1));

        let charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (options.numbers !== false) charset += '0123456789';
        if (options.symbols !== false) charset += '!@#$%&*_+-=?';

        console.log(chalk.bold.cyan(`\n🔐 Generated Password${count > 1 ? 's' : ''}\n`));

        for (let i = 0; i < count; i++) {
            const password = this.generate(charset, length);
            const strength = this.getStrength(password);
            console.log(`  ${chalk.green(password)}  ${strength}`);
        }
        console.log();
    }

    private generate(charset: string, length: number): string {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        return result;
    }

    private getStrength(password: string): string {
        let score = 0;
        if (password.length >= 12) score++;
        if (password.length >= 16) score++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;

        if (score >= 4) return chalk.green('■■■■■ Strong');
        if (score >= 3) return chalk.yellow('■■■□□ Medium');
        return chalk.red('■■□□□ Weak');
    }
}
