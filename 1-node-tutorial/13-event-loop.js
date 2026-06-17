console.log('Sync'); // sync (main thread)
setTimeout(() => console.log('Timeout'), 0); // Task Queue (lower priory)
Promise.resolve().then(() => console.log('Promise')); // Microtask Queue (higher priory)
process.nextTick(() => console.log('NextTick')); // Microtask Queue (higher priory)
console.log('Sync 2'); // sync (main thread)

// Output:
// Sync
// Sync 2
// NextTick
// Promise
// Timeout