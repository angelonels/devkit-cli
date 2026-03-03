import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import * as os from 'os';
import Table from 'cli-table3';
import { Command } from '../core/Command';

export class SysInfoCommand extends Command {
    constructor() {
        super('sysinfo', 'Show system information');
    }

    setup(program: CommanderCommand): void {
        program
            .command('sysinfo')
            .alias('sys')
            .description(this.description)
            .option('--raw', 'Output raw JSON instead of table')
            .action((options: any) => this.execute(options));
    }

    async execute(options: any): Promise<void> {
        const info = {
            'OS': `${os.type()} ${os.release()}`,
            'Platform': os.platform(),
            'Architecture': os.arch(),
            'Hostname': os.hostname(),
            'CPU': os.cpus()[0]?.model || 'Unknown',
            'CPU Cores': os.cpus().length.toString(),
            'Total Memory': this.formatBytes(os.totalmem()),
            'Free Memory': this.formatBytes(os.freemem()),
            'Memory Usage': `${((1 - os.freemem() / os.totalmem()) * 100).toFixed(1)}%`,
            'Uptime': this.formatUptime(os.uptime()),
            'Home Dir': os.homedir(),
            'Node Version': process.version,
        };

        if (options.raw) {
            console.log(JSON.stringify(info, null, 2));
            return;
        }

        const table = new Table({
            head: [chalk.cyan('Property'), chalk.cyan('Value')],
        });

        for (const [key, val] of Object.entries(info)) {
            table.push([key, val]);
        }

        console.log(chalk.bold.yellow(`\n💻 System Information\n`));
        console.log(table.toString());
    }

    private formatBytes(bytes: number): string {
        const gb = bytes / (1024 * 1024 * 1024);
        return `${gb.toFixed(2)} GB`;
    }

    private formatUptime(seconds: number): string {
        const days = Math.floor(seconds / 86400);
        const hrs = Math.floor((seconds % 86400) / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const parts: string[] = [];
        if (days > 0) parts.push(`${days}d`);
        if (hrs > 0) parts.push(`${hrs}h`);
        parts.push(`${mins}m`);
        return parts.join(' ');
    }
}
