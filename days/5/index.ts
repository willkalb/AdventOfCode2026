import { Input } from './input.ts';

const Parse = (time: number): Array<number> => {
    let times: Array<number> = [];
    let next_time: number = time;
    for (let button of Input) {
        if (button.includes('/')) {
            next_time = Math.floor(time / Number.parseInt(button[2]!));
        } else if (button.includes('*')) {
            next_time = time * Number.parseInt(button[2]!);
        } else if (button.includes('oct')) {
            next_time = Number.parseInt(time.toString(8));
        } else if (button.includes('bksp')) {
            next_time = Math.floor(time / 10);
        } else if (button.includes('->')) {
            next_time = Number.parseInt(time.toString().replaceAll(button[1]!, button[4]!));
        } else {
            next_time = (time * 10) + Number.parseInt(button[1]!)
        }

        if (next_time > 9999) {
            next_time = time;
        }

        times.push(next_time);
    }

    return times;
}

const GetTimes = (max_button_presses: number = Infinity): Array<number> => {
    let times: Array<number | undefined> = [0];
    let i: number = 0;

    while (true) {
        if (i >= max_button_presses) break;

        let added = false;
        for (let t of [...times]) {
            if (t == undefined) continue;

            let newtimes = Parse(t);
            for (let nt of newtimes) {
                if (times[nt] != undefined) continue;
                times[nt] = nt;
                added = true;
            }
        }

        if (!added) {
            break;
        }
        i++;
    }

    return times.filter(t => t != undefined);
}

const Q1 = (): number => {
    return GetTimes(3).reduce((p: number, c: number) => p + c);
}

const Q2 = (): number => {
    return GetTimes().reduce((p: number, c: number) => p + c);
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
