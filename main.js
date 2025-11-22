const str = "Hello World";
//task1


function countSpaces(str){
    let spaces = 0;

    for(let i = 0; i < str.length; i++){
        if(str[i] === " "){
            spaces++;
        }
    }

    return spaces;
}

console.log(countSpaces(str));

//task2


const sub2 = "world";

let findSubstringIndex = function(str, sub){
    str = str.toLowerCase();
    sub = sub.toLowerCase();
    return str.indexOf(sub, str);
}

console.log(findSubstringIndex(str, sub2))

//task3


let getWordsArray = (str) => str.split(" ");

console.log(getWordsArray(str))

//task4

const num = 12

const obj = {
    toCamelCase(str){
        return str.toLowerCase().replaceAll(" ", "_");
    },

    isLongerThan(str, num){
        return  str.length > num ? true : false;
    }

}

console.log(obj.toCamelCase(str),obj.isLongerThan(str , num))

//task5

let getLastWord = (str) =>  str.split(" ").reverse()[0].toUpperCase();

console.log(getLastWord(str))

//task6

function* wordGenerator(str) {
  const words = str.split(' ');
  for (let i = 0; i < words.length; i++) {
    yield words[i];
  }
}

const generator = wordGenerator(str);

for(let i = 0; i < str.split(' ').length; i++){
console.log(generator.next())
}

//task7

function capitalizeFirstLetters(str){
    let words = str.split(" ");
    let res = "";
    for(let i = 0; i < words.length; i++){
       res += words[i][0].toUpperCase() + words[i].slice(1) + " ";
    }
    return res;
}

console.log(capitalizeFirstLetters(str))

//task8

let   createUserTag = (firstName, lastName , yearOfBirth) => { 
    return `@${lastName.toLowerCase()}.${firstName[0].toLowerCase()}${yearOfBirth}`
 } ;

console.log(createUserTag("Алексей", "Петров", 1990))

//task9

const censorWord = (str, word) =>{
    censor = "";
    for(let i = 0; i < word.length; i++){
        censor += "*";
    }
    return str.toLowerCase().replaceAll(word, censor);
}

console.log(censorWord(str, "world"))

//task10

function analyzeString(str){

    const obj = {
        original(){
        return str
        },
        length(){
            return str.length
        },
        wordCount(){
            return str.split(" ").length
        },
        uppercaseVariant(){
            return str.toUpperCase()
        },
        withoutSpaces(){
            return str.replaceAll(" ", "")
        },
    }
    return obj;
}

console.log(analyzeString(str).original())
console.log(analyzeString(str).length())
console.log(analyzeString(str).wordCount())
console.log(analyzeString(str).uppercaseVariant())
console.log(analyzeString(str).withoutSpaces())