import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import { CommandRegistry } from './CommandRegistry';
import { GreetCommand } from '../commands/GreetCommand';
import { FileInfoCommand } from '../commands/FileInfoCommand';
import { TodoCommand } from '../commands/TodoCommand';
import { CalcCommand } from '../commands/CalcCommand';
import { PasswordCommand } from '../commands/PasswordCommand';
import { SysInfoCommand } from '../commands/SysInfoCommand';
import { CountdownCommand } from '../commands/CountdownCommand';
import { ConvertCommand } from '../commands/ConvertCommand';
import { GitHubCommand } from '../commands/GitHubCommand';
import { WeatherCommand } from '../commands/WeatherCommand';
import { QuoteCommand } from '../commands/QuoteCommand';
import { JokeCommand } from '../commands/JokeCommand';

export class CLIApp {
    private program: CommanderCommand;
    private registry: CommandRegistry;

    constructor() {
        this.program = new CommanderCommand();
        this.registry = CommandRegistry.getInstance();
        this.configure();
        this.registerCommands();
    }

    private configure(): void {
        this.program
            .name('devkit')
            .version('1.0.0', '-v, --version', 'Display the current version')
            .description(chalk.bold('DevKit CLI') + ' — A developer toolkit with useful utilities & API integrations');
    }

    private registerCommands(): void {
        const commands = [
            new GreetCommand(),
            new FileInfoCommand(),
            new TodoCommand(),
            new CalcCommand(),
            new PasswordCommand(),
            new SysInfoCommand(),
            new CountdownCommand(),
            new ConvertCommand(),
            new GitHubCommand(),
            new WeatherCommand(),
            new QuoteCommand(),
            new JokeCommand(),
        ];

        for (const cmd of commands) {
            this.registry.register(cmd);
            cmd.setup(this.program);
        }
    }

    run(argv: string[] = process.argv): void {
        if (argv.length <= 2) {
            this.showWelcome();
            this.program.outputHelp();
            return;
        }

        this.program.parse(argv);
    }

    private showWelcome(): void {
        console.log();
        console.log(chalk.bold.cyan('  ╔═══════════════════════════════╗'));
        console.log(chalk.bold.cyan('  ║') + chalk.bold('   🛠  DevKit CLI v1.0.0   ') + chalk.bold.cyan('    ║'));
        console.log(chalk.bold.cyan('  ╚═══════════════════════════════╝'));
        console.log();
    }
}
