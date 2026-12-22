let myName: string = 'Антошка'
let myAges: number = 1951
let children: boolean = false


let value: number | string = 'Петька'

let arr: string[] = ['Антошка', 'Петька']

let arr2: number[] = [16516, 541616]

// let arr3: [string, number, string, boolean] = ['Пашка', 91, 'Цитрамон', true, 156165]




// interface type


// interface User {
//     name: string
//     age: number
//     work: string
//     city: string
// }

// interface Work {
//     doljnost: string
//     mesto: string
//     zp: number
// }

// interface myWork extends User, Work {
//     email: string
// }


// const user: User = {
//     age: 34,
//     city: 'Ташкент',
//     name: 'Павлик',
//     work: 'Слесарь',
// }


// type User = {
//     name: string
//     age: number
//     work: string
//     city: string
// }

// type Users = User | Work


// const user: Users = {
//     age: 34,
//     city: 'Ташкент',
//     name: 'Павлик',
//     work: 'Слесарь',

// }


type Loading = 'Loading' | 'Succes' | 'Error'
// let loading: Loading = 'qqwhjekqwe'



function func<Func>(a: Func): Func[] {

    // console.log(' Привет ' + a);
    // console.log('Пока ' + b);
    // console.log('Что ? ' + c);

    return [a]
}

console.log(func<number>(156));

console.log(func<boolean>(false));

console.log(func<string>('asdasd'));

console.log(func<string | number>('asdasd'));




