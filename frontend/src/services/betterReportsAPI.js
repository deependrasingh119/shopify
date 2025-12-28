// A service to communicate with the backend's "Better Reports" endpoints.

const getReports = async () => {
    // a mock function to get reports
    return await Promise.resolve([]);
};

const convertNLQtoShopifyQL = async (query) => {
    try {
        const response = await fetch('http://localhost:8000/nl_to_shopify_ql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query }),
        });
        const data = await response.json();
        return data.shopify_ql;
    } catch (error) {
        console.error('Error converting NLQ to ShopifyQL:', error);
        return 'Error connecting to the AI service.';
    }
};

export { getReports, convertNLQtoShopifyQL };
