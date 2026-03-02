import { Command } from './Command';

export class CommandRegistry {
    private commands: Map<string, Command>;
    private static instance: CommandRegistry;

    private constructor() {
        this.commands = new Map();
    }

    static getInstance(): CommandRegistry {
        if (!CommandRegistry.instance) {
            CommandRegistry.instance = new CommandRegistry();
        }
        return CommandRegistry.instance;
    }

    register(command: Command): void {
        this.commands.set(command.name, command);
    }

    get(name: string): Command | undefined {
        return this.commands.get(name);
    }

    getAll(): Command[] {
        return Array.from(this.commands.values());
    }
}
