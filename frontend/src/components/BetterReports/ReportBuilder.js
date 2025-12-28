import React from 'react';
import { Card, Page, Layout, TextField, Button, Form, FormLayout, Select, DatePicker, Popover, Icon } from '@shopify/polaris';
import { CalendarMinor } from '@shopify/polaris-icons';

class ReportBuilder extends React.Component {
    state = {
        reportName: '',
        reportType: '',
        startDate: new Date(),
        endDate: new Date(),
        isStartDatePickerActive: false,
        isEndDatePickerActive: false,
    };

    handleReportNameChange = (value) => this.setState({ reportName: value });
    handleReportTypeChange = (value) => this.setState({ reportType: value });

    toggleStartDatePicker = () => this.setState(({ isStartDatePickerActive }) => ({ isStartDatePickerActive: !isStartDatePickerActive }));
    toggleEndDatePicker = () => this.setState(({ isEndDatePickerActive }) => ({ isEndDatePickerActive: !isEndDatePickerActive }));

    handleStartDateChange = (date) => this.setState({ startDate: date });
    handleEndDateChange = (date) => this.setState({ endDate: date });

    render() {
        const { reportName, reportType, startDate, endDate, isStartDatePickerActive, isEndDatePickerActive } = this.state;

        return (
            <Page title="Report Builder">
                <Layout>
                    <Layout.Section>
                        <Card sectioned>
                            <Form onSubmit={() => console.log('Form submitted')}>
                                <FormLayout>
                                    <TextField
                                        label="Report Name"
                                        value={reportName}
                                        onChange={this.handleReportNameChange}
                                        placeholder="e.g. Q4 Sales Report"
                                    />
                                    <Select
                                        label="Report Type"
                                        options={[
                                            { label: 'Sales', value: 'sales' },
                                            { label: 'Orders', value: 'orders' },
                                            { label: 'Products', value: 'products' },
                                            { label: 'Customers', value: 'customers' },
                                            { label: 'Inventory', value: 'inventory' },
                                            { label: 'Discounts', value: 'discounts' },
                                            { label: 'Traffic', value: 'traffic' },
                                            { label: 'Finance Summary', value: 'finance_summary' },
                                            { label: 'Custom', value: 'custom' },
                                        ]}
                                        onChange={this.handleReportTypeChange}
                                        value={reportType}
                                    />
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <div style={{ flex: '1' }}>
                                            <Popover
                                                active={isStartDatePickerActive}
                                                activator={
                                                    <TextField
                                                        label="Start Date"
                                                        value={startDate.toLocaleDateString()}
                                                        onFocus={this.toggleStartDatePicker}
                                                        prefix={<Icon source={CalendarMinor} />}
                                                        autoComplete="off"
                                                    />
                                                }
                                                onClose={this.toggleStartDatePicker}
                                            >
                                                <DatePicker
                                                    month={startDate.getMonth()}
                                                    year={startDate.getFullYear()}
                                                    onChange={({ end }) => {
                                                        this.handleStartDateChange(end);
                                                        this.toggleStartDatePicker();
                                                    }}
                                                    selected={startDate}
                                                />
                                            </Popover>
                                        </div>
                                        <div style={{ flex: '1' }}>
                                            <Popover
                                                active={isEndDatePickerActive}
                                                activator={
                                                    <TextField
                                                        label="End Date"
                                                        value={endDate.toLocaleDateString()}
                                                        onFocus={this.toggleEndDatePicker}
                                                        prefix={<Icon source={CalendarMinor} />}
                                                        autoComplete="off"
                                                    />
                                                }
                                                onClose={this.toggleEndDatePicker}
                                            >
                                                <DatePicker
                                                    month={endDate.getMonth()}
                                                    year={endDate.getFullYear()}
                                                    onChange={({ end }) => {
                                                        this.handleEndDateChange(end);
                                                        this.toggleEndDatePicker();
                                                    }}
                                                    selected={endDate}
                                                />
                                            </Popover>
                                        </div>
                                    </div>

                                    <Button submit>Generate Report</Button>
                                </FormLayout>
                            </Form>
                        </Card>
                    </Layout.Section>
                </Layout>
            </Page>
        );
    }
}

export default ReportBuilder;