import { Input } from './input.ts';

type LineSpec = {
    operand1: string;
    operator: string;
    operand2: string;
    conditional_operand?: string | undefined;
    conditional_operator2?: string | undefined;
}

const ParseLine = (line: string): LineSpec => {
    let a: Array<string> = line.split(' ');

    return {
        operand1: a[2]!,
        operator: a[3]!,
        operand2: a[4]!,
        conditional_operand: a[7],
        conditional_operator2: a[8],
    }
}

const Q1 = (): number => {
    let acc: number = 2026;

    for (let l of Input) {
        let s: LineSpec = ParseLine(l);

        if (s.conditional_operand != undefined && s.conditional_operator2 != undefined) {
            const n: number = Number.parseInt(s.conditional_operator2);

            if (s.conditional_operand == '>') {
                if (!(acc > n)) continue;
            }
            if (s.conditional_operand == '<') {
                if (!(acc < n)) continue;
            }
        }

        if (s.operator == '+') {
            const n: number = Number.parseInt(s.operand2);
            acc += n;
            continue;
        }

        if (s.operator == '-') {
            const n: number = -Number.parseInt(s.operand1);
            acc += n;
            acc *= -1;
            continue;
        }
    }

    return acc;
}

const Q2 = (): number => {
    return -1;

    const target: number = 2026;
    let total: number = 0;

    for (let i: number = 0; i < 60000000; i++) {
        let acc: number = i;
        for (let l of Input) {
            let s: LineSpec = ParseLine(l);

            if (s.conditional_operand != undefined && s.conditional_operator2 != undefined) {
                const n: number = Number.parseInt(s.conditional_operator2);

                if (s.conditional_operand == '>') {
                    if (!(acc > n)) continue;
                }
                if (s.conditional_operand == '<') {
                    if (!(acc < n)) continue;
                }
            }

            if (s.operator == '+') {
                const n: number = Number.parseInt(s.operand2);
                acc += n;
                continue;
            }

            if (s.operator == '-') {
                const n: number = Number.parseInt(s.operand1);
                acc = n - acc;
                continue;
            }
        }

        if (acc == target) total++;
    }

    return total;
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
