import React, { useState, useCallback } from 'react';
import {
    Card,
    Layout,
    Button,
    ProgressBar,
    Stack,
    TextContainer,
    Heading,
    TextField,
    Select,
    DatePicker
} from '@shopify/polaris';
import ReportSelector from './ReportSelector';

const Onboarding = () => {
    const [step, setStep] = useState(0);
    const [selectedReport, setSelectedReport] = useState([]);
    const [filterValue, setFilterValue] = useState('');
    const [schedule, setSchedule] = useState('daily');
    const [timezone, setTimezone] = useState('UTC');
    const [recipients, setRecipients] = useState('');
    const [{month, year}, setDate] = useState({month: new Date().getMonth(), year: new Date().getFullYear()});
    const [selectedDates, setSelectedDates] = useState({
        start: new Date(),
        end: new Date(),
    });

    const handleMonthChange = useCallback(
        (month, year) => setDate({month, year}),
        [],
    );

    const timezoneOptions = [
        { label: 'UTC', value: 'UTC' },
        { label: 'Eastern Time (US & Canada)', value: 'America/New_York' },
        { label: 'Pacific Time (US & Canada)', value: 'America/Los_Angeles' },
        { label: 'Central Time (US & Canada)', value: 'America/Chicago' },
    ];

    const steps = [
        {
            title: "Welcome to Report Flow!",
            content: <p>Let's get you started with automating your Shopify analytics reporting.</p>
        },
        {
            title: "Step 1: Choose a report type",
            content: <ReportSelector selectedReport={selectedReport} setSelectedReport={setSelectedReport} />
        },
        {
            title: "Step 2: Customize your report with filters",
            content: (
                <Stack vertical>
                    <TextField label="Filter by product name" value={filterValue} onChange={setFilterValue} />
                    <DatePicker
                        month={month}
                        year={year}
                        onChange={setSelectedDates}
                        onMonthChange={handleMonthChange}
                        selected={selectedDates}
                        multiMonth
                        allowRange
                    />
                </Stack>
            )
        },
        {
            title: "Step 3: Set a schedule for your report",
            content: (
                <Stack>
                    <Select
                        label="Delivery frequency"
                        options={[
                            { label: 'Daily', value: 'daily' },
                            { label: 'Weekly', value: 'weekly' },
                            { label: 'Monthly', value: 'monthly' },
                        ]}
                        value={schedule}
                        onChange={setSchedule}
                    />
                    <Select
                        label="Timezone"
                        options={timezoneOptions}
                        value={timezone}
                        onChange={setTimezone}
                    />
                </Stack>
            )
        },
        {
            title: "Step 4: Add recipients to receive the report",
            content: <TextField label="Email addresses (comma-separated)" value={recipients} onChange={setRecipients} />
        },
        {
            title: "Step 5: Preview and save your report",
            content: (
                <div>
                    <p>You're all set! Review your configuration and save to start receiving automated reports.</p>
                    <TextContainer>
                        <p><b>Report:</b> {selectedReport.join(', ')}</p>
                        <p><b>Filter:</b> {filterValue}</p>
                        <p><b>Date Range:</b> {selectedDates.start.toLocaleDateString()} - {selectedDates.end.toLocaleDateString()}</p>
                        <p><b>Schedule:</b> {schedule} at {timezone}</p>
                        <p><b>Recipients:</b> {recipients}</p>
                    </TextContainer>
                </div>
            )
        }
    ];

    const progress = (step / (steps.length - 1)) * 100;

    const handleNext = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        }
    };

    const handlePrevious = () => {
        if (step > 0) {
            setStep(step - 1);
        }
    };

    const handleFinish = () => {
        console.log('Onboarding finished, data:', {
            selectedReport,
            filterValue,
            selectedDates,
            schedule,
            timezone,
            recipients,
        });
        // In a real app, you'd save this data to your backend.
    };

    return (
        <Layout.Section>
            <Card sectioned>
                <Stack vertical>
                    <TextContainer>
                        <Heading>{steps[step].title}</Heading>
                        {steps[step].content}
                    </TextContainer>
                    <ProgressBar progress={progress} />
                    <Stack distribution="trailing">
                        {step > 0 && <Button onClick={handlePrevious}>Previous</Button>}
                        {step < steps.length - 1 && <Button primary onClick={handleNext}>Next</Button>}
                        {step === 0 && <Button primary onClick={handleNext}>Start</Button>}
                        {step === steps.length - 1 && <Button primary onClick={handleFinish}>Finish</Button>}
                    </Stack>
                </Stack>
            </Card>
        </Layout.Section>
    );
};

export default Onboarding;
