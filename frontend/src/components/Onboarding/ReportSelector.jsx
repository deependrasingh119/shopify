import React from 'react';
import { ChoiceList, Stack } from '@shopify/polaris';

const ReportSelector = ({ selectedReport, setSelectedReport }) => {
    const reportTypes = [
        {
            label: 'Starter Reports',
            value: 'starter',
            children: [
                { label: 'Finance Summary', value: 'finance_summary' },
                { label: 'Total Sales', value: 'total_sales' },
                { label: 'US Sales Tax', value: 'us_sales_tax' },
                { label: 'Taxes by County', value: 'taxes_by_county' },
            ],
        },
        {
            label: 'Standard Reports',
            value: 'standard',
            children: [
                { label: 'Sales Reports', value: 'sales_reports' },
                { label: 'Orders Reports', value: 'orders_reports' },
                { label: 'Products Reports', value: 'products_reports' },
                { label: 'Customers Reports', value: 'customers_reports' },
                { label: 'Inventory Reports', value: 'inventory_reports' },
                { label: 'Discounts Reports', value: 'discounts_reports' },
                { label: 'Traffic Reports', value: 'traffic_reports' },
            ],
        },
        {
            label: 'Custom Reports',
            value: 'custom',
            children: [
                { label: 'Create Custom Report', value: 'create_custom_report' },
            ],
        },
    ];

    const handleChange = (listValue) => (value) => {
        const allChildrenOfList = reportTypes.find(rt => rt.value === listValue).children.map(c => c.value);
        const otherSelections = selectedReport.filter(s => !allChildrenOfList.includes(s));
        setSelectedReport([...otherSelections, ...value]);
    };

    const renderChoiceList = (choices) => {
        return choices.map(({ label, value, children }) => (
            <div key={value}>
                <ChoiceList
                    title={label}
                    choices={children}
                    selected={selectedReport}
                    onChange={handleChange(value)}
                    allowMultiple
                />
            </div>
        ));
    };

    return (
        <Stack vertical>
            {renderChoiceList(reportTypes)}
        </Stack>
    );
};

export default ReportSelector;
