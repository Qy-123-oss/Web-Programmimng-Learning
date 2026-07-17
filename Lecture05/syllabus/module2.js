import {sayHi} from './module1.js'
export function sayHello(user) {
    sayHi(user);
}

// export array
export let months = ['Jan', 'Feb', 'Mar','Apr', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// export const
export const MODULES_BECAME_STANDARD_YEAR = 2015;

// export class
export class User {
  constructor(name) {
    this.name = name;
  }
}