function countPermutations(str) {
    const arrChar = [];
    let char = '';
    let strDuo = str;
    let num = 0;
    for(let i = 0; i < str.length; i++){
        if(char.includes(str[i])){}
        else{
            for(let j = 0; j < strDuo.length; j++){
                if(str[i] == strDuo[j]){
                    num = num+1;
                }
            }
            char = char+str[i];
            arrChar.push(num);
            num = 0;
        }
    }
    let permutationChar = 1;
    for(let i = 0; i < arrChar.length; i++){
        permutationChar = permutationChar * factorial(arrChar[i]);
    }
    return (factorial(str.length)) / permutationChar;
}

function factorial(a){
    let numFact = 1;
    while(a >= 1){
        numFact = numFact * a;
        a = a-1;
    }
    return numFact;
}


// function countPermutations(str) {
//     const arrChar = [];
//     let char = '';
//     let strDuo = str;
//     let num = 0;
//     for(let i = 0; i < str.length; i++){
//         if(char.includes(str[i])){}
//         else{
//             for(let j = 0; j < strDuo.length; j++){
//                 if(str[i] == strDuo[j]){
//                     num = num+1;
//                     console.log(`str[${i}] == strDuo[${j}] => ${str[i]} = ${strDuo[j]}`);
//                     strDuo = strDuo.replace(strDuo[j], '*');
//                 }
//             }
//             char = char+str[i];
//             console.log(`jumlah ${str[i]} = ${num}`);
//             arrChar.push(num);
//             num = 0;
//         }
//     }
//     console.log(`jumlah setiap huruf = ${arrChar}`)
//     console.log(`huruf = ${char}`)

//     let permutationChar = 1;
//     for(let i = 0; i < arrChar.length; i++){
//         permutationChar = permutationChar * factorial(arrChar[i]);
//     }
//     return (factorial(str.length)) / permutationChar;
// }