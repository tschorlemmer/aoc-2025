import * as fs from 'fs';

const filePath: string = 'input.dat';
let content: string;

try {
    content = fs.readFileSync(filePath, 'utf-8');
} catch (err) {
    console.log('Error reading file:', err)

}

let list: string[] = content.split('\n');
let curr_index: int = 50;
let num_zero: int = 0;
let past_zero: int = 0;


for (let indx in list) {
    let value = Number(list[indx].substring(1))
    if (list[indx][0] == 'R'){
        let distance: int = 100-curr_index
        if (curr_index == 0){
            distance = 100
        }

        if (value >= (100-curr_index)){
            past_zero += Math.floor((value - distance)/100)+1
        }

        curr_index += value
    }
    else {
        let distance: int = curr_index
        if (curr_index == 0){
            distance = 100
        }
        if (value >= distance){
            past_zero += Math.floor((value - distance)/100)+1
        }
        curr_index -= value
    }

    curr_index %= 100

    if (curr_index < 0) {
        let hundreds: int = Math.floor(curr_index / 100)
        curr_index = (hundreds * -1) * 100 + curr_index
    }
    console.log(curr_index)

    if (curr_index == 0){
        num_zero += 1
    }
}

console.log('num zeros:', num_zero)
console.log('past zero:', past_zero)
