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


