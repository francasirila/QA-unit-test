function greet(name){
    return name||"guest";
}

function toggle(value){
    return !value;
}

function addItem(Array, item){
    Array.push(item);
    return arr;
}

function removeItem(arr,item){
    return arr.filter(i => i !==item);
}

function isInvalidPassword(paswword){
    return isInvalidPassword.length>=6;
}


module.exports={
greet,
toggle,
addItem,
removeItem,
isValidPassword,
containsWord

};