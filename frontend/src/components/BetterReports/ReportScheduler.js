import React from 'react';
import { Card, Form, FormLayout, Select, TextField, Button, Page, Layout } from '@shopify/polaris';

class ReportScheduler extends React.Component {
    state = {
        schedule: 'daily',
        recipients: '',
    };

    handleScheduleChange = (value) => this.setState({ schedule: value });
    handleRecipientsChange = (value) => this.setState({ recipients: value });

    render() {
        const { schedule, recipients } = this.state;

        return (
            <Page title="Report Scheduler">
                <Layout>
                    <Layout.Section>
                        <Card sectioned>
                            <Form onSubmit={() => console.log('Schedule saved')}>
                                <FormLayout>
                                    <Select
                                        label="Delivery Frequency"
                                        options={[
                                            { label: 'Daily', value: 'daily' },
                                            { label: 'Weekly', value: 'weekly' },
                                            { label: 'Monthly', value: 'monthly' },
                                        ]}
                                        onChange={this.handleScheduleChange}
                                        value={schedule}
                                    />
                                    <TextField
                                        label="Recipients"
                                        value={recipients}
                                        onChange={this.handleRecipientsChange}
                                        placeholder="e.g. team@example.com"
                                        helpText="Comma-separated email addresses."
                                    />
                                    <Button submit>Save Schedule</Button>
                                </FormLayout>
                            </Form>
                        </Card>
                    </Layout.Section>
                </Layout>
            </Page>
        );
    }
}

export default ReportScheduler;