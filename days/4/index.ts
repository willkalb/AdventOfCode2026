import { Input } from './input.ts';

const GetShortestPattern = (bc: string): number => {
    pattern: for (let pattern_length = 1; pattern_length <= bc.length; pattern_length++) {
        let pattern: string = bc.substring(0, pattern_length);
        let remaining_barcode: string = bc.substring(pattern_length);
        
        for (let i_c = 0; i_c < remaining_barcode.length; i_c++) {
            let i_p = i_c % pattern.length;

            if (remaining_barcode[i_c] == '?') continue;
            if (pattern[i_p] == '?') {
                pattern = pattern.substring(0, i_p) + remaining_barcode[i_c] + pattern.substring(i_p + 1);
                continue;
            }
            if (remaining_barcode[i_c] != pattern[i_p]) {
                continue pattern;
            }
        }

        return pattern.length
    }

    throw 'no pattern?!?!';
}

const Q1 = (): number => {
    return Input.map(bc => GetShortestPattern(bc)).reduce((p, c) => p + c);
}

const Q2 = (): number => {
    return GetShortestPattern(Input.join(''));
}

const Exec = (): void => {
    console.log(Q1());
    console.log(Q2());
}

export { Exec }
