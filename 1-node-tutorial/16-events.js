const EventEmitter = require('events');

const customEmitter = new EventEmitter(); // Create an instance of EventEmitter


customEmitter.on('response', (name, id) => {
  console.log('Data received from server, ', name, id);
});

customEmitter.emit('response', 'Mohammed', 30);
