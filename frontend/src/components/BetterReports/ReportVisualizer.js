import React from 'react';
import { Card, DataTable, Page, Layout } from '@shopify/polaris';

const ReportVisualizer = () => {
    const rows = [
        ['Q1', 10000, 8000, 2000],
        ['Q2', 12000, 9000, 3000],
        ['Q3', 15000, 11000, 4000],
        ['Q4', 18000, 14000, 4000],
    ];

    const headings = [
        'Quarter',
        'Total Sales',
        'Net Sales',
        'Discounts',
    ];

    return (
        <Page title="Report Visualizer">
            <Layout>
                <Layout.Section>
                    <Card sectioned>
                        <DataTable
                            columnContentTypes={[
                                'text',
                                'numeric',
                                'numeric',
                                'numeric',
                            ]}
                            headings={headings}
                            rows={rows}
                            totals={['', 25000, 19000, 6000]}
                        />
                    </Card>
                </Layout.Section>
            </Layout>
        </Page>
    );
};

export default ReportVisualizer;