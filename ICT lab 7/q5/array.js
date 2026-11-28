let cart =["Jeans", "T-shirt", "Jacket"];
let backup = cart;
backup.push("Boots");
console.log(cart);
console.log(backup);
//values of both cart and backup chnaged from push()

let a = 10;
let b =a;
b=50;
console.log(a);
console.log(b);
//diff values for a and b

/* primitive types are copied by values , they are directly stored in stack memory so when you
do b=a javascript creates a new copy so changing one does not affect the other . Arrays are reference types
they are copied by reference , their address is stored in stack memory so when you "copy" the array in another
variable it is not actually a copy of arr but a copy of its memory address so both now point to the same address
so changing one also changes the other . To fix it you have to actually create a copy of the array using spread operator.  */

let backup2 = [...cart];
backup2.push("Nike");
console.log(backup2);
console.log(cart);




