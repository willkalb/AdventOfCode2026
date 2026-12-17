import { Input } from './input.ts';

type Coord = [ number, number ];
type Region = Array<Array<string>>;
type Regions = Array<Region>;
type PriorityQueue = Array<[ Coord, number ]>;
type PriorityQueue2 = Array<[ Array<Coord>, number ]>;

const offsets: [ Coord, Coord, Coord, Coord ] = [ [ 0, -1 ], [ 1, 0 ], [ 0, 1 ], [ -1, 0 ] ];

const BuildRegions = (): Regions => {
    let regions: Regions = [];

    let curr_region: Region = [];
    for (let line of Input) {
        if (line == '') {
            regions.push(curr_region);
            curr_region = [];
            continue;
        }

        curr_region.push(line.split(''));
    }

    regions.push(curr_region);

    return regions;
}

const Q1 = (regions: Regions): number => {
    let total: number = 1;

    for (let r of regions) {
        let r_total: number = 0;

        let bot_coords: Array<Coord> = [];
        let shelter_coords: Array<Coord> = [];
        let cost_from_start: { [key: string]: number } = {};
        let visited: { [key: string]: boolean } = {};
        let prev: { [key: string]: Coord } = {};
        for (let y = 0; y < r.length; y++) {
            for (let x = 0; x < r[y]!.length; x++) {
                if (r[y]![x] == '@') bot_coords.push([ x, y ]);
                if (r[y]![x] == 'S') shelter_coords.push([ x, y ]);
                cost_from_start[`${x},${y}`] = Infinity;
                visited[`${x},${y}`] = false;
            }
        }

        for (let bot of bot_coords) {
            const c_key: string = `${bot[0]},${bot[1]}`;
            cost_from_start[c_key] = 0;
            let queue: PriorityQueue = [ [ bot, cost_from_start[c_key]! ] ];

            let curr_coord: Coord;
            let curr_cost: number;

            let max_cost: number = cost_from_start[c_key]!;

            while (queue.length > 0) {
                [ curr_coord, curr_cost ] = queue.pop()!;

                if (curr_cost > max_cost) {
                    max_cost = curr_cost;
                }

                if (shelter_coords.some(([ x, y ]) => curr_coord[0] == x && curr_coord[1] == y)) break;

                let neighbors: Array<[ Coord, number ]> = offsets.map(c => [ [ curr_coord[0] + c[0], curr_coord[1] + c[1] ], 1 ]);

                for (let [ n, cost ] of neighbors) {
                    if (n == undefined) continue;
                    if (r[n[1]]![n[0]] == '#') continue;
                    if (cost == undefined) continue;

                    const n_key: string = `${n[0]},${n[1]}`;

                    if (visited[n_key] == true) continue;

                    visited[n_key] = true;
                    let cost_to_neighbor: number = curr_cost + cost;

                    if (cost_to_neighbor > cost_from_start[n_key]!) continue;

                    cost_from_start[n_key] = cost_to_neighbor;
                    prev[n_key] = curr_coord;

                    queue.unshift([ n, cost_to_neighbor ]);
                }
            }

            r_total += max_cost;
        }

        total *= r_total;
    }

    return total;
}

const Q2 = (regions: Regions): number => {
    let total: number = 1;

    for (let r of regions) {
        let r_total: number = 0;

        let bot_coords: Array<Coord> = [];
        let shelter_coords: Array<Coord> = [];
        let cost_from_start: { [key: string]: number } = {};
        for (let y = 0; y < r.length; y++) {
            for (let x = 0; x < r[y]!.length; x++) {
                if (r[y]![x] == '@') bot_coords.push([ x, y ]);
                if (r[y]![x] == 'S') shelter_coords.push([ x, y ]);
            }
        }

        let visited: { [key: string]: boolean } = {};
        let prev: { [key: string]: string } = {};

        let c_key: string = bot_coords.map(([ x, y ]) => `${x},${y}`).join('-');
        cost_from_start[c_key] = 0;
        let queue: PriorityQueue2 = [ [ bot_coords, cost_from_start[c_key]! ] ];

        let curr_coords: Array<Coord>;
        let curr_cost: number;

        let max_cost: number = cost_from_start[c_key]!;

        while (queue.length > 0) {
            [ curr_coords, curr_cost ] = queue.pop()!;

            if (curr_cost > max_cost) {
                max_cost = curr_cost;
            }

            c_key = curr_coords.map(([ x, y ]) => `${x},${y}`).join('-');

            if (curr_coords.every(([ x, y ]) => shelter_coords.some(s => s[0] == x && s[1] == y))) break;

            let neighbors: Array<[ Coord, Coord, Coord, Coord ]> = curr_coords.map(c => {
                let ns = offsets.map((o) => {
                    let n: Coord = [ c[0] + o[0], c[1] + o[1] ];
                    
                    if (r[n[1]]![n[0]] == '#') n = c;

                    return n;
                }) as [ Coord, Coord, Coord, Coord ];

                return ns;
            });

            let n_coords: [ Array<Coord>, Array<Coord>, Array<Coord>, Array<Coord> ] = [
                neighbors.map(ns => ns[0]),
                neighbors.map(ns => ns[1]),
                neighbors.map(ns => ns[2]),
                neighbors.map(ns => ns[3])
            ].filter(ns => ns.some(([ x, y ]) => r[y]![x] != '#')) as [ Array<Coord>, Array<Coord>, Array<Coord>, Array<Coord> ];

            for (let n_coord of n_coords) {
                const key: string = n_coord.map(([ x, y ]) => `${x},${y}`).join('-');
                if (visited[key] == true) continue;
                visited[key] = true;

                let cost_to_neighbor: number = curr_cost + 1;
                if (cost_to_neighbor > (cost_from_start[key] ?? Infinity)) continue;

                cost_from_start[key] = cost_to_neighbor;
                prev[key] = c_key;

                queue.unshift([ n_coord, cost_to_neighbor ]);
            }
        }
        
        r_total = max_cost;
        total *= r_total;
    }

    return total;
}

const Exec = (): void => {
    const regions: Regions = BuildRegions();

    console.log(Q1(regions));
    console.log(Q2(regions));
}

export { Exec }
