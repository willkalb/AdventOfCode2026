import { Input } from './input.ts';

type Neighbors = [
    string | undefined,
    string | undefined,
    string | undefined,
    string | undefined
];

const [ rows, cols ] = [ Input.length, Input[0]!.length ];
const d: { [key: string]: number } = {
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13
}

const GetNeighbors = (x: number, y: number): Neighbors => {
    let n: Neighbors = [ [ 0, -1 ], [ 1, 0 ], [ 0, 1 ], [ -1, 0 ] ]
        .map(offset => [ offset[0]! + x, offset[1]! + y ])
        .map(([ x, y ]) => {
            if (x! < 0 || x! >= cols) return undefined;
            if (y! < 0 || y! >= rows) return undefined;
            return [ x, y ];
        })
        .map((c) => {
            if (c == undefined) return c;
            return Input[c[1]!]![c[0]!]!;
        }) as Neighbors;

    return n;
}

const Valid = (): boolean => {
    let traces: number = Input.flat().filter(t => t != '#').length;
    let v: Array<[ number, number ]> = [ [ 0, 0 ], [ 1, 0 ]];

    for (let i: number = 2; i < traces; i++) {
        let p: [ number, number ] = v.at(-2)!;
        let c: [ number, number ] = v.at(-1)!;
        let n: [ number, number ];

        switch (Input[c[1]]![c[0]]!) {
            case '|':
                if (p[1] < c[1]) { //going down                   
                    n = [ c[0], c[1] + 1]
                } else { //going up                   
                    n = [ c[0], c[1] - 1]
                }
                break;
            case '-':
                if (p[0] < c[0]) { //going right                   
                    n = [ c[0] + 1, c[1]]
                } else { //going left                   
                    n = [ c[0] - 1, c[1]]
                }
                break;
            case 'F':
                if (p[1] > c[1]) { //going right                   
                    n = [ c[0] + 1, c[1]]
                } else { //going down                   
                    n = [ c[0], c[1] + 1]
                }
                break;
            case '7':
                if (p[1] > c[1]) { //going left
                    n = [ c[0] - 1, c[1]];
                } else { //going down
                    n = [ c[0], c[1] + 1];
                }
                break;
            case 'J':
                if (p[1] < c[1]) { //going left                    
                    n = [ c[0] - 1, c[1]]
                } else { //going up                    
                    n = [ c[0], c[1] - 1]
                }
                break;
            case 'L':
                if (p[1] < c[1]) { //going right                    
                    n = [ c[0] + 1, c[1]]
                } else { //going up                    
                    n = [ c[0], c[1] - 1]
                }
                break;
            default: throw 'Unable to find next trace';
        }

        if (v.some(([ x, y ]) => x == n[0] && y == n[1])) {
            return false;
        }

        v.push(n);
    }

    return true;
}

const Solve = (perm: Array<[ number, number ]>, i: number = 0): boolean => {
    if (i >= rows * cols && !Input.flat().includes('.')) {
        return Valid();
    }

    let y: number = Math.floor(i / rows);
    let x: number = i % cols;

    if (perm.some(([ px, py ]) => px == x && py == y)) {
        return Solve(perm, i + 1)
    }

    let poss: Array<string> = [ '|', '-', 'J', 'F', '7', 'L' ];
    let neighbors: Neighbors = GetNeighbors(x, y);

    if (neighbors[0] == '-' || neighbors[0] == 'J' || neighbors[0] == 'L' || neighbors[0] == '#' || neighbors[0] == undefined) {
        poss = poss.filter(p => p != '|' && p != 'J' && p != 'L');
    } else if (neighbors[0] == '|' || neighbors[0] == '7' || neighbors[0] == 'F') {
        poss = poss.filter(p => p != '-' && p != '7' && p != 'F');
    }

    if (neighbors[1] == '|' || neighbors[1] == 'F' || neighbors[1] == 'L' || neighbors[1] == '#' || neighbors[1] == undefined) {
        poss = poss.filter(p => p != '-' && p != 'F' && p != 'L');
    } else if (neighbors[1] == '-' || neighbors[1] == '7' || neighbors[1] == 'J') {
        poss = poss.filter(p => p != '|' && p != '7' && p != 'J');
    }

    if (neighbors[2] == '-' || neighbors[2] == 'F' || neighbors[2] == '7' || neighbors[2] == '#' || neighbors[2] == undefined) {
        poss = poss.filter(p => p != '|' && p != 'F' && p != '7');
    } else if (neighbors[2] == '|' || neighbors[2] == 'J' || neighbors[2] == 'L') {
        poss = poss.filter(p => p != '-' && p != 'J' && p != 'L');
    }

    if (neighbors[3] == '|' || neighbors[3] == 'J' || neighbors[3] == '7' || neighbors[3] == '#' || neighbors[3] == undefined) {
        poss = poss.filter(p => p != '-' && p != 'J' && p != '7');
    } else if (neighbors[3] == '-' || neighbors[3] == 'F' || neighbors[3] == 'L') {
        poss = poss.filter(p => p != '|' && p != 'F' && p != 'L');
    }

    for (let p of poss) {
        Input[y]![x] = p;
        if (Solve(perm, i + 1)) {
            return true
        }
    }

    Input[y]![x] = '.';
    return false
}

const Q1 = (): number => {
    let found: boolean = true;

    while (found == true) {
        found = false;
        for (let y: number = 0; y < Input.length; y++) {
            for (let x: number = 0; x < Input[y]!.length; x++) {
                if (Input[y]![x]! != '.') continue;

                let neighbors: Neighbors = GetNeighbors(x, y);

                //filter out traces that don't route through current tile
                if ([ '#', '-', 'L', 'J' ].indexOf(neighbors[0]!) >= 0) neighbors[0] = undefined;
                if ([ '#', '|', 'L', 'F' ].indexOf(neighbors[1]!) >= 0) neighbors[1] = undefined;
                if ([ '#', '-', 'F', '7' ].indexOf(neighbors[2]!) >= 0) neighbors[2] = undefined;
                if ([ '#', '|', 'J', '7' ].indexOf(neighbors[3]!) >= 0) neighbors[3] = undefined;

                let connector: string | undefined = undefined;

                     if (neighbors[0] == 'F' && neighbors[1] == 'J') connector = 'L';
                else if (neighbors[0] == 'F' && neighbors[1] == '-') connector = 'L';
                else if (neighbors[0] == 'F' && neighbors[1] == '7') connector = 'L';

                else if (neighbors[0] == '|' && neighbors[1] == 'J') connector = 'L';
                else if (neighbors[0] == '|' && neighbors[1] == '-') connector = 'L';
                else if (neighbors[0] == '|' && neighbors[1] == '7') connector = 'L';

                else if (neighbors[0] == '7' && neighbors[1] == 'J') connector = 'L';
                else if (neighbors[0] == '7' && neighbors[1] == '-') connector = 'L';
                else if (neighbors[0] == '7' && neighbors[1] == '7') connector = 'L';

                else if (neighbors[0] == 'F' && neighbors[2] == 'J') connector = '|';
                else if (neighbors[0] == 'F' && neighbors[2] == '|') connector = '|';
                else if (neighbors[0] == 'F' && neighbors[2] == 'L') connector = '|';

                else if (neighbors[0] == '|' && neighbors[2] == 'J') connector = '|';
                else if (neighbors[0] == '|' && neighbors[2] == '|') connector = '|';
                else if (neighbors[0] == '|' && neighbors[2] == 'L') connector = '|';

                else if (neighbors[0] == '7' && neighbors[2] == 'J') connector = '|';
                else if (neighbors[0] == '7' && neighbors[2] == '|') connector = '|';
                else if (neighbors[0] == '7' && neighbors[2] == 'L') connector = '|';

                else if (neighbors[0] == 'F' && neighbors[3] == 'L') connector = 'J';
                else if (neighbors[0] == 'F' && neighbors[3] == '-') connector = 'J';
                else if (neighbors[0] == 'F' && neighbors[3] == 'F') connector = 'J';

                else if (neighbors[0] == '|' && neighbors[3] == 'L') connector = 'J';
                else if (neighbors[0] == '|' && neighbors[3] == '-') connector = 'J';
                else if (neighbors[0] == '|' && neighbors[3] == 'F') connector = 'J';

                else if (neighbors[0] == '7' && neighbors[3] == 'L') connector = 'J';
                else if (neighbors[0] == '7' && neighbors[3] == '-') connector = 'J';
                else if (neighbors[0] == '7' && neighbors[3] == 'F') connector = 'J';



                else if (neighbors[1] == 'J' && neighbors[2] == 'L') connector = 'F';
                else if (neighbors[1] == 'J' && neighbors[2] == '|') connector = 'F';
                else if (neighbors[1] == 'J' && neighbors[2] == 'J') connector = 'F';

                else if (neighbors[1] == '-' && neighbors[2] == 'L') connector = 'F';
                else if (neighbors[1] == '-' && neighbors[2] == '|') connector = 'F';
                else if (neighbors[1] == '-' && neighbors[2] == 'J') connector = 'F';

                else if (neighbors[1] == '7' && neighbors[2] == 'L') connector = 'F';
                else if (neighbors[1] == '7' && neighbors[2] == '|') connector = 'F';
                else if (neighbors[1] == '7' && neighbors[2] == 'J') connector = 'F';

                else if (neighbors[1] == 'J' && neighbors[3] == 'L') connector = '-';
                else if (neighbors[1] == 'J' && neighbors[3] == '-') connector = '-';
                else if (neighbors[1] == 'J' && neighbors[3] == 'F') connector = '-';

                else if (neighbors[1] == '-' && neighbors[3] == 'L') connector = '-';
                else if (neighbors[1] == '-' && neighbors[3] == '-') connector = '-';
                else if (neighbors[1] == '-' && neighbors[3] == 'F') connector = '-';

                else if (neighbors[1] == '7' && neighbors[3] == 'L') connector = '-';
                else if (neighbors[1] == '7' && neighbors[3] == '-') connector = '-';
                else if (neighbors[1] == '7' && neighbors[3] == 'F') connector = '-';



                else if (neighbors[2] == 'J' && neighbors[3] == 'L') connector = '7';
                else if (neighbors[2] == 'J' && neighbors[3] == '-') connector = '7';
                else if (neighbors[2] == 'J' && neighbors[3] == 'F') connector = '7';

                else if (neighbors[2] == '|' && neighbors[3] == 'L') connector = '7';
                else if (neighbors[2] == '|' && neighbors[3] == '-') connector = '7';
                else if (neighbors[2] == '|' && neighbors[3] == 'F') connector = '7';

                else if (neighbors[2] == 'L' && neighbors[3] == 'L') connector = '7';
                else if (neighbors[2] == 'L' && neighbors[3] == '-') connector = '7';
                else if (neighbors[2] == 'L' && neighbors[3] == 'F') connector = '7';

                if (connector != undefined) {
                    found = true;
                    Input[y]![x] = connector;
                    continue;
                }

                if (neighbors.filter(n => n == undefined).length != 2) continue;

                found = true;

                if (neighbors[0] != undefined && neighbors[1] != undefined) Input[y]![x] = 'L';
                if (neighbors[0] != undefined && neighbors[2] != undefined) Input[y]![x] = '|';
                if (neighbors[0] != undefined && neighbors[3] != undefined) Input[y]![x] = 'J';

                if (neighbors[1] != undefined && neighbors[2] != undefined) Input[y]![x] = 'F';
                if (neighbors[1] != undefined && neighbors[3] != undefined) Input[y]![x] = '-';

                if (neighbors[2] != undefined && neighbors[3] != undefined) Input[y]![x] = '7';
            }
        }
    }

    let sum: number = 0;
    for (let y: number = 0; y < Input.length; y++) {
        for (let x: number = 0; x < Input[y]!.length; x++) {
            if (Input[y]![x]! == '.' || Input[y]![x]! == '#') continue;
            sum += d[Input[y]![x]!]! * (1 + y + (x * 1000))
        }
    }

    return sum;
}

const Q2 = (): number => {
    let perm: Array<[ number, number ]> = [];
    for (let y: number = 0; y < Input.length; y++) {
        for (let x: number = 0; x < Input[y]!.length; x++) {
            if (Input[y]![x]! == '.') continue;
            perm.push([ x, y ]);
        }
    }

    if (Solve(perm)) {
        let sum: number = 0;
        for (let y: number = 0; y < Input.length; y++) {
            for (let x: number = 0; x < Input[y]!.length; x++) {
                if (Input[y]![x]! == '.' || Input[y]![x]! == '#') continue;
                sum += d[Input[y]![x]!]! * (1 + y + (x * 1000))
            }
        }

        return sum;
    }

    console.log(Input)

    return -1;
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
