import { Input } from './input.ts';

type Coord = [ number, number ];

type Instr_At = [ 'at', Coord ];
type Instr_Offset = [ 'offset', Coord, string ];
type Instr_Between = [ 'between', Coord | string, Coord | string ];
type Instr = Instr_At | Instr_Offset | Instr_Between;

let d: {[key: string]: Coord} = {};

const GetCoord = (instructions: {[key: string]: Array<Instr>}, key: string): Coord => {
    if (key in d) return d[key]!;

    let instrs = instructions[key];
    if (instrs == undefined) throw `instructions key undefined: ${key}`;

    for (let instr of instrs) {
        if (instr[0] == 'between') {
            let c1 = instr[1];
            let c2 = instr[2];

            if (typeof c1 == 'string') {
                c1 = GetCoord(instructions, c1);
            }
            if (typeof c2 == 'string') {
                c2 = GetCoord(instructions, c2);
            }

            let [ x1, y1 ] = c1;
            let [ x2, y2 ] = c2;

            let c: Coord = [(x1 + x2) / 2, (y1 + y2) / 2];
            d[key] = c;
            return c;
        }

        if (instr[0] == 'offset') {
            let c1 = instr[1];
            let c2 = GetCoord(instructions, instr[2]);

            let c: Coord = [ c1[0] + c2[0], c1[1] + c2[1] ];
            d[key] = c
            return c;
        }

        if (instr[0] = 'at') {
            let c: Coord = instr[1];
            d[key] = c;
            return c;
        }

        throw `Unrecognized instruction: ${instr[0]}`;
    }

    throw 'no mas instrs';
}

const Q1 = (instructions: {[key: string]: Array<Instr>}): Coord => {
    return GetCoord(instructions, 'SHOVEL');
}

const Q2 = (instructions: {[key: string]: Array<Instr>}): Coord => {
    return GetCoord(instructions, 'X');
}

const Exec = (): void => {
    const instructions: {[key: string]: Array<Instr>} = {};
    let mapped: Array<[string, Instr]> = Input.map((l) => {
            let a = l.split(' ');
            if (l.includes('at')) {
                return [ a[0]!, [ 'at', [ ...a[3]!.split(',').map(s => Number.parseInt(s)) ] as Coord ] ]
            }

            if (l.includes('from')) {
                return [ a[0]!, [ 'offset', [ ...a[2]!.split(',').map(s => Number.parseInt(s)) ] as Coord, a[4]! ] ]
            }

            if (l.includes('between')) {
                return [ a[0]!, [ 'between', a[3]!, a[5]! ] ]
            }

            throw 'Unhandled instruction map';
    });

    for (let mapped_instr of mapped) {
        const key = mapped_instr[0];
        if (key in instructions) {
            instructions[key]!.push(mapped_instr[1]);
            continue;
        }

        instructions[key] = [ mapped_instr[1] ];
    }

    console.log(Q1(instructions));
    //console.log(Q2(instructions));
}

export { Exec }
