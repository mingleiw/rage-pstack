// A promise queue that runs at most `concurrency` tasks at once.
// A task is a function that returns a value or a promise. add(task) resolves or rejects with the task's outcome.
// onIdle() resolves once nothing is running or waiting.
export function createQueue({ concurrency }) {
  let running = 0;
  const waiting = [];
  const idle = [];
  function next() {
    if (running === 0 && waiting.length === 0) idle.splice(0).forEach((resolve) => resolve());
    if (running >= concurrency || waiting.length === 0) return;
    const { task, resolve, reject } = waiting.shift();
    running++;
    task().then((value) => {
      running--;
      resolve(value);
      next();
    }, reject);
  }
  return {
    add(task) {
      return new Promise((resolve, reject) => {
        waiting.push({ task, resolve, reject });
        next();
      });
    },
    onIdle() {
      return running === 0 && waiting.length === 0 ? Promise.resolve() : new Promise((resolve) => idle.push(resolve));
    },
    get active() {
      return running;
    },
  };
}
