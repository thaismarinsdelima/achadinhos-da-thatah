module.exports = function (migration) {
    const dog = migration.createContentType('dog', {
        name: 'Dog',
        displayField: 'name',
    });
    dog.createField('name').name('Name').type('Symbol');
};
