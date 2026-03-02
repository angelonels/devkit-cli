import { Command as CommanderCommand } from 'commander';

export abstract class Command {
    name: string;
    description: string;
    aliases: string[];

    constructor(name: string, description: string, aliases: string[] = []) {
        this.name = name;
        this.description = description;
        this.aliases = aliases;
    }

    abstract setup(program: CommanderCommand): void;
    abstract execute(...args: any[]): Promise<void> | void;
}
