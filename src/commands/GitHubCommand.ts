import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import Table from 'cli-table3';
import { Command } from '../core/Command';
import { ApiClient } from '../core/ApiClient';
import { Validator } from '../core/Validator';

interface GitHubUser {
    login: string;
    name: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
    html_url: string;
    location: string | null;
    company: string | null;
    blog: string | null;
}

export class GitHubCommand extends Command {
    private api: ApiClient;

    constructor() {
        super('github', 'Fetch GitHub user profile information');
        this.api = new ApiClient('https://api.github.com');
    }

    setup(program: CommanderCommand): void {
        program
            .command('github <username>')
            .alias('gh')
            .description(this.description)
            .action((username: string) => this.execute(username));
    }

    async execute(username: string): Promise<void> {
        username = Validator.isNonEmpty(username, 'Username');

        const spinner = ora(`Fetching profile for ${username}...`).start();

        try {
            const user = await this.api.get<GitHubUser>(`/users/${username}`);
            spinner.stop();

            const table = new Table({
                head: [chalk.cyan('Field'), chalk.cyan('Info')],
            });

            table.push(
                ['Username', chalk.bold(user.login)],
                ['Name', user.name || chalk.dim('Not set')],
                ['Bio', user.bio || chalk.dim('No bio')],
                ['Location', user.location || chalk.dim('Unknown')],
                ['Company', user.company || chalk.dim('None')],
                ['Public Repos', chalk.green(user.public_repos.toString())],
                ['Followers', chalk.yellow(user.followers.toString())],
                ['Following', user.following.toString()],
                ['Joined', new Date(user.created_at).toLocaleDateString()],
                ['Profile', chalk.blue(user.html_url)],
            );

            if (user.blog) {
                table.push(['Blog', chalk.blue(user.blog)]);
            }

            console.log(chalk.bold.yellow(`\n🐙 GitHub Profile\n`));
            console.log(table.toString());
        } catch (err: any) {
            spinner.fail('Failed to fetch GitHub profile');
            console.log(err.message);
        }
    }
}
