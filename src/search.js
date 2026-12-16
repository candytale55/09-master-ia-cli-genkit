/**
 * Search Module - Wrapper for Tavily web search API
*/

/**
 * Searches the web using Tavily API
 * @param {Object} client       - Tavily client instance
 * @param {string} query        - Search query
 * @param {number} numResults   - Number of results to return (default: 5)
 * 
 * @returns {Promise<Object>} Search response with results array
 */

export async function searchWeb(client, query, numResults = 5) {
    try {
        const response = await client.search(query, {
            searchDepth: 'advanced',      // Thorough search
            numResults: numResults,
            includeAnswer: true,          // Tavily's AI-generated answer
            includeRawContent: false,     // No full page HTML
            includeImages: false,         // No image results
        });

        return response;

    } catch (error) {
        throw new Error(`Search failed: ${error.message}`);
    }
}