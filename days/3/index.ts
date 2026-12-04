type Point = [number, number];
type SquarePoints = [
    Point,
    Point,
    Point,
    Point
];

const { Input } = await import('./input.ts');

const GetPoints = (tl: Point, rise: number, run: number): SquarePoints => {
    return [
        tl,
        [tl[0] + rise, tl[1] + run],
        [tl[0] + run, tl[1] - rise],
        [tl[0] + rise + run, tl[1] + run - rise],
    ]
}

const Q1 = (): number => {
    let squares: number = 0;

    for (let ir = 0; ir < Input.length; ir++) {
        for (let ic = 0; ic < Input[ir]!.length; ic++) {
            if (Input[ir]![ic] == '.') continue;

            for (let run: number = 1; ic + run < Input[ir]!.length; run++) {
                const sp: SquarePoints = GetPoints([ir, ic], 0, run);
                const found: boolean = sp.every(([r, c]) => {
                    if (r >= Input.length) return false;
                    return Input[r]![c] == '#';
                });
                if (found) squares++;
            }
        }
    }

    return squares;
}

const Q2 = (): number => {
    let squares: number = 0;

    for (let ir = 0; ir < Input.length; ir++) {
        for (let ic = 0; ic < Input[ir]!.length; ic++) {
            if (Input[ir]![ic] == '.') continue;

            for (let run: number = 1; ic + run < Input[ir]!.length; run++) {
                for (let rise: number = 0; ir + rise < Input.length; rise++) {
                    const sp: SquarePoints = GetPoints([ir, ic], rise, run);
                    const found: boolean = sp.every(([r, c]) => {
                        if (r >= Input.length) return false;
                        if (c < 0) return false;
                        return Input[r]![c] == '#';
                    });
                    if (found) squares++;
                }
            }
        }
    }

    return squares;
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
