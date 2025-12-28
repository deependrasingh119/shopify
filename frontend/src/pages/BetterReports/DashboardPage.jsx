import React from 'react';
import { Page, Layout } from '@shopify/polaris';
import ReportBuilder from '../../components/BetterReports/ReportBuilder';
import ReportVisualizer from '../../components/BetterReports/ReportVisualizer';
import ReportExporter from '../../components/BetterReports/ReportExporter';
import ReportScheduler from '../../components/BetterReports/ReportScheduler';

const DashboardPage = () => {
    return (
        <Page title="Better Reports Dashboard">
            <Layout>
                <Layout.Section>
                    <ReportBuilder />
                </Layout.Section>
                <Layout.Section>
                    <ReportVisualizer />
                </Layout.Section>
                <Layout.Section>
                    <ReportExporter />
                </Layout.Section>
                <Layout.Section>
                    <ReportScheduler />
                </Layout.Section>
            </Layout>
        </Page>
    );
};

export default DashboardPage;
