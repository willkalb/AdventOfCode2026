import { Input } from './input.ts';

const BuildSpecs = (): Array<Array<number>> => {
    let specs: Array<Array<number>> = [];
    for (let line of Input) {
        let [source, dest] = line.split('-') as [string, string];
        if (source == undefined) continue;
        let n_source: number = Number.parseInt(source);
        if (dest == undefined) continue;
        let a_dest: Array<number> = dest.split(',').map(s => Number.parseInt(s));
        if (specs[n_source] == undefined) {
            specs[n_source] = a_dest;
            continue;
        }
        
        a_dest.forEach(n => specs[n_source]!.push(n));    
    }

    for (let [i, v] of specs.entries()) {
        if (v == undefined) continue;
        for (let d_i of v) {
            if (specs[d_i] == undefined) {
                specs[d_i] = [i];
                continue;
            }
            if (specs[d_i].includes(i)) continue;
            specs[d_i].push(i);
        }
    }

    return specs;
}

const GetTouches = (gs: Array<Array<number> | undefined>, neighbors: Array<number>, max: number, current: number = 0, res: Set<number> = new Set(), vis: Set<string> = new Set()) => {
    for (let n of neighbors) {
        if (vis.has(`${n}-${current}`)) continue;
        vis.add(`${n}-${current}`);
        if (current == max - 1) {
            res.add(n);
            continue;
        }
        GetTouches(gs, gs[n]!, max, current + 1, res, vis);
    }

    if (current == 0) {
        return res;
    }
}

const Q1 = (gs: Array<Array<number>>): number => {
    /*
    To reach the center from the corner, the number of steps is equal to the width of the square - 1.
    In the example, the square is 3 wide, so to reach the center from the corner, it takes 2 steps.

    For each corner, pathfind all the numbers you can reach with the given steps.
    The number that appears in each Set is the center.
    */

    let d: number = Math.sqrt(gs.filter(v => v != undefined).length);
    let corners: Array<Array<number>> = gs.filter(v => v != undefined && v.length == 2) as Array<Array<number>>;
    let touches = corners.map(c => GetTouches(gs, c, d - 1)) as Array<Set<number>>;

    const center: number | undefined = [... touches.reduce((p, c) => c.intersection(p))][0];
    if (center == undefined) throw 'No interestion between all corner neighbors';

    return center;
}

const Q2 = (gs: Array<Array<number>>): string => {
    const d: number = Math.sqrt(gs.filter(v => v != undefined).length);

    let cl: Array<number> = gs.filter(v => v != undefined && v.length == 2)[0] as Array<number>;
    let clspec: [number, Array<number>] = [gs.indexOf(cl), cl];

    let used = [clspec[0]];

    let grid: Array<Array<number>> = [];
    for (let y = 0; y < d; y++) {
        grid[y] = [];
        if (y > 0) clspec = [grid[y - 1]![0]!, gs[grid[y - 1]![0]!]!]

        for (let x = 0; x < d; x++) {
            if (y == 0 && x == 0) {
                grid[y]![x] = clspec[0];
                continue;
            }

            let neighbors: number = 4;
            if (y == 0 || y == d - 1) neighbors--;
            if (x == 0 || x == d - 1) neighbors--;

            let next_cl: Array<number> = gs.filter((v, i) => {
                if (v == undefined) return false;
                if (!clspec[1].includes(i)) return false;
                if (y > 0 && !gs[grid[y - 1]![x]!]!.includes(i)) return false;
                if (used.includes(i)) return false;
                if (v.length != neighbors) return false;
                return true
            })[0] as Array<number>;

            let next_clspec: [number, Array<number>] = [gs.indexOf(next_cl), next_cl];
            grid[y]![x] = next_clspec[0];
            used.push(next_clspec[0]);
            clspec = next_clspec;
        }
    }

    /*
    let one: [number, number] = [-1, -1];
    let two: [number, number] = [-1, -1];
    let thr: [number, number] = [-1, -1];
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y]!.length; x++) {
            if (grid[y]![x] == 1) one = [x, y]
            if (grid[y]![x] == 2) two = [x, y]
            if (grid[y]![x] == 3) thr = [x, y]
        }
    }

    use pen and paper to see how 1, 2, and 3 coords line up with where they need to be
    console.log(one, two, thr)
    determined I need a rotate clockwise, and translate x, y by 19, 26
    */
    
    const target: number = 2026;
    let target_coords: [number, number] = [-1, -1];
    finalfor: for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y]!.length; x++) {
            if (grid[y]![x] == target) {
                target_coords = [x, y];
                break finalfor;
            }
        }
    }

    //rotate (translate to account for rotation around axis)
    target_coords = [(-target_coords[1] + d), target_coords[0]];
    //translate
    target_coords = [target_coords[0] + 19, target_coords[1] + 26];

    return target_coords.join(',');
}

const Exec = (): void => {
    let grid_specs: Array<Array<number>> = BuildSpecs();

    console.log(Q1(grid_specs));
    console.log(Q2(grid_specs));
}

export { Exec }
