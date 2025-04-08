function permute(str, path = "", result = []){

    if(str.length === 0 ) {
        result.push(path);
    }

    else{
        for(let i = 0 ; i < str.length ; i++) {
            const remaining = str.slice(0, i) + str.slice(i + 1); 
            permute(remaining, path + str[i], result);
        }
    }
    return result;
}


// console.log(permute("1234")); 

const num = 34231;
const Numero = String(num);

function convert(str){

  const result = [];

        for (let i = str.length - 1; i >= 0 ; i--) {

            result.push(str[i]); 
        }

    return result 
}


console.log(convert(Numero));


