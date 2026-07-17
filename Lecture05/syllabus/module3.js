function sayHi(user) {
  alert(`Hello, ${user}!`);
}

function sayBye(user) {
  alert(`Bye, ${user}!`);
}

export {sayHi, sayBye};                             // import variable list
//export {sayHi as hi, sayBye as bye};                // use alias