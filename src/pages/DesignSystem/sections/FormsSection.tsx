import { useState } from 'react';
import {
  Card,
  Checkbox,
  EmailInput,
  Input,
  PasswordInput,
  RadioGroup,
  SearchInput,
  Select,
  Textarea,
} from '@/components/ui';
import { SectionHeader } from '../components/SectionHeader';

export function FormsSection() {
  const [search, setSearch] = useState('Typography');
  const [notes, setNotes] = useState('');
  const [checks, setChecks] = useState({ a: true, b: false });
  const [radio, setRadio] = useState('option-1');

  return (
    <section id="forms" className="scroll-mt-24">
      <SectionHeader
        index="06"
        eyebrow="Inputs & Controls"
        title="Form Components & Validation States"
        description="Accessible labels, clear focus rings, clearable search, password visibility toggles, character counters, and semantic error/success feedback."
      />

      <Card padding="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Text Input"
            placeholder="Enter label or title"
            hint="Default resting state with supporting hint."
          />

          <SearchInput
            label="Search Input (Clearable)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch('')}
          />

          <EmailInput
            label="Email Input (Error State)"
            defaultValue="invalid-email@"
            error="Please enter a valid email address."
          />

          <PasswordInput
            label="Password Input (Show / Hide)"
            defaultValue="DesignSystem2026"
            hint="Click the eye icon to toggle visibility."
          />

          <Input
            label="Validated Field (Success State)"
            defaultValue="NIOS Study Store"
            success="Formatting verified and ready to use."
          />

          <Select
            label="Select Dropdown"
            defaultValue="opt-1"
            options={[
              { value: 'opt-1', label: 'Class 10 — Secondary Track (Specimen)' },
              { value: 'opt-2', label: 'Class 12 — Senior Secondary (Specimen)' },
              { value: 'opt-3', label: 'Disabled Option', disabled: true },
            ]}
            hint="Native select styled cleanly for mobile accessibility."
          />

          <div className="md:col-span-2">
            <Textarea
              label="Textarea with Character Counter"
              placeholder="Write a brief note or description..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={180}
              showCount
              hint="Resize vertically if needed."
            />
          </div>

          <Input label="Disabled Input" placeholder="Unavailable state" disabled />

          <Select
            label="Select (Error State)"
            defaultValue=""
            placeholder="Choose an option"
            error="Selection is required before continuing."
            options={[
              { value: 'a', label: 'Option A' },
              { value: 'b', label: 'Option B' },
            ]}
          />
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-3.5">
            <p className="text-[13px] font-medium text-[var(--text-primary)]">Checkboxes</p>
            <Checkbox
              label="Checked option"
              description="Supports optional multi-line descriptions."
              checked={checks.a}
              onChange={(e) => setChecks((p) => ({ ...p, a: e.target.checked }))}
            />
            <Checkbox
              label="Unchecked option"
              checked={checks.b}
              onChange={(e) => setChecks((p) => ({ ...p, b: e.target.checked }))}
            />
            <Checkbox label="Indeterminate state" indeterminate readOnly checked={false} />
            <Checkbox label="Disabled checkbox" disabled checked={false} readOnly />
          </div>

          <RadioGroup
            name="ds-radio"
            label="Radio Group"
            value={radio}
            onChange={setRadio}
            options={[
              {
                value: 'option-1',
                label: 'Light Canvas (Warm Ivory)',
                description: 'Default editorial surface hierarchy.',
              },
              {
                value: 'option-2',
                label: 'Dark Canvas (Midnight Navy)',
                description: 'High-contrast evening reading mode.',
              },
              {
                value: 'option-3',
                label: 'Disabled Choice',
                disabled: true,
              },
            ]}
          />
        </div>
      </Card>
    </section>
  );
}

