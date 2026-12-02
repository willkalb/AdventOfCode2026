const { Input } = await import('./input.ts');
const waypoints: Array<string> = 'roygbv'.split('');

const CalcDist = (program: string | string[]): number => {
    let i_waypoint: number = 0;
    let distance: number = 0;

    for (let point of program) {
        if (waypoints[i_waypoint] == point) {
            distance += waypoints.length;
            continue;
        }
        while (waypoints[i_waypoint] != point) {
            i_waypoint = (i_waypoint + 1) % waypoints.length;
            distance++;
        }
    }

    return distance;
}

const Q1 = (): number => {
    return CalcDist(Input);
}

const Q2 = (): number => {
    let new_program: Array<string> = [];

    for (let max_dist of 'rvbgyo'.split('')) {
        for (let point of Input) {
            if (max_dist == point) {
                new_program.push(point);
            }
        }
    }

    return CalcDist(new_program);
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
