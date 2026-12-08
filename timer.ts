type Timer = {
    time_begin: number | undefined;
    time_end: number | undefined;
    Start: () => void;
    End: () => void;
    GetMS: () => number;
}

const Init = (): Timer => {
    const t: Timer = {
        time_begin: undefined,
        time_end: undefined,
        Start: (): void => {
            t.time_begin = Date.now();
            t.time_end = undefined;
        },
        End: (): void => {
            t.time_end = Date.now();
        },
        GetMS: (): number => {
            if (t.time_begin == undefined || t.time_end == undefined) return NaN;

            return t.time_end - t.time_begin;
        }
    }

    return t;
}

export { Init as default }
