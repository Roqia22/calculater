// var calc=document.querySelectorAll(".layout")
// var equal=document.querySelector(".equal")
var input=document.querySelector("input")
function del(){
    input.value = input.value.toString().slice(0,-1);
}

function equal() {
    var input = document.querySelector("input");
    var text = input.value;
    var result = 0;

    if (text !== "") {
        if (text.includes('+')) {
            var arr = text.split('+');
            result = +arr[0] + +arr[1];
        } 
        else if (text.includes('%')) {
            var arr = text.split('%');
            result = +arr[0] % +arr[1];
        } 
        else if (text.includes('/')) {
            var arr = text.split('/');
            result = +arr[0] / +arr[1];
        } 
        else if (text.includes('*')) {
            var arr = text.split('*');
            result = +arr[0] * +arr[1];
        } 
        else if (text.includes('-')) {
            var arr = text.split('-');
            result = +arr[0] - +arr[1];
        }
    }

    // Update the input box with the result
    input.value = result;
    // setTimeout(function(){
    //      input.value="";
    // },1000)
   
    
}
// option 2 and easy
function equal2(){
 input.value= eval(input.value)
}