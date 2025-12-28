import React from 'react';
import { Card, Button, ButtonGroup, Page, Layout } from '@shopify/polaris';

const ReportExporter = () => {
    const handleExport = (format) => {
        // In a real application, this would trigger a download.
        console.log(`Exporting report as ${format}...`);
    };

    return (
        <Page title="Report Exporter">
            <Layout>
                <Layout.Section>
                    <Card sectioned>
                        <ButtonGroup>
                            <Button primary onClick={() => handleExport('CSV')}>
                                Export as CSV
                            </Button>
                            <Button onClick={() => handleExport('PDF')}>
                                Export as PDF
                            </Button>
                        </ButtonGroup>
                    </Card>
                </Layout.Section>
            </Layout>
        </Page>
    );
};

export default ReportExporter;