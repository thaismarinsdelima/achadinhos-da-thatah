module.exports = function (migration) {
    const product = migration.editContentType('product');

    product.createField('rating')
        .name('Rating')
        .type('Number')
        .required(false)
        .validations([
            {
                range: {
                    min: 0,
                    max: 5
                },
                message: 'Rating must be between 0 and 5'
            }
        ]);

    product.createField('reviewCount')
        .name('Review Count')
        .type('Number')
        .required(false)
        .validations([
            {
                range: {
                    min: 0
                },
                message: 'Review count must be at least 0'
            }
        ]);
};
