import React from 'react';
import ReportBuilder from '../../components/BetterReports/ReportBuilder';
import ReportVisualizer from '../../components/BetterReports/ReportVisualizer';
import ReportExporter from '../../components/BetterReports/ReportExporter';
import ReportScheduler from '../../components/BetterReports/ReportScheduler';

const containerStyle = {
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
};

const headerStyle = {
    borderBottom: '2px solid #eee',
    paddingBottom: '10px',
    marginBottom: '20px'
};

const componentsContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const DashboardPage = () => {
    return (
        <div style={containerStyle}>
            <div style={headerStyle}>
                <h1>Better Reports Dashboard</h1>
            </div>
            <div style={componentsContainerStyle}>
                <ReportBuilder />
                <ReportVisualizer />
                <ReportExporter />
                <ReportScheduler />
            </div>
        </div>
    );
};

export default DashboardPage;
