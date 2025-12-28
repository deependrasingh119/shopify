import React, { useState } from 'react';
import { Card, Form, FormLayout, TextField, Select, Button, TextContainer, Stack } from '@shopify/polaris';
import { useNavigate } from 'react-router-dom';

function ReportCreator() {
  const [name, setName] = useState('');
  const [reportType, setReportType] = useState('Sales');
  const [schedule, setSchedule] = useState('Daily');
  const [recipients, setRecipients] = useState('');
  const navigate = useNavigate();

  const reportTypeOptions = [
    { label: 'Sales', value: 'Sales' },
    { label: 'Orders', value: 'Orders' },
    { label: 'Products', value: 'Products' },
    { label: 'Customers', value: 'Customers' },
    { label: 'Inventory', value: 'Inventory' },
    { label: 'Discounts', value: 'Discounts' },
    { label: 'Traffic', value: 'Traffic' },
    { label: 'Finance Summary', value: 'Finance Summary' },
    { label: 'Custom Reports', value: 'Custom Reports' },
  ];

  const scheduleOptions = [
    { label: 'Daily', value: 'Daily' },
    { label: 'Weekly', value: 'Weekly' },
    { label: 'Monthly', value: 'Monthly' },
  ];

  const handleSubmit = async () => {
    const reportData = {
      report: {
        name,
        report_type: reportType,
        schedule,
        recipients,
      },
    };

    try {
      const response = await fetch('/api/v1/better_reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reportData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Report created successfully:', data);
        navigate('/dashboard'); // Navigate to dashboard or reports list after creation
      } else {
        const errorData = await response.json();
        console.error('Error creating report:', errorData);
        alert(`Error creating report: ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      console.error('Network error:', error);
      alert('Network error, please try again.');
    }
  };

  return (
    <Card sectioned>
      <TextContainer>
        <h2>Create New Report</h2>
        <p>Fill in the details to create and schedule your new analytics report.</p>
      </TextContainer>
      <Form onSubmit={handleSubmit}>
        <FormLayout>
          <TextField
            label="Report Name"
            value={name}
            onChange={setName}
            helpText="Give your report a descriptive name."
          />
          <Select
            label="Report Type"
            options={reportTypeOptions}
            onChange={setReportType}
            value={reportType}
            helpText="Choose the type of data this report will cover."
          />
          <Select
            label="Schedule"
            options={scheduleOptions}
            onChange={setSchedule}
            value={schedule}
            helpText="How often should this report be generated and sent?"
          />
          <TextField
            label="Recipients (comma-separated emails)"
            value={recipients}
            onChange={setRecipients}
            helpText="Enter email addresses of recipients, separated by commas."
            multiline={3}
          />
          <Stack distribution="trailing">
            <Button submit primary>
              Create Report
            </Button>
          </Stack>
        </FormLayout>
      </Form>
    </Card>
  );
}

export default ReportCreator;
