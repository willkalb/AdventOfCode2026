import { Input } from './input.ts';
type Spec = {
    seed: string;
    start: number;
    length: number;
    step: number;
}

const Q1 = (): string => {
    const spec: Spec  = {
        seed: Input[0]!.split(' ')[1]!,
        start: Number.parseInt(Input[1]!.split(' ')[2]!),
        length: Number.parseInt(Input[2]!.split(' ')[2]!),
        step: 0
    };

    let pass_steps: Array<string> = [ spec.seed ];

    while (pass_steps.join('').length < spec.start + spec.length) {
        spec.step++;

        let pass: string = pass_steps.join('');

        let next_step: string = pass.substring(spec.step - 1, spec.step - 1 + spec.step).split('').reverse().join('');
        pass_steps.push(next_step);
    }

    return pass_steps.join('').substring(spec.start - 1, spec.start - 1 + spec.length);
}

const Q2 = (): string => {
    const spec: Spec  = {
        seed: Input[0]!.split(' ')[1]!,
        start: Number.parseInt(Input[1]!.split(' ')[2]!) + 100000000000000,
        //start: Number.parseInt(Input[1]!.split(' ')[2]!) + 0,
        length: Number.parseInt(Input[2]!.split(' ')[2]!),
        step: 0
    };

    // let pass_steps: Array<string> = [ spec.seed ];

    // while (pass_steps.join('').length < spec.start + spec.length) {
    //     spec.step++;

    //     let pass: string = pass_steps.join('');

    //     let next_step: string = pass.substring(spec.step - 1, spec.step - 1 + spec.step).split('').reverse().join('');
    //     pass_steps.push(next_step);
    // }

    // return pass_steps.join('').substring(spec.start - 1, spec.start - 1 + spec.length);




    // let pass: Array<string> = spec.seed.split('');
    // let step = 0;
    // let removed = 0;
    // while (true) {
    //     step++;

    //     let next = pass.slice(step - 1 - removed, step - 1 - removed + step).reverse();
    //     if (next.slice(0, 5).join('') == 'abcde') {
    //         console.log('here', next)
    //     }


    //     pass.splice(pass.length, 0, ...next);
    //     pass.shift();
    //     removed++;

    //     if (pass.length + removed > spec.start + spec.length) break;
    // }
    
    // return pass.slice(spec.start - 1 - removed, spec.start - 1 - removed + spec.length).join('');


    let s: Array<string> = spec.seed.split('');
    for (let i: number = 0; i < s.length; i++) {
        if (i % 1000 == 0) {
            console.log(i)
        }
        let next: Array<string> = s.slice(i, i + i + 1).reverse();
        s.splice(s.length, 0, ...next);

        if (s.length > spec.start + spec.length) break;
    }

    return s.slice(spec.start - 1, spec.start - 1 + spec.length).join('');


}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
