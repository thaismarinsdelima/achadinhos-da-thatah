module.exports = function (migration) {
    const product = migration.createContentType('product', {
        name: 'Product',
        description: 'Products for the store',
        displayField: 'title',
    });

    product.createField('title')
        .name('Title')
        .type('Symbol')
        .required(true);

    product.createField('description')
        .name('Description')
        .type('Text');

    product.createField('price')
        .name('Price')
        .type('Number');

    product.createField('promoPrice')
        .name('Promo Price')
        .type('Number');

    product.createField('affiliateLink')
        .name('Affiliate Link')
        .type('Symbol');

    product.createField('image')
        .name('Image')
        .type('Link')
        .linkType('Asset');

    product.createField('categoryTag')
        .name('Category Tag')
        .type('Symbol')
        .validations([
            {
                in: ['hot', 'moda', 'cuidados', 'casa', 'eletronicos', 'pets'],
                message: 'Category must be one of: hot, moda, cuidados, casa, eletronicos, pets'
            }
        ]);

    product.createField('store')
        .name('Store')
        .type('Symbol')
        .validations([
            {
                in: ['amazon', 'shein'],
                message: 'Store must be amazon or shein'
            }
        ]);

    product.createField('region')
        .name('Region')
        .type('Symbol')
        .validations([
            {
                in: ['brasil', 'espanha', 'eua', 'europa'],
                message: 'Region must be one of: brasil, espanha, eua, europa'
            }
        ]);
};
