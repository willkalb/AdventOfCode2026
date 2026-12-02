type Day1_Entries = [
    [number, number],
    [number, number],
    [number, number],
    ...Array<[number, number]>
];

const { Input } = await import('./input.ts');

const d: {[key: number]: number} = {};
for (const n of Input) {
    d[n] = (d[n] ?? 0) + 1;
}

const Q1 = (): number => {
    const aa: Day1_Entries = Object.entries(d) as unknown as Day1_Entries;
    aa.sort((a, b) => {
        return b[1] - a[1];
    });
    
    const [[a], [b], [c]] = aa;
    return a * b * c;
}

const Q2 = (): number => {
    const aa: Day1_Entries = Object.entries(d) as unknown as Day1_Entries;
    aa.sort((a, b) => {
        return a[1] - b[1];
    });
    
    const [[a], [b], [c]] = aa;
    return a * b * c;
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
