module.exports = function (migration) {
    const blogPost = migration.createContentType('blogPost', {
        name: 'Blog Post',
        displayField: 'title',
    });

    blogPost.createField('title')
        .name('Title')
        .type('Symbol')
        .required(true);

    blogPost.createField('slug')
        .name('Slug')
        .type('Symbol')
        .required(true)
        .validations([{ unique: true }]);

    // Changed from 'text' (Text) to 'content' (RichText) to match current project state
    blogPost.createField('content')
        .name('Content')
        .type('RichText');

    blogPost.createField('image')
        .name('Image')
        .type('Link')
        .linkType('Asset');

    blogPost.createField('date')
        .name('Date')
        .type('Date');

    blogPost.createField('readingTime')
        .name('Reading Time')
        .type('Symbol');

    blogPost.createField('categoryTag')
        .name('Category Tag')
        .type('Symbol');
};
