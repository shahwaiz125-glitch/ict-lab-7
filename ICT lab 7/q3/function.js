function checkScope(){
    if(true){
        var x;
        let y;
    }
    console.log(x);
    try{
        console.log(y);
    }catch(error){
        console.log("reference error");
    }
    //prints undefined for x 
    //prints refrence error for y
}

checkScope();

console.log(w);
var w = 5;
//predicted: reference error
//actual:undefined


try{
        console.log(z);
    }catch(error){
        console.log("reference error");
    }
let z =2;
//predicted: reference error
// reference error

/* 'let' is block scoped meaning it lives in the nearest curly braces {} not outside it for e.g 'for' or 'if' 
but 'var' is funtion scoped it ignores the curly braces and leaks outside into other part of the code.
Moreover 'var' is hoisted and initialized as undefined so it gives undefined before it is accesed while 'let'
is hoisted as Temporal Dead Zone tdz so it gives a reference error if it is accesed before being declared. */
