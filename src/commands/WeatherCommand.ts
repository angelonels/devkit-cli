import { Command as CommanderCommand } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { Command } from '../core/Command';
import { ApiClient } from '../core/ApiClient';
import { Validator } from '../core/Validator';

interface WeatherData {
    current_condition: Array<{
        temp_C: string;
        temp_F: string;
        humidity: string;
        weatherDesc: Array<{ value: string }>;
        windspeedKmph: string;
        winddir16Point: string;
        FeelsLikeC: string;
        visibility: string;
        uvIndex: string;
    }>;
    nearest_area: Array<{
        areaName: Array<{ value: string }>;
        country: Array<{ value: string }>;
        region: Array<{ value: string }>;
    }>;
}

export class WeatherCommand extends Command {
    private api: ApiClient;

    constructor() {
        super('weather', 'Get current weather for a city');
        this.api = new ApiClient('https://wttr.in');
    }

    setup(program: CommanderCommand): void {
        program
            .command('weather <city>')
            .alias('w')
            .description(this.description)
            .action((city: string) => this.execute(city));
    }

    async execute(city: string): Promise<void> {
        city = Validator.isNonEmpty(city, 'City name');

        const spinner = ora(`Checking weather in ${city}...`).start();

        try {
            const data = await this.api.get<WeatherData>(`/${encodeURIComponent(city)}?format=j1`);
            spinner.stop();

            const current = data.current_condition[0];
            const area = data.nearest_area[0];
            const location = `${area.areaName[0].value}, ${area.country[0].value}`;

            console.log(chalk.bold.yellow(`\n🌤  Weather in ${location}\n`));
            console.log(`  ${chalk.bold('Temperature:')}  ${chalk.green(current.temp_C + '°C')} / ${chalk.green(current.temp_F + '°F')}`);
            console.log(`  ${chalk.bold('Feels Like:')}   ${current.FeelsLikeC}°C`);
            console.log(`  ${chalk.bold('Condition:')}    ${current.weatherDesc[0].value}`);
            console.log(`  ${chalk.bold('Humidity:')}     ${current.humidity}%`);
            console.log(`  ${chalk.bold('Wind:')}         ${current.windspeedKmph} km/h ${current.winddir16Point}`);
            console.log(`  ${chalk.bold('Visibility:')}   ${current.visibility} km`);
            console.log(`  ${chalk.bold('UV Index:')}     ${current.uvIndex}`);
            console.log();
        } catch (err: any) {
            spinner.fail('Failed to fetch weather data');
            console.log(err.message);
        }
    }
}
