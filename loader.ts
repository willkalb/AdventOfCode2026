import * as Day1 from './days/1/index.ts';
import * as Day2 from './days/2/index.ts';
import * as Day3 from './days/3/index.ts';
import * as Day4 from './days/4/index.ts';
import * as Day5 from './days/5/index.ts';
import * as Day6 from './days/6/index.ts';
import * as Day7 from './days/7/index.ts';
import * as Day8 from './days/8/index.ts';
import * as Day9 from './days/9/index.ts';
import * as Day10 from './days/10/index.ts';
import * as Day11 from './days/11/index.ts';
import * as Day12 from './days/12/index.ts';

const day: string = process.env.DAY ?? '';
const n_day: number = Number.parseInt(day);
const Exec = () => {
    switch (n_day) {
        case 1: return Day1.Exec();
        case 2: return Day2.Exec();
        case 3: return Day3.Exec();
        case 4: return Day4.Exec();
        case 5: return Day5.Exec();
        case 6: return Day6.Exec();
        case 7: return Day7.Exec();
        case 8: return Day8.Exec();
        case 9: return Day9.Exec();
        case 10: return Day10.Exec();
        case 11: return Day11.Exec();
        case 12: return Day12.Exec();
        default: return (() => { throw `Invalid day selected ${day}.`})();
    }
}

export { Exec as default, Day1, Day2, Day3, Day4, Day5, Day6, Day7, Day8, Day9, Day10, Day11, Day12 }
