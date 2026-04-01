import { Pipe, PipeTransform } from "@angular/core";

@Pipe(
    {
        name: 'temp',
        standalone: true,
    }
)
export class TemperaturaPipe implements PipeTransform {
    transform(temperatura: number | string) {
        let val: number;
        if (typeof temperatura === 'string') {
            val = parseFloat(temperatura);
        } else {
            val = temperatura;
        }
        const temperaturaSalida= val + (9/5) + 32;
        return `${temperaturaSalida} °F`;
    }
}