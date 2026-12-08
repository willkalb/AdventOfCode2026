import Timer from './timer.ts';
import Exec, * as Days from './loader.ts'

const t = Timer();

t.Start();
Exec();
t.End();

console.log(`Finished in ${t.GetMS()}ms`);
