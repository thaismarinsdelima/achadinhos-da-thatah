module.exports = function (migration) {
    const product = migration.editContentType('product');

    product.createField('images')
        .name('Images')
        .type('Array')
        .items({
            type: 'Link',
            linkType: 'Asset',
        })
        .required(false); // Optional to not break existing entries immediately

    // Move 'images' after 'image' for better UX in editor
    product.moveField('images').afterField('image');
};
