import React from 'react';
import './App.css';
import Section from './components/Section';

function App() {
  return (
    <div className="App">
      <Section
        title="Apria Healthcare – Empowering Home Wellness"
        layout="grid"
        background="gradient"
        items={[
          { icon: '📍', text: 'Lake Forest, California' },
          { icon: '🏥', text: '410 branches across 240+ locations' },
          { icon: '👥', text: 'Serves around 2 million patients annually' },
        ]}
      />

      <Section
        title="Core Services at a Glance"
        layout="horizontal"
        items={[
          { icon: '💨', title: 'Home Respiratory Therapy', text: 'Oxygen therapy, nebulizers, ventilators' },
          { icon: '😴', title: 'Sleep Apnea Solutions', text: 'CPAP/BiPAP devices, patient education' },
          { icon: '♿', title: 'Durable Medical Equipment (DME)', text: 'Wheelchairs, hospital beds, mobility aids' },
        ]}
      />

      <Section
        title="Apria Focuses On"
        layout="vertical"
        items={[
          { icon: '💨', text: 'Home Respiratory Care' },
          { icon: '😴', text: 'Sleep Apnea Management' },
          { icon: '🩹', text: 'Wound Care' },
          { icon: '🫁', text: 'Non-Invasive Ventilation (NIV)' },
        ]}
      />

      <Section
        title="Who Apria Serves"
        layout="grouped"
        groups={[
          {
            title: '👨‍👩‍👧‍👦 Caregivers',
            items: [
              'Family (unpaid, personal connection)',
              'Professionals (certified, paid)',
              'Volunteers (service-based, organizational)',
              'Specialized care (targeted treatment)',
            ],
          },
          {
            title: '🏥 Patients',
            items: [
              'Inpatients (hospital stay > 24 hrs)',
              'Outpatients (treated at home)',
              'Emergency cases (priority diagnosis)',
            ],
          },
          {
            title: '🧑‍⚕️ Physicians (PCPs)',
            items: [
              'Licensed professionals',
              'Handle general care, refer to specialists',
              'First point of contact',
            ],
          },
          {
            title: '🔁 Referrals',
            items: ['Referring to specialists, tools, or treatment methods'],
          },
          {
            title: '💳 Payors',
            items: ['Insurance companies', 'Reimbursement-based payment model'],
          },
        ]}
      />
    </div>
  );
}

export default App;
