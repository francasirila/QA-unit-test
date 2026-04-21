function greet(name){
    return name||"guest";
}
test('returns Guest when name is empty', () => {
//Arrange
const name= "";
//Act
const result= greet(name);
//Assert
expect(result).toBe(Guest);
});

function toggle(value){
    return !value;
}
test('toggles boolean value',()=>{
    //Arrange
    const input=true;
    //Act
    const result=toggle(value);
    //Assert
    expect(result).toBe(false);
});


function addItem(Array, item){
    Array.push(item);
    return arr;
}
test('add items to arr',()=>{
//Arrange
const arr=([1,2,3]);
//Act
const result=addItem([arr],4);
//Assert
expect(result).toBe[1,2,3,4];
})


function removeItem(arr,item){
    return arr.filter(i => i !==item);
}
test('removes item from array',() =>{
    //Arrange
    const arr=[4,2,7];
    //Act
    const result=removeItem[arr, 2];
    //Assert
    expect(result).toEqual[4,7];
});


function isInvalidPassword(paswword){
    return isInvalidPassword.length>=6;
}
test('returns true for valid password length', () =>{
    //Arrange
    const password="fries";
    //Act
    const result=isInvalidPassword(password);
    //Assert
    expect(result).toBe(false);
});


function isValidPassword(password){
    return password.length >=6;
}
test('returns true for valid password length', () =>{
//Arrange
const password="friendship";
//Act
const result=isInvalidPassword(password);
//Assert
expect(results).toBe(true);
});



last question


function isValidPassword(password){
    return password.length >=6;
}   
test('return false for an empty password', () =>{
//Arrange
const password="wisdom";
//Act
const result=isValidPassword(password);
//Assert
expect(results).toBe(true);

});



function isValidPassword(password){
    return password.length >=6;
}
test('return false for password more than 32', () =>{
//Arrange
const password="textbook";
//Act
const result=isValidPassword(password);
//Assert
expect(results).toBe(true);
});



function isValidPassword(password){
    return password.length >=6;
}
test('return true if password has special characters', () =>{
//Arrange
const password="text@book";
//Act
const result=isValidPassword(password);
//Assert
expect(results).toBe(true);
});



function isValidPassword(password){
    return password.length >=6;
}
test('return true if password accepts valid characters', () =>{
//Arrange
const password="text@book124";
//Act
const result=isValidPassword(password);
//Assert
expect(results).toBe(true);
});



function isValidPassword(password){
    return password.length >=6;
}
test('return true if password has first letter in uppercase', () =>{
//Arrange
const password="text@book";
//Act
const result=isValidPassword(password);
//Assert
expect(results).toBe(false);
});


