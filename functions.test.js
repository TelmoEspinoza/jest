const functions = require('./functions');
test('Adds 2 + 2 to equal 4', () => { 
    expect(functions.add(2,2)).toBe(4);
 });

 test('Adds 2 + 2 to equal 5', () => { 
    expect(functions.add(2,2)).not.toBe(5);
 });

  test('Is Null', () => { 
    expect(functions.isNull()).toBeNull();
    });

 test('Should check value', () => { 
    expect(functions.checkValue(null)).toBeFalsy();

 });

 test('User should be Telmo Espinoza object', () => {
    expect(functions.createUser()).toEqual({firstName:'Telmo', lastName:'Espinoza'});
 });

 // Less than and greater than
 test('Should be under 1600', () => {
    const load1 = 800;
    const load2 = 400;
    expect(load1 + load2).toBeLessThan(1600);
 });

 //arrays
 test('Should contain John Doe', () => {
    const users = ['John ete', 'Jane Smith', 'Bob Johnson'];
    expect(users).toContain('John Doe');
 });