import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { Command } from '../core/Command';
import { Validator } from '../core/Validator';
import Table from 'cli-table3';

export class FileInfoCommand extends Command {
    constructor() {
        super('fileinfo', 'Display detailed information about a file');
    }

    setup(program: CommanderCommand): void {
        program
            .command('fileinfo <filepath>')
            .alias('fi')
            .description(this.description)
            .action((filepath: string) => this.execute(filepath));
    }

    async execute(filepath: string): Promise<void> {
        filepath = Validator.isValidPath(filepath);

        const resolved = path.resolve(filepath);

        if (!fs.existsSync(resolved)) {
            console.log(chalk.red(`✗ File not found: ${resolved}`));
            return;
        }

        const stats = fs.statSync(resolved);
        const ext = path.extname(resolved) || 'none';

        const table = new Table({
            head: [chalk.cyan('Property'), chalk.cyan('Value')],
        });

        table.push(
            ['Name', path.basename(resolved)],
            ['Path', resolved],
            ['Extension', ext],
            ['Size', this.formatSize(stats.size)],
            ['Type', stats.isDirectory() ? 'Directory' : 'File'],
            ['Created', stats.birthtime.toLocaleString()],
            ['Modified', stats.mtime.toLocaleString()],
            ['Permissions', this.getPermissions(stats.mode)]
        );

        console.log(chalk.bold.yellow(`\n📄 File Information\n`));
        console.log(table.toString());
    }

    private formatSize(bytes: number): string {
        const units = ['B', 'KB', 'MB', 'GB'];
        let size = bytes;
        let unitIndex = 0;
        while (size >= 1024 && unitIndex < units.length - 1) {
            size /= 1024;
            unitIndex++;
        }
        return `${size.toFixed(2)} ${units[unitIndex]}`;
    }

    private getPermissions(mode: number): string {
        return (mode & 0o777).toString(8);
    }
}
