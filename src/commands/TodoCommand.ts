import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { Command } from '../core/Command';
import { Validator } from '../core/Validator';

interface TodoItem {
    id: number;
    text: string;
    done: boolean;
    createdAt: string;
}

export class TodoCommand extends Command {
    private todosPath: string;

    constructor() {
        super('todo', 'Manage your todo list (add, list, done, remove)');
        this.todosPath = path.join(process.cwd(), 'todos.json');
    }

    setup(program: CommanderCommand): void {
        const cmd = program
            .command('todo')
            .description(this.description);

        cmd
            .command('add <task>')
            .description('Add a new todo item')
            .action((task: string) => this.addTodo(task));

        cmd
            .command('list')
            .alias('ls')
            .description('List all todos')
            .action(() => this.listTodos());

        cmd
            .command('done <id>')
            .description('Mark a todo as complete')
            .action((id: string) => this.markDone(id));

        cmd
            .command('remove <id>')
            .alias('rm')
            .description('Remove a todo by ID')
            .action((id: string) => this.removeTodo(id));
    }

    async execute(): Promise<void> { }

    private loadTodos(): TodoItem[] {
        if (!fs.existsSync(this.todosPath)) {
            return [];
        }
        const raw = fs.readFileSync(this.todosPath, 'utf-8');
        return JSON.parse(raw);
    }

    private saveTodos(todos: TodoItem[]): void {
        fs.writeFileSync(this.todosPath, JSON.stringify(todos, null, 2));
    }

    private addTodo(task: string): void {
        task = Validator.isNonEmpty(task, 'Task');
        const todos = this.loadTodos();
        const nextId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;

        todos.push({
            id: nextId,
            text: task,
            done: false,
            createdAt: new Date().toISOString()
        });

        this.saveTodos(todos);
        console.log(chalk.green(`✓ Added todo #${nextId}: "${task}"`));
    }

    private listTodos(): void {
        const todos = this.loadTodos();

        if (todos.length === 0) {
            console.log(chalk.yellow('No todos yet. Add one with: devkit todo add "your task"'));
            return;
        }

        console.log(chalk.bold.cyan('\n📋 Your Todos\n'));

        for (const todo of todos) {
            const status = todo.done
                ? chalk.green('✓')
                : chalk.gray('○');
            const text = todo.done
                ? chalk.strikethrough.gray(todo.text)
                : chalk.white(todo.text);
            console.log(`  ${status} ${chalk.dim(`#${todo.id}`)} ${text}`);
        }
        console.log();
    }

    private markDone(idStr: string): void {
        const id = Validator.isPositiveNumber(idStr, 'Todo ID');
        const todos = this.loadTodos();
        const todo = todos.find(t => t.id === id);

        if (!todo) {
            console.log(chalk.red(`✗ No todo found with ID ${id}`));
            return;
        }

        todo.done = true;
        this.saveTodos(todos);
        console.log(chalk.green(`✓ Marked todo #${id} as done`));
    }

    private removeTodo(idStr: string): void {
        const id = Validator.isPositiveNumber(idStr, 'Todo ID');
        const todos = this.loadTodos();
        const index = todos.findIndex(t => t.id === id);

        if (index === -1) {
            console.log(chalk.red(`✗ No todo found with ID ${id}`));
            return;
        }

        const removed = todos.splice(index, 1)[0];
        this.saveTodos(todos);
        console.log(chalk.green(`✓ Removed todo: "${removed.text}"`));
    }
}
