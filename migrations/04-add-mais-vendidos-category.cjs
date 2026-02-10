module.exports = function (migration) {
    const product = migration.editContentType('product');

    product.editField('category')
        .validations([
            {
                in: [
                    'hot',
                    'moda',
                    'cuidados',
                    'casa',
                    'eletronicos',
                    'pets',
                    'mais-vendidos'
                ],
            },
        ]);
};
