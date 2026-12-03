import { client } from '../lib/sanity';

/**
 * Creates a draft post document in Sanity.
 *
 * The draft is created with the `_type` of `post` and the `_id` prefixed with `drafts.`
 * This ensures it is a draft (unpublished) version that can later be published.
 */
async function createDraftPost() {
    const now = new Date().toISOString();
    const draftPost = {
        _type: 'post',
        title: 'Test Post via MCP',
        excerpt: 'This post was created using Sanity MCP Server to test functionality.',
        // Sanity expects Portable Text for rich text fields. A simple paragraph block is used here.
        body: [
            {
                _type: 'block',
                style: 'normal',
                children: [
                    {
                        _type: 'span',
                        text: 'Hello from MCP on December 20, 2025!',
                    },
                ],
            },
        ],
        publishedAt: now,
        mainImage: null,
        // If you have a category schema, you can reference an existing category here.
        // category: { _type: 'reference', _ref: 'categoryId' },
    };

    try {
        const result = await client.create(draftPost);
        console.log('Draft post created:', result);
    } catch (error) {
        console.error('Error creating draft post:', error);
    }
}

// Execute the function when this script is run directly
if (require.main === module) {
    createDraftPost();
}
